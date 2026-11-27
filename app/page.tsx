import { PresenceProvider } from "@/components/Presence";
import Cursors from "@/components/Cursors";
import HeroBoard from "@/components/HeroBoard";
import {
  Announcement, Nav, HeroText, Features, Benefits, Steps, WhatsNext,
  Compare, Faq, Cta, Footer,
} from "@/components/Sections";

export default function Page() {
  return (
    <PresenceProvider>
      <div className="lp">
        <Announcement />
        <Nav />
        <section className="hero" id="top">
          <HeroText />
          <HeroBoard />
        </section>
        <Features />
        <Benefits />
        <Steps />
        <WhatsNext />
        <Compare />
        <Faq />
        <Cta />
        <Footer />
        <Cursors />
      </div>
    </PresenceProvider>
  );
}
