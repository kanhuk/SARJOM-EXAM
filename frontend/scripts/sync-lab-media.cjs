const fs = require("fs");
const path = require("path");
const https = require("https");
const http = require("http");

const ITEMS = [
  {
    file: "bhimbetka-shelters.jpg",
    url: "https://commons.wikimedia.org/wiki/Special:FilePath/Bhimbetka_rock_shelters,_Madhya_Pradesh,_India.jpg?width=1200",
  },
  {
    file: "dancing-girl.jpg",
    url: "https://commons.wikimedia.org/wiki/Special:FilePath/Dancing_Girl_of_Mohenjo-daro.jpg?width=1000",
  },
  {
    file: "konark-wheel.jpg",
    url: "https://commons.wikimedia.org/wiki/Special:FilePath/Konark_Sun_Temple_wheel.jpg?width=1200",
  },
  {
    file: "jagannath-puri.jpg",
    url: "https://commons.wikimedia.org/wiki/Special:FilePath/Jagannath_Temple,_Puri.jpg?width=1200",
  },
  {
    file: "lingaraj-bhubaneswar.jpg",
    url: "https://commons.wikimedia.org/wiki/Special:FilePath/Lingaraja_Temple,_Bhubaneswar.jpg?width=1200",
  },
  {
    file: "rajarani-temple.jpg",
    url: "https://commons.wikimedia.org/wiki/Special:FilePath/Rajarani_Temple,_Bhubaneswar.jpg?width=1200",
  },
  {
    file: "mukteshwar-temple.jpg",
    url: "https://commons.wikimedia.org/wiki/Special:FilePath/Mukteswar_Temple_Bhubaneswar.jpg?width=1200",
  },
  {
    file: "brihadisvara-thanjavur.jpg",
    url: "https://commons.wikimedia.org/wiki/Special:FilePath/Brihadisvara_Temple_Thanjavur.jpg?width=1200",
  },
  {
    file: "kedarnath-temple.jpg",
    url: "https://commons.wikimedia.org/wiki/Special:FilePath/Kedarnath_Temple_in_Uttarakhand.jpg?width=1200",
  },
  {
    file: "meenakshi-madurai.jpg",
    url: "https://commons.wikimedia.org/wiki/Special:FilePath/Meenakshi_Amman_Temple_gopuram.jpg?width=1200",
  },
  {
    file: "ramanathaswamy-rameswaram.jpg",
    url: "https://commons.wikimedia.org/wiki/Special:FilePath/Ramanathaswamy_Temple_corridor.jpg?width=1200",
  },
];

const outDir = path.join(process.cwd(), "public", "lab-media");
fs.mkdirSync(outDir, { recursive: true });

function download(url, dest, hops = 0) {
  return new Promise((resolve, reject) => {
    if (hops > 6) return reject(new Error("Too many redirects"));
    const client = url.startsWith("https:") ? https : http;
    const req = client.get(
      url,
      {
        headers: {
          "User-Agent": "SarjomExamLabSync/1.0 (https://sarjomexam.in; contact@sarjomexam.in)",
          Accept: "image/*,*/*;q=0.8",
        },
      },
      (res) => {
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          const nextUrl = new URL(res.headers.location, url).toString();
          res.resume();
          return resolve(download(nextUrl, dest, hops + 1));
        }
        if (res.statusCode !== 200) {
          res.resume();
          return reject(new Error(`HTTP ${res.statusCode}`));
        }
        const tmp = `${dest}.part`;
        const file = fs.createWriteStream(tmp);
        res.pipe(file);
        file.on("finish", () => {
          file.close(() => {
            try {
              const stat = fs.statSync(tmp);
              if (stat.size < 1024) {
                fs.unlinkSync(tmp);
                return reject(new Error("Downloaded file too small"));
              }
              fs.renameSync(tmp, dest);
              resolve(stat.size);
            } catch (e) {
              reject(e);
            }
          });
        });
        file.on("error", (err) => {
          try { fs.unlinkSync(tmp); } catch {}
          reject(err);
        });
      }
    );
    req.setTimeout(25000, () => req.destroy(new Error("Timeout")));
    req.on("error", reject);
  });
}

(async () => {
  const manifest = {};
  for (const item of ITEMS) {
    const dest = path.join(outDir, item.file);
    try {
      const bytes = await download(item.url, dest);
      manifest[item.file] = { ok: true, bytes, localPath: `/lab-media/${item.file}` };
      console.log(`SYNCED ${item.file} (${bytes} bytes)`);
    } catch (err) {
      manifest[item.file] = { ok: false, error: err.message, fallbackUrl: item.url };
      console.log(`WARN ${item.file}: ${err.message}`);
    }
  }
  fs.writeFileSync(path.join(outDir, "manifest.json"), JSON.stringify(manifest, null, 2));
})();