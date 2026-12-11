// Saves the channel's latest long upload (Shorts skipped) as the offline fallback of Lúmina's old TV.
// Run: node scripts/snapshot-youtube.mjs   (writes src/data/youtube.json)
import fs from "node:fs";

const FEED = "https://www.youtube.com/feeds/videos.xml?channel_id=UC2Qzw5aqCBk_z0lWJnumWQQ";
const tag = (entry, name) => (entry.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`))?.[1] ?? "").replace(/&amp;/g, "&").replace(/&quot;/g, "\"").replace(/&#39;/g, "'").trim();

const feed = await fetch(FEED, { signal: AbortSignal.timeout(15000) });
if (!feed.ok) throw new Error(`Feed HTTP ${feed.status}`);
const xml = await feed.text();
const entries = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(([, entry]) => ({ id: tag(entry, "yt:videoId"), title: tag(entry, "title"), published: tag(entry, "published") }));
for (const video of entries.slice(0, 8)) {
  if (!/^[\w-]{11}$/.test(video.id) || !video.title || !Number.isFinite(Date.parse(video.published))) continue;
  const response = await fetch(`https://www.youtube.com/shorts/${video.id}`, { method: "HEAD", redirect: "manual", signal: AbortSignal.timeout(7000) });
  if (response.status === 200) { console.log(`short, skipped: ${video.title}`); continue; }
  if (response.status < 300 || response.status >= 400 || !response.headers.get("location")?.includes("/watch")) {
    throw new Error("Could not determine video format");
  }
  const previous = JSON.parse(fs.readFileSync("src/data/youtube.json", "utf8"));
  if (Date.parse(video.published) < Date.parse(previous.published)) throw new Error("Feed older than snapshot");
  fs.writeFileSync("src/data/youtube.json", `${JSON.stringify(video, null, 2)}\n`);
  console.log(`saved: ${video.title} (${video.id}, ${video.published})`);
  process.exit(0);
}
console.error("No long video among the latest uploads; snapshot unchanged.");
process.exit(1);
