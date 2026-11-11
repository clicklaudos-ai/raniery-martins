import { Mic, Play } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { ResponsiveImage } from "@/components/responsive-image";
import { podcasts } from "@/lib/data";

export function Podcasts() {
  return (
    <section id="podcasts" className="relative z-10 scroll-mt-16 py-12 md:py-16 bg-muted">
      <div className="max-w-7xl mx-auto px-4">
        <Reveal className="text-center mb-10 md:mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 inline-flex items-center gap-3">
            <Mic className="hidden sm:block w-8 h-8 shrink-0" aria-hidden="true" />
            Participações em Podcasts
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Confira algumas das minhas participações em podcasts onde compartilho conhecimento e experiências
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {podcasts.map((podcast, index) => (
            <Reveal key={podcast.title} className="h-full">
              <a
                href={podcast.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col bg-card border border-border rounded-xl overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-1 transition-[transform,box-shadow] duration-300"
              >
                <div className="relative aspect-video">
                  <ResponsiveImage
                    image={podcast.image}
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="absolute inset-0 h-full object-cover"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/50 transition-colors">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-black">
                      <Play className="w-6 h-6 translate-x-0.5" fill="currentColor" aria-hidden="true" />
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-bold mb-1">{podcast.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{podcast.host}</p>
                  <p className="text-muted-foreground mb-6">{podcast.description}</p>

                  <div className="mt-auto flex flex-row-reverse items-center justify-between gap-4">
                    {podcast.date && (
                      <span className="text-sm text-muted-foreground">{podcast.date}</span>
                    )}
                    <span className="text-sm font-medium group-hover:underline">
                      Assistir no YouTube
                      <span className="sr-only"> (abre em nova aba)</span>
                    </span>
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
