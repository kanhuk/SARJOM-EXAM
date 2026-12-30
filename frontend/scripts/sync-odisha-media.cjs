const fs = require("fs");
const path = require("path");
const https = require("https");

const ENTRIES = [
  { file: "chilika.jpg", q: "Chilika Lake" },
  { file: "bhitarkanika.jpg", q: "Bhitarkanika" },
  { file: "satkosia.jpg", q: "Satkosia Gorge" },
  { file: "tampara.jpg", q: "Tampara Lake" },
  { file: "hirakud.jpg", q: "Hirakud Dam" },
  { file: "ansupa.jpg", q: "Ansupa Lake" },
  { file: "similipal.jpg", q: "Similipal" },
  { file: "gahirmatha.jpg", q: "Olive ridley turtle" },
  { file: "konark.jpg", q: "Konark Sun Temple" },
  { file: "puri.jpg", q: "Jagannath Temple Puri" },
  { file: "lingaraj.jpg", q: "Lingaraj Temple Bhubaneswar" },
  { file: "dhauli.jpg", q: "Dhauli Shanti Stupa" },
  { file: "sukinda.jpg", q: "open pit mine India" },
  { file: "paradip.jpg", q: "Paradip Port" },
];

const outDir = path.join(process.cwd(), "public", "lab-media", "odisha");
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
  for (const item of ENTRIES) {
    const dest = path.join(outDir, item.file);
    if (fs.existsSync(dest) && fs.statSync(dest).size > 1024) {
      console.log(`EXISTS ${item.file}`);
      continue;
    }
    try {
      await sleep(1500);
      const api = `https://commons.wikimedia.org/w/api.php?action=query&format=json&list=search&srnamespace=6&srlimit=6&srsearch=${encodeURIComponent(item.q)}`;
      const res = await getJson(api);
      const hits = res?.query?.search || [];
      let saved = false;
      for (const h of hits) {
        await sleep(600);
        const infoApi = `https://commons.wikimedia.org/w/api.php?action=query&format=json&titles=${encodeURIComponent(h.title)}&prop=imageinfo&iiprop=url&iiurlwidth=1600`;
        const infoRes = await getJson(infoApi);
        const pages = infoRes?.query?.pages ? Object.values(infoRes.query.pages) : [];
        const info = pages[0]?.imageinfo?.[0];
        const url = info?.thumburl || info?.url;
        if (!url || !/\.(jpe?g|png|webp)(\?|$)/i.test(url)) continue;
        const bytes = await download(url, dest);
        console.log(`HD_SYNCED ${item.file} (${bytes}B)`);
        saved = true; break;
      }
      if (!saved) console.log(`HD_FALLBACK ${item.file}`);
    } catch (e) {
      console.log(`HD_WARN ${item.file}: ${e.message}`);
    }
  }
})();