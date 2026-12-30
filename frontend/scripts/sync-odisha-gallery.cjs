const fs = require("fs");
const path = require("path");
const https = require("https");

const ITEMS = [
  { file: "sim-sal.jpg", q: "Shorea robusta Sal forest India" },
  { file: "sim-orchid.jpg", q: "Rhynchostylis retusa orchid India" },
  { file: "sim-tiger.jpg", q: "Royal Bengal Tiger India" },
  { file: "sim-elephant.jpg", q: "Indian elephant forest" },
  { file: "chi-dolphin.jpg", q: "Irrawaddy dolphin" },
  { file: "chi-flamingo.jpg", q: "Greater flamingo Chilika" },
  { file: "chi-fishingcat.jpg", q: "Fishing cat Prionailurus viverrinus" },
  { file: "bhi-croc.jpg", q: "Saltwater crocodile India" },
  { file: "bhi-mangrove.jpg", q: "Bhitarkanika mangrove" },
  { file: "bhi-kingfisher.jpg", q: "Brown-winged kingfisher" },
  { file: "sat-gharial.jpg", q: "Gharial Gavialis gangeticus" },
  { file: "kon-wheel.jpg", q: "Konark Sun Temple wheel" },
  { file: "kon-horse.jpg", q: "Konark war horse" },
  { file: "suk-chromite.jpg", q: "Chromite mineral ore" },
];

const outDir = path.join(process.cwd(), "public", "lab-media", "odisha", "gallery");
fs.mkdirSync(outDir, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function getJson(url) {
  return new Promise((resolve, reject) => {
    https.get(url, { headers: { "User-Agent": "SarjomExamLab/1.0 (https://sarjomexam.in)" } }, (res) => {
      if (res.statusCode !== 200) { res.resume(); return reject(new Error(`HTTP ${res.statusCode}`)); }
      let d = ""; res.on("data", (c) => (d += c));
      res.on("end", () => { try { resolve(JSON.parse(d)); } catch (e) { reject(e); } });
    }).on("error", reject);
  });
}

function download(url, dest, hops = 0) {
  return new Promise((resolve, reject) => {
    if (hops > 6) return reject(new Error("Redirects"));
    https.get(url, { headers: { "User-Agent": "SarjomExamLab/1.0 (https://sarjomexam.in)" } }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        res.resume();
        return resolve(download(new URL(res.headers.location, url).toString(), dest, hops + 1));
      }
      if (res.statusCode !== 200) { res.resume(); return reject(new Error(`HTTP ${res.statusCode}`)); }
      const tmp = `${dest}.part`;
      const f = fs.createWriteStream(tmp);
      res.pipe(f);
      f.on("finish", () => f.close(() => {
        const st = fs.statSync(tmp);
        if (st.size < 1024) { fs.unlinkSync(tmp); return reject(new Error("Small")); }
        fs.renameSync(tmp, dest); resolve(st.size);
      }));
      f.on("error", (e) => { try { fs.unlinkSync(tmp); } catch {} reject(e); });
    }).on("error", reject);
  });
}

(async () => {
  for (const item of ITEMS) {
    const dest = path.join(outDir, item.file);
    if (fs.existsSync(dest) && fs.statSync(dest).size > 1024) {
      console.log(`EXISTS ${item.file}`);
      continue;
    }
    try {
      await sleep(1100);
      const api = `https://commons.wikimedia.org/w/api.php?action=query&format=json&list=search&srnamespace=6&srlimit=5&srsearch=${encodeURIComponent(item.q)}`;
      const res = await getJson(api);
      const hits = res?.query?.search || [];
      let saved = false;
      for (const h of hits) {
        await sleep(450);
        const infoApi = `https://commons.wikimedia.org/w/api.php?action=query&format=json&titles=${encodeURIComponent(h.title)}&prop=imageinfo&iiprop=url&iiurlwidth=1200`;
        const infoRes = await getJson(infoApi);
        const pages = infoRes?.query?.pages ? Object.values(infoRes.query.pages) : [];
        const info = pages[0]?.imageinfo?.[0];
        const url = info?.thumburl || info?.url;
        if (!url || !/\.(jpe?g|png|webp)(\?|$)/i.test(url)) continue;
        const bytes = await download(url, dest);
        console.log(`SYNCED ${item.file} (${bytes}B)`);
        saved = true; break;
      }
      if (!saved) console.log(`FALLBACK ${item.file}`);
    } catch (e) {
      console.log(`WARN ${item.file}: ${e.message}`);
    }
  }
})();