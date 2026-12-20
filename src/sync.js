// Downloads the supplier's price list and writes our catalog.
import { mkdir, writeFile } from "node:fs/promises";
import { parseItem } from "./parse.js";

const url = process.env.FEED_URL;
if (!url) throw new Error("FEED_URL is not set");

const response = await fetch(url);
if (!response.ok) throw new Error(`The supplier answered ${response.status}`);

const rows = await response.json();
console.log(`Downloaded ${rows.length} prices from the supplier`);

const catalog = rows.map(parseItem);
await mkdir("out", { recursive: true });
await writeFile("out/catalog.json", JSON.stringify(catalog, null, 2));
console.log(`Catalog updated: ${catalog.length} products`);
