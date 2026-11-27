"use client";
import Logo from "./Logo";
import { FAQS } from "@/lib/content";
import { motion } from "framer-motion";
import { Reveal, Stagger, Item, HeroStagger, Bob, MotionLink } from "./Motion";

// The app is not launched yet, so Create / Join render as "coming soon" (disabled-looking).

export function Announcement() {
  return (
    <div className="announce"><span className="announce-tag">New</span>Live cursors and a shared board are running on this very page. Move your mouse.</div>
  );
}

export function Nav() {
  return (
    <motion.header className="nav" initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}><div className="nav-inner">
      <a className="brand" href="#top"><Logo /> CollabBoard</a>
      <nav className="nav-links">
        <a href="#features">Features</a><a href="#benefits">Benefits</a><a href="#how">How it works</a>
        <a href="#next">What&apos;s next</a><a href="#faq">FAQ</a>
      </nav>
      <span className="soon-pill nav-cta"><i />App coming soon</span>
    </div></motion.header>
  );
}

export function HeroText() {
  return (
    <>
      <HeroStagger>
        <Item><h1>One Link Makes<br />A Live Board</h1></Item>
        <Item><p className="lead">Draw and write together in real time. Boards sync peer to peer, work offline, and open from a single link.</p></Item>
        <Item><span className="soon-pill hero-soon"><i />App coming soon</span></Item>
      </HeroStagger>
      <Bob className="float f1" rotate={-8} dur={5.2}><span><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 20l4.5-1 10-10a2.1 2.1 0 00-3-3l-10 10L4 20z"/><path d="M14 7l3 3"/></svg></span></Bob>
      <Bob className="float f2" rotate={7} dur={6} delay={0.6}><span><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="7.5"/></svg></span></Bob>
      <Bob className="float f3" rotate={10} dur={5.6} delay={1.1} dy={12}><span><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 6V4.5h14V6M12 4.5V19.5M9 19.5h6"/></svg></span></Bob>
      <Bob className="float f4" rotate={-9} dur={6.4} delay={0.3}><span><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 4l12 7-5.2 1.6L11 18 6 4z"/></svg></span></Bob>
    </>
  );
}

export function Features() {
  const items = [
    { t: "Live whiteboard", d: "A full Excalidraw canvas with pen, shapes, colors and an eraser. Sketch ideas, design databases, diagram anything, together.", art: "board" },
    { t: "Shared notes", d: "A rich text notes panel sits beside the board, with a colored cursor for every person.", art: "notes" },
    { t: "Drop anything in", d: "Paste screenshots, references and content straight onto the board. Everything you are working from stays in one place.", art: "drop" },
    { t: "Plan together", d: "Plan a project, an event, anything. Live cursors with names and colors show who is doing what.", art: "presence" },
  ];
  return (
    <section className="section" id="features"><Reveal><span className="pill">Features</span><h2>Everything you need to think together</h2><p className="sub">A canvas and a notes page in one live room, with nothing to install or sign up for.</p></Reveal>
      <Stagger className="feature-grid">
        {items.map((f) => (
          <Item lift className="card feature" key={f.t}>
            <div className="feature-art">
              {f.art === "board" && <div className="art-board"><i /><i /><i /><svg viewBox="0 0 120 40"><path d="M4 30 Q 30 0 55 22 T 116 12" fill="none" stroke="#126dfb" strokeWidth="3" strokeLinecap="round" /></svg></div>}
              {f.art === "notes" && <div className="art-notes"><b>Meeting notes</b><i /><i /><i className="short" /></div>}
              {f.art === "drop" && <div className="art-notes"><b>screenshot.png</b><i /><i /><i className="short" /></div>}
              {f.art === "presence" && <div className="art-notes presence-art"><span className="mini-avatars big"><i style={{ background: "#f58231" }} /><i style={{ background: "#3cb44b" }} /><i style={{ background: "#911eb4" }} /><i style={{ background: "#126dfb" }} /></span><b>4 people planning</b><i className="short" /></div>}
            </div>
            <h4>{f.t}</h4><p>{f.d}</p>
          </Item>
        ))}
      </Stagger>
    </section>
  );
}

