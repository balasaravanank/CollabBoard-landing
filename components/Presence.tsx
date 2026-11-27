"use client";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import type * as Y from "yjs";
import type { WebrtcProvider } from "y-webrtc";
import { ROOM, SIGNALING_URLS } from "@/lib/config";

const COLORS = [
  { color: "#30bced", light: "#30bced33" },
  { color: "#6eeb83", light: "#6eeb8333" },
  { color: "#ffbc42", light: "#ffbc4233" },
  { color: "#ecd444", light: "#ecd44433" },
  { color: "#ee6352", light: "#ee635233" },
  { color: "#9ac2c9", light: "#9ac2c933" },
  { color: "#8acb88", light: "#8acb8833" },
  { color: "#911eb4", light: "#911eb433" },
];
const ADJ = ["Mint", "Cosmic", "Swift", "Cozy", "Bright", "Quiet", "Lucky", "Zesty"];
const ANI = ["Otter", "Fox", "Panda", "Gecko", "Heron", "Koala", "Lynx", "Finch"];

function makeIdentity() {
  const r = Math.floor(Math.random() * 1e6);
  const c = COLORS[r % COLORS.length];
  return { name: `${ADJ[r % ADJ.length]} ${ANI[Math.floor(r / 7) % ANI.length]}`, color: c.color, colorLight: c.light };
}

export type PresenceState = {
  doc: Y.Doc | null;
  provider: WebrtcProvider | null;
  me: { name: string; color: string; colorLight: string } | null;
  peers: number; // other visitors connected right now
};
const Ctx = createContext<PresenceState>({ doc: null, provider: null, me: null, peers: 0 });
export const usePresence = () => useContext(Ctx);

/**
 * Joins one shared Yjs room (y-webrtc) for the whole landing page. If the signaling
 * server is unreachable nothing throws: `peers` stays 0 and the page works normally.
 */
export function PresenceProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PresenceState>({ doc: null, provider: null, me: null, peers: 0 });
  const peersRef = useRef(0);

  useEffect(() => {
    let provider: WebrtcProvider | null = null;
    let doc: Y.Doc | null = null;
    let cancelled = false;
    // yjs + y-webrtc load as a separate chunk after first paint
    (async () => {
      try {
        const [YM, { WebrtcProvider: WP }] = await Promise.all([import("yjs"), import("y-webrtc")]);
        if (cancelled) return;
        doc = new YM.Doc();
        provider = new WP(ROOM, doc, { signaling: SIGNALING_URLS });
        const me = makeIdentity();
        provider.awareness.setLocalStateField("user", me);
        const p = provider;
        const update = () => {
          const n = Math.max(0, p.awareness.getStates().size - 1);
          if (n !== peersRef.current) {
            peersRef.current = n;
            setState((s) => ({ ...s, peers: n }));
          }
        };
        provider.awareness.on("change", update);
        setState({ doc, provider, me, peers: 0 });
      } catch (e) {
        console.warn("[collabboard] live demo disabled:", e);
      }
    })();
    return () => {
      cancelled = true;
      try {
        provider?.destroy();
        doc?.destroy();
      } catch {}
    };
  }, []);

  return <Ctx.Provider value={state}>{children}</Ctx.Provider>;
}

export function LiveBadge({ className = "" }: { className?: string }) {
  const { peers, provider } = usePresence();
  const live = peers > 0;
  return (
    <span className={`status-badge ${className}`} aria-live="polite">
      <span className="dot" style={{ background: live ? "#22b573" : provider ? "#f5a623" : "#b5b5ba" }} />
      {live ? `Live · ${peers + 1} here now` : provider ? "Live · you're the first one here" : "Offline demo"}
    </span>
  );
}
