import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { FocusAreas } from "@/components/sections/focus-areas";
import { HowIWork } from "@/components/sections/how-i-work";
import { Projects } from "@/components/sections/projects";
import { Podcasts } from "@/components/sections/podcasts";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-clip bg-background">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-full focus:bg-primary focus:text-primary-foreground"
      >
        Pular para o conteúdo
      </a>
      <SiteHeader />
      <main id="conteudo">
        <Hero />
        <About />
        <FocusAreas />
        <HowIWork />
        <Projects />
        <Podcasts />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  );
}
