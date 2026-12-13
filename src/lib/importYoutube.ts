const host = url.hostname.replace(/^(www|m)\./, "");
const list = url.searchParams.get("list");
const v = url.searchParams.get("v");

if (host === "youtu.be") {
  const id = url.pathname.slice(1);
  return VIDEO_ID.test(id) ? { kind: "video", id } : null;
}
if (host !== "youtube.com") return null;

// Check for playlist parameter first
if (list && PLAYLIST_ID.test(list)) {
  return { kind: "playlist", id: list };
}

// Then check for video parameter
if (v && VIDEO_ID.test(v)) return { kind: "video", id: v };