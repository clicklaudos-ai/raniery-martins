import { ExternalLink } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { ResponsiveImage } from "@/components/responsive-image";
import { cn } from "@/lib/utils";
import { projects } from "@/lib/data";

export function Projects() {
  return (
    <section id="projetos" className="relative z-10 scroll-mt-16 py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4">
        <Reveal>
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-10 md:mb-12">
            Projetos em Destaque
          </h2>
        </Reveal>

        <div className="space-y-16 md:space-y-20">
          {projects.map((project, index) => (
            <Reveal key={project.title}>
              <article
                className={cn(
                  "flex flex-col gap-10 lg:gap-16 lg:items-center",
                  index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                )}
              >
                <div className="w-full lg:w-1/2 space-y-6">
                  <h3 className="text-2xl md:text-4xl font-bold">{project.title}</h3>
                  <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>

                  <ul className="flex flex-wrap gap-2" aria-label="Tecnologias">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="px-4 py-1.5 bg-secondary border border-border text-secondary-foreground rounded-full text-sm font-medium"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-4 pt-2">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full font-semibold hover:bg-primary/90 transition-colors"
                      >
                        <ExternalLink className="w-5 h-5" />
                        Visitar site
                      </a>
                    )}
                  </div>
                </div>

                {project.image && (
                  <div className="w-full lg:w-1/2 rounded-xl overflow-hidden border border-border bg-muted">
                    <ResponsiveImage
                      image={project.image}
                      sizes="(min-width: 1024px) 50vw, 100vw"
                    />
                  </div>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
