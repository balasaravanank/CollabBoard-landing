// Signaling servers for the live demo (y-webrtc). Set NEXT_PUBLIC_SIGNALING_URL
// (comma separated) in .env.local / your host's env vars.
// WARNING: the public demo servers below are free community servers and can be
// slow or offline. When you go live, run your own (`npm run signaling`) and point
// NEXT_PUBLIC_SIGNALING_URL at it. If signaling is unreachable the page still
// works: cursors and the shared board just stay local.
const DEFAULT_SIGNALING = [
  "wss://signaling.yjs.dev",
  "wss://y-webrtc-signaling-eu.herokuapp.com",
  "wss://y-webrtc-signaling-us.herokuapp.com",
];

export const SIGNALING: string[] = (process.env.NEXT_PUBLIC_SIGNALING_URL || "")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);
export const SIGNALING_URLS = SIGNALING.length ? SIGNALING : DEFAULT_SIGNALING;
export const ROOM = process.env.NEXT_PUBLIC_ROOM || "collabboard-landing-v1";
