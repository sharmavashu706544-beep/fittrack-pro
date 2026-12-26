// Creates .env, or adds only the lines that are missing
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { randomBytes } from "node:crypto";

const path = new URL(".env", import.meta.url);
let text = existsSync(path) ? readFileSync(path, "utf8") : "";

const defaults = {
  PORT: "5000",
  MONGO_URI: "mongodb://127.0.0.1:27017/fittrack-pro",
  CLIENT_URL: "http://localhost:5173",
  JWT_SECRET: randomBytes(48).toString("hex"),
};

for (const [key, value] of Object.entries(defaults)) {
  const line = new RegExp(`^${key}=.*$`, "m");
  const found = text.match(line)?.[0];
  if (!found) text += `${text && !text.endsWith("\n") ? "\n" : ""}${key}=${value}\n`;
  else if (key === "JWT_SECRET" && found.includes("yahan_apna")) text = text.replace(line, `${key}=${value}`);
}

writeFileSync(path, text);
console.log(".env is ready");
