import { Briefcase, CircleUserRound, Mail, Mic, Workflow } from "lucide-react";
import { navLinks } from "@/lib/data";

const navIcons = {
  "#sobre": CircleUserRound,
  "#atuacao": Briefcase,
  "#como-trabalho": Workflow,
  "#podcasts": Mic,
  "#contato": Mail,
};

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen min-h-[100svh] flex items-center justify-center px-4 pt-24 pb-16"
    >
      <div className="w-full text-center">
        <h1>
          <span className="hero-name block">
            <span className="block lg:inline">Raniery</span>{" "}
            <span className="block lg:inline">Martins</span>
          </span>
          <span className="sr-only"> — </span>
          <span className="mt-5 block text-xl sm:text-2xl md:text-[2.2rem] md:leading-tight font-semibold lowercase">
            Product Owner em saúde digital
          </span>
        </h1>
        <p className="mt-6 text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
          Transformo dores de operação de clínicas e hospitais em produto entregue: do discovery ao PRD, do backlog à validação em produção.
        </p>

        {/* caixa de navegação: o atalho principal da primeira tela */}
        <nav
          aria-label="Seções"
          className="card-hard mx-auto mt-12 grid w-full max-w-xs grid-cols-1 p-2 sm:flex sm:w-fit sm:max-w-none sm:flex-wrap sm:justify-center sm:px-4"
        >
          {navLinks.map((link) => {
            const Icon = navIcons[link.href as keyof typeof navIcons];
            return (
              <a
                key={link.href}
                href={link.href}
                className="inline-flex min-h-[2.75rem] items-center gap-2 px-3 lowercase underline-offset-4 hover:underline"
              >
                <Icon className="w-5 h-5 shrink-0" aria-hidden="true" />
                {link.label}
              </a>
            );
          })}
        </nav>
      </div>
    </section>
  );
}