export function Benefits() {
  const b = [
    ["1", "No account", "Nobody signs up. Make a board and send the link."],
    ["2", "No server", "Edits go straight between browsers. Nothing sits in a database."],
    ["3", "Works offline", "Keep drawing on a train. Everything merges when you reconnect."],
    ["4", "Conflict free", "CRDTs merge simultaneous edits, so nobody overwrites anybody."],
    ["5", "Live cursors", "See who is where, with names and colors, on the board and in notes."],
    ["6", "One link", "Copy the invite, paste it anywhere, and your friend is in."],
    ["7", "Self-host it privately", "Run it on your own infrastructure. The app is a static site and the only server it needs is a small signaling relay that you host, so you can keep it inside your own private network."],
  ];
  return (
    <section className="section" id="benefits"><Reveal><span className="pill">Benefits</span><h2>Built for people, not accounts</h2><p className="sub">The things that make CollabBoard quick to start and hard to break.</p></Reveal>
      <Stagger className="benefit-grid" gap={0.07}>{b.map(([n, t, d]) => <Item lift className="card benefit" key={t}><span className="b-icon">{n}</span><h5>{t}</h5><p>{d}</p></Item>)}</Stagger>
    </section>
  );
}

export function Steps() {
  const s = [
    ["01", "Create a board", "One click. You get a fresh room with a canvas and notes ready to go."],
    ["02", "Share the link", "Send the invite to anyone. They open it and join instantly, no sign-up."],
    ["03", "Build together", "Draw, write and plan in real time. Your work is saved in your own browser."],
  ];
  return (
    <section className="section" id="how"><Reveal><span className="pill">How it works</span><h2>Start a session in 3 simple steps</h2><p className="sub">From empty page to shared board in under ten seconds.</p></Reveal>
      <Stagger className="steps" gap={0.15}>{s.map(([n, t, d]) => <Item lift className="card step" key={n}><span className="step-no">{n}</span><h4>{t}</h4><p>{d}</p></Item>)}</Stagger>
    </section>
  );
}

function NextArt({ k }: { k: number }) {
  if (k === 0) return (
    <div className="nx-art nx-tasks" aria-hidden="true">
      <div className="nx-row"><i className="nx-check" /><b className="nx-line w70" /></div>
      <div className="nx-row"><i className="nx-check c2" /><b className="nx-line w50" /></div>
      <div className="nx-row"><i className="nx-check c3" /><b className="nx-line w60" /></div>
    </div>
  );
  if (k === 1) return (
    <div className="nx-art nx-owners" aria-hidden="true">
      <span className="nx-avatar">A</span><span className="nx-avatar a2">B</span>
      <span className="nx-due"><em>Due in 3 days</em><em>Due in 2 days</em><em>Due tomorrow</em><em>Due today</em></span>
    </div>
  );
  if (k === 2) return (
    <div className="nx-art nx-lanes" aria-hidden="true">
      <div className="nx-lane"><small>To do</small></div>
      <div className="nx-lane"><small>Doing</small></div>
      <div className="nx-lane"><small>Done</small></div>
      <span className="nx-mover" />
    </div>
  );
  if (k === 5) return (
    <div className="nx-art nx-deploy" aria-hidden="true">
      <div className="nx-repo"><span className="nx-repo-name"><i className="nx-repo-dot" />your-org/collabboard</span>
        <span className="nx-dep"><span className="nx-dep-a">Deploy</span><span className="nx-dep-b">&#10003; Live</span></span></div>
      <div className="nx-repo dim"><span className="nx-repo-name"><i className="nx-repo-dot" />your-org/other-repo</span><span className="nx-dep idle">Deploy</span></div>
    </div>
  );
  if (k === 4) return (
    <div className="nx-art nx-export" aria-hidden="true">
      <div className="nx-sheet"><b className="nx-line w70" /><b className="nx-line w50" /><span className="nx-shape" /></div>
      <span className="nx-arrow">&rarr;</span>
      <span className="nx-file f1">PNG</span><span className="nx-file f2">PDF</span>
    </div>
  );
  return (
    <div className="nx-art nx-time" aria-hidden="true">
      <div className="nx-track"><span className="nx-bar b1" /></div>
      <div className="nx-track"><span className="nx-bar b2" /></div>
      <span className="nx-diamond" />
    </div>
  );
}

