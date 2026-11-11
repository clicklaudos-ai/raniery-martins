"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { Reveal } from "@/components/reveal";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";
import { projects, type Project } from "@/lib/data";

function ProjectGallery({ project }: { project: Project }) {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) return;
    const onSelect = () => setCurrent(api.selectedScrollSnap());
    onSelect();
    api.on("select", onSelect);
    return () => {
      api.off("select", onSelect);
    };
  }, [api]);

  return (
    <div className="space-y-3">
      <Carousel
        setApi={setApi}
        opts={{ loop: true }}
        aria-label={`Imagens do projeto ${project.title}`}
        className="rounded-xl overflow-hidden border border-border bg-muted"
      >
        <CarouselContent className="ml-0">
          {project.images.map((image, imgIndex) => (
            <CarouselItem key={image} className="pl-0">
              <div className="relative aspect-[4/3]">
                <Image
                  src={image}
                  alt={`${project.title} — imagem ${imgIndex + 1} de ${project.images.length}`}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-contain"
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        {project.images.length > 1 && (
          <>
            <CarouselPrevious aria-label="Imagem anterior" className="left-3 h-10 w-10" />
            <CarouselNext aria-label="Próxima imagem" className="right-3 h-10 w-10" />
          </>
        )}
      </Carousel>

      {project.images.length > 1 && (
        <div className="flex gap-3">
          {project.images.map((image, imgIndex) => (
            <button
              key={image}
              type="button"
              onClick={() => api?.scrollTo(imgIndex)}
              aria-label={`Ver imagem ${imgIndex + 1}`}
              aria-current={current === imgIndex}
              className={cn(
                "relative h-16 w-20 sm:w-24 shrink-0 rounded-lg overflow-hidden border-2 bg-muted transition-opacity",
                current === imgIndex
                  ? "border-primary opacity-100"
                  : "border-transparent opacity-60 hover:opacity-100"
              )}
            >
              <Image src={image} alt="" fill sizes="6rem" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function Projects() {
  return (
    <section id="projetos" className="relative z-10 scroll-mt-16 py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4">
        <Reveal>
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-16 md:mb-24">
            Projetos em Destaque
          </h2>
        </Reveal>

        <div className="space-y-20 md:space-y-32">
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

                <div className="w-full lg:w-1/2">
                  <ProjectGallery project={project} />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
