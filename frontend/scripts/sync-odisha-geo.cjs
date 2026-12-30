const fs = require("fs");
const path = require("path");
const https = require("https");

const SOURCES = [
  "https://raw.githubusercontent.com/udit-001/india-maps-data/main/geojson/states/odisha.geojson",
  "https://raw.githubusercontent.com/geohacker/india/master/state/odisha.geojson",
];

const dest = path.join(process.cwd(), "public", "lab-media", "odisha.geojson");

function fetchUrl(url) {
  return new Promise((resolve, reject) => {
    https
      .get(url, { headers: { "User-Agent": "SarjomExam/1.0" } }, (res) => {
        if (res.statusCode !== 200) {
          res.resume();
          return reject(new Error(`HTTP ${res.statusCode}`));
        }
        let body = "";
        res.on("data", (d) => (body += d));
        res.on("end", () => resolve(body));
      })
      .on("error", reject);
  });
}

(async () => {
  for (const url of SOURCES) {
    try {
      const raw = await fetchUrl(url);
      JSON.parse(raw);
      fs.writeFileSync(dest, raw, "utf8");
      console.log(`SAVED_ODISHA_GEOJSON from ${url}`);
      return;
    } catch (e) {
      console.log(`WARN ${url}: ${e.message}`);
    }
  }
  console.log("GEOJSON_FALLBACK_ACTIVE");
})();