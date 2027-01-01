// Finds the newest long video of the channel and writes latest.js and img/latest.jpg.
// The workflow latest-video.yml runs it each hour. To run it by hand: node .github/latest-video.mjs
// Node 20 or newer, no packages.
import { writeFile } from "node:fs/promises";

const CHANNEL = "UC3uWlWpk2z2Icxs9XC5W5dw";
// The playlist "UULF..." has the long videos only (no Shorts, no live streams). The channel feed is the fallback.
const FEEDS = [
  "https://www.youtube.com/feeds/videos.xml?playlist_id=UULF" + CHANNEL.slice(2),
  "https://www.youtube.com/feeds/videos.xml?channel_id=" + CHANNEL,
];

const unescape = (s) =>
  s.replace(/&(amp|lt|gt|quot|apos|#39);/g, (_, e) => ({ amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", "#39": "'" })[e]);

async function newest() {
  for (const feed of FEEDS) {
    const res = await fetch(feed);
    if (!res.ok) continue;
    const entry = (await res.text()).split("<entry>")[1];
    if (!entry) continue;
    const id = /<yt:videoId>([\w-]{11})<\/yt:videoId>/.exec(entry)?.[1];
    const title = /<title>([^<]+)<\/title>/.exec(entry)?.[1];
    if (id && title) return { id, title: unescape(title) };
  }
  throw new Error("No video in the feeds of channel " + CHANNEL);
}

async function picture(id) {
  for (const name of ["maxresdefault", "hqdefault"]) {
    const res = await fetch(`https://i.ytimg.com/vi/${id}/${name}.jpg`);
    if (res.ok) return Buffer.from(await res.arrayBuffer());
  }
  throw new Error("No thumbnail for video " + id);
}

const video = await newest();
await writeFile("img/latest.jpg", await picture(video.id));
// ?v= makes the browser load the new picture when the video changes.
const card = { url: "https://youtu.be/" + video.id, title: video.title, image: "img/latest.jpg?v=" + video.id };
await writeFile(
  "latest.js",
  "// Written by .github/latest-video.mjs. Do not edit: the next run replaces it.\nwindow.MAGPIE_LATEST = " +
    JSON.stringify(card, null, 2) + ";\n",
);
console.log(card.url, card.title);
