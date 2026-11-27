"use client";
import { useEffect, useRef, useState } from "react";
import { usePresence } from "./Presence";

type Cur = { x: number; y: number };
type Remote = { id: number; name: string; color: string; cur: Cur };

/**
 * Page-wide live cursors. x is stored as a fraction of the page width and y as
 * pixels from the page top, so cursors line up across different screen sizes.
 */
export default function Cursors() {
  const { provider, me } = usePresence();
  const [remotes, setRemotes] = useState<Remote[]>([]);
  const raf = useRef(0);

  useEffect(() => {
    if (!provider) return;
    const aw = provider.awareness;
    const readRemotes = () => {
      const out: Remote[] = [];
      aw.getStates().forEach((st: any, id: number) => {
        if (id === aw.clientID || !st?.cursor || !st?.user) return;
        out.push({ id, name: st.user.name, color: st.user.color, cur: st.cursor });
      });
      setRemotes(out);
    };
    aw.on("change", readRemotes);

    let last: Cur | null = null;
    const flush = () => {
      raf.current = 0;
      aw.setLocalStateField("cursor", last);
    };
    const onMove = (e: MouseEvent) => {
      const w = document.documentElement.scrollWidth || window.innerWidth;
      last = { x: e.pageX / w, y: e.pageY };
      if (!raf.current) raf.current = requestAnimationFrame(flush);
    };
    const onLeave = () => {
      last = null;
      aw.setLocalStateField("cursor", null);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      aw.off("change", readRemotes);
      window.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(raf.current);
    };
  }, [provider]);

  return (
    <div className="cursor-layer" aria-hidden="true">
      {remotes.map((r) => (
        <div key={r.id} className="live-cursor" style={{ left: `${r.cur.x * 100}%`, top: r.cur.y }}>
          <svg width="18" height="22" viewBox="0 0 18 22"><path d="M1 1l15 8.5-6.6 1.8L6.6 19z" fill={r.color} stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" /></svg>
          <span style={{ background: r.color }}>{r.name}</span>
        </div>
      ))}
      {me && <div className="you-chip" style={{ borderColor: me.color }}><i style={{ background: me.color }} />You are {me.name}</div>}
    </div>
  );
}
