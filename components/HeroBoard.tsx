"use client";
import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { LiveBadge, usePresence } from "./Presence";

const Excalidraw = dynamic(async () => (await import("@excalidraw/excalidraw")).Excalidraw, {
  ssr: false,
  loading: () => <StaticBoard label="Loading the live board…" />,
});

/** Shown while loading, and if the live board fails for any reason. */
function StaticBoard({ label }: { label?: string }) {
  return (
    <div className="mock-canvas static-board">
      <div className="shape s1" /><div className="shape s2" /><div className="shape s3" />
      <svg viewBox="0 0 200 60" className="scribble"><path d="M5 40 C 40 5, 70 70, 110 30 S 170 10, 195 35" fill="none" stroke="#126dfb" strokeWidth="3" strokeLinecap="round" /></svg>
      <span className="cursor c1">Maya</span><span className="cursor c2">Arun</span>
      {label && <span className="static-label">{label}</span>}
    </div>
  );
}

class Boundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(e: unknown) { console.warn("[collabboard] hero board fell back to static:", e); }
  render() { return this.state.failed ? <StaticBoard /> : this.props.children; }
}

function LiveBoard() {
  const { doc, provider } = usePresence();
  const [api, setApi] = useState<any>(null);
  const [drawn, setDrawn] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);

  // Let the page scroll when the wheel is over the board (Ctrl+wheel still zooms).
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const stop = (e: WheelEvent) => { if (!e.ctrlKey) e.stopPropagation(); };
    el.addEventListener("wheel", stop, { capture: true });
    return () => el.removeEventListener("wheel", stop, { capture: true } as any);
  }, []);

  useEffect(() => {
    if (!api || !doc || !provider) return;
    let binding: any;
    let cancelled = false;
    (async () => {
      try {
        const { ExcalidrawBinding } = await import("y-excalidraw");
        const Y = await import("yjs");
        if (cancelled) return;
        const yElements = doc.getArray<any>("elements");
        const yAssets = doc.getMap<any>("assets");
        const dom = wrap.current!;
        const undoManager = new Y.UndoManager(yElements);
        binding = new ExcalidrawBinding(yElements, yAssets, api, provider.awareness, { excalidrawDom: dom, undoManager });
        const check = () => setDrawn(yElements.length > 0);
        yElements.observeDeep(check);
        check();
      } catch (e) {
        console.warn("[collabboard] board sync disabled:", e);
      }
    })();
    return () => { cancelled = true; try { binding?.destroy(); } catch {} };
  }, [api, doc, provider]);

  return (
    <div className="mock-canvas live-board" ref={wrap}>
      <Excalidraw
        excalidrawAPI={(a: any) => { setApi(a); setTimeout(() => { try { a.setActiveTool({ type: "freedraw" }); } catch {} }, 400); }}
        initialData={{ appState: { viewBackgroundColor: "#f7f9fe", currentItemStrokeColor: "#126dfb" } as any }}
        UIOptions={{ canvasActions: { loadScene: false, export: false, saveToActiveFile: false, saveAsImage: false, clearCanvas: true, changeViewBackgroundColor: false, toggleTheme: false } }}
        handleKeyboardGlobally={false}
        autoFocus={false}
      />
      {!drawn && <div className="draw-hint">Draw here. Everyone on this page sees it live.</div>}
    </div>
  );
}

export default function HeroBoard() {
  return (
    <motion.div className="mock glow mock-live" initial={{ opacity: 0, y: 36 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.62, ease: [0.22, 1, 0.36, 1] }}>
      <div className="mock-main">
        <div className="mock-top">
          <span className="win-dots"><i /><i /><i /></span>
          <b>#collabboard-landing</b>
          <LiveBadge />
        </div>
        <Boundary><LiveBoard /></Boundary>
      </div>
    </motion.div>
  );
}
