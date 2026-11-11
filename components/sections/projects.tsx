import { ExternalLink } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { ResponsiveImage } from "@/components/responsive-image";
import { cn } from "@/lib/utils";
import { projects, type Project } from "@/lib/data";

function ProjectImage({ project, sizes }: { project: Project; sizes: string }) {
  if (!project.image) return null;

  return (
    // área de proporção fixa para alinhar os cards; a imagem aparece inteira, sem recorte
    <div className="flex aspect-[4/3] items-center justify-center rounded-lg bg-muted p-3">
      <div className="w-full overflow-hidden rounded-md border border-border bg-background">
        {project.framed && (
          // moldura de navegador para os prints de tela
          <div className="flex items-center gap-1.5 border-b border-border px-3 py-2" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/40" />
            <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/40" />
            <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/40" />
          </div>
        )}
        <ResponsiveImage image={project.image} sizes={sizes} />
      </div>
    </div>
  );
}

function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  return (
    <article
      className={cn(
        "flex h-full flex-col gap-5 rounded-xl border border-border bg-card p-5",
        featured && project.image && "lg:flex-row lg:items-center lg:gap-8"
      )}
    >
      {project.image && (
        <div className={cn(featured && "lg:w-1/2")}>
          <ProjectImage
            project={project}
            sizes={
              featured
                ? "(min-width: 1024px) 50vw, 100vw"
                : "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            }
          />
        </div>
      )}

      <div className="flex flex-1 flex-col gap-4">
        <h3 className={cn("font-bold", featured ? "text-xl md:text-2xl" : "text-lg")}>
          {project.title}
        </h3>
        <p className="text-muted-foreground">{project.description}</p>

        <ul className="flex flex-wrap gap-2" aria-label="Tecnologias">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="px-3 py-1 bg-secondary border border-border text-secondary-foreground rounded-full text-sm font-medium"
            >
              {tag}
            </li>
          ))}
        </ul>

        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto inline-flex min-h-[2.75rem] items-center gap-2 self-start rounded-full border border-border px-5 font-semibold hover:bg-primary/10 transition-colors"
          >
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
            Ver ao vivo
            <span className="sr-only">: {project.title} (abre em nova aba)</span>
          </a>
        )}
      </div>
    </article>
  );
}

export function Projects() {
  const [featured, ...others] = projects;

  return (
    <section id="projetos" className="relative z-10 scroll-mt-16 py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4">
        <Reveal className="text-center mb-10 md:mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Projetos que construí</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Venho de desenvolvimento e ainda construo ferramentas quando o problema pede.
          </p>
        </Reveal>

        <div className="space-y-6">
          <Reveal>
            <ProjectCard project={featured} featured />
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {others.map((project) => (
              <Reveal key={project.title} className="h-full">
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
