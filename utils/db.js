import fs from "fs";

export function readDB() {
  return JSON.parse(fs.readFileSync("./db.json", "utf8"));
}

export function writeDB(data) {
  fs.writeFileSync("./db.json", JSON.stringify(data, null, 2));
}