export function WhatsNext() {
  const items = [
    { t: "Task cards", d: "Turn any note or sketch on the board into a task, without leaving the room." },
    { t: "Owners and due dates", d: "Every task gets a who and a by-when, so nothing floats around unclaimed." },
    { t: "Status lanes", d: "To do, doing, done. Drag cards between lanes as the work moves." },
    { t: "Milestones and timeline", d: "Pin the big dates on one simple timeline that everyone on the board can see." },
    { t: "Export", d: "Take the board or the plan anywhere as a PNG or a PDF, ready to share or hand in." },
    { t: "One-click self-host", d: "A Docker image and a simple pick-your-repo-and-deploy flow, Vercel-style, to run CollabBoard and its signaling relay on your own server in one step." },
  ];
  return (
    <section className="section" id="next"><Reveal><span className="pill">What&apos;s next</span><h2>Planning tools are on the way</h2><p className="sub">Collect references, plan, export: the whiteboard stays the heart of CollabBoard. These pieces are in the works, and they join the same link. Still no accounts, still no server.</p></Reveal>
      <Stagger className="next-grid" gap={0.12}>{items.map((f, i) => (
        <Item lift className={"card next" + ""} key={f.t}>
          <NextArt k={i} />
          <span className="status-badge planned"><span className="dot" />Planned</span>
          <h4>{f.t}</h4><p>{f.d}</p>
        </Item>
      ))}</Stagger>
    </section>
  );
}

export function Compare() {
  return (
    <section className="section narrow"><Stagger className="compare" gap={0.15}>
      <Item className="compare-col"><h3>Other tools</h3><ul>
        {["Accounts and passwords", "A server holds your data", "Needs internet to edit", "Heavy setup to self host", "Waiting for invites to accept"].map((t) => <li key={t}><span className="x">×</span>{t}</li>)}
      </ul></Item>
      <Item className="compare-col ours"><h3><Logo size={26} /> CollabBoard</h3><ul>
        {["Open a link and start", "Peer to peer, no server", "Offline edits, merged later", "One static site to deploy", "Everyone joins in seconds"].map((t) => <li key={t}><span className="ok">✓</span>{t}</li>)}
      </ul></Item>
    </Stagger></section>
  );
}

export function Faq() {
  return (
    <section className="section narrow" id="faq"><Reveal><span className="pill">FAQ</span><h2>Common questions, clear answers</h2></Reveal>
      <Stagger className="faq" gap={0.07}>
        {FAQS.map((f, i) => (
          <Item className="faq-wrap" key={f.q}><details className="faq-item" open={i === 0}><summary>{f.q}<span className="p">+</span><span className="m">−</span></summary><p>{f.a}</p></details></Item>
        ))}
      </Stagger>
    </section>
  );
}

export function Cta() {
  return (
    <section className="section" id="cta"><Reveal><div className="cta-wrap"><div className="cta-card glow">
      <span className="cta-orb o1" aria-hidden="true" /><span className="cta-orb o2" aria-hidden="true" /><span className="cta-shimmer" aria-hidden="true" />
      <svg className="cta-scribble" viewBox="0 0 520 60" aria-hidden="true" preserveAspectRatio="none"><path d="M6 40 C 60 4, 110 58, 170 28 S 270 4, 330 34 S 450 56, 514 14" fill="none" stroke="#126dfb" strokeWidth="3.5" strokeLinecap="round" /></svg>
      <h2>Ready when you are</h2>
      <p className="sub">CollabBoard is coming soon. Until then, scribble on the board above with whoever else is here.</p>
      <span className="soon-pill big"><i />App coming soon</span>
      <div><MotionLink className="btn btn-ghost btn-lg" href="#top">Draw on the live board</MotionLink></div></div></div></Reveal></section>
  );
}

export function Footer() {
  return (
    <Reveal className="footer-wrap"><footer className="footer"><div className="brand"><Logo size={24} /> CollabBoard</div>
      <span>Peer to peer notes and whiteboard. Built with Yjs, WebRTC and Excalidraw.</span></footer></Reveal>
  );
}
