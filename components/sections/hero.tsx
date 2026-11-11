import Image from "next/image";
import { Briefcase, CircleUserRound, Mail, Mic, Workflow } from "lucide-react";
import { navLinks } from "@/lib/data";

const navIcons = {
  "#sobre": CircleUserRound,
  "#atuacao": Briefcase,
  "#como-trabalho": Workflow,
  "#podcasts": Mic,
  "#contato": Mail,
};

// Abaixo de lg: foto quadrada, nome menor e um botão-caixa por link.
// A partir de lg: nome gigante e uma caixa única de navegação.
export function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen min-h-[100svh] flex items-center justify-center px-4 pt-24 pb-16"
    >
      <div className="w-full text-center">
        <div className="card-hard relative mx-auto mb-8 aspect-square w-3/4 max-w-[19rem] overflow-hidden lg:hidden">
          <Image
            src="/images/opt/profile-768.webp"
            alt="Foto de Raniery Martins"
            fill
            sizes="(min-width: 1024px) 1px, 19rem"
            className="object-cover"
            priority
          />
        </div>

        <h1>
          <span className="hero-name block">Raniery Martins</span>
          <span className="sr-only"> — </span>
          <span className="mt-1 block text-lg lowercase lg:mt-5 lg:text-[2.2rem] lg:leading-tight lg:font-semibold">
            Product Owner em saúde digital
          </span>
        </h1>
        <p className="mt-5 text-base md:text-lg text-muted-foreground max-w-2xl mx-auto lg:mt-6">
          Transformo dores de operação de clínicas e hospitais em produto entregue: do discovery ao PRD, do backlog à validação em produção.
        </p>

        <nav
          aria-label="Seções"
          className="mx-auto mt-10 grid max-w-[22rem] grid-cols-2 gap-4 lg:hidden"
        >
          {navLinks.map((link) => {
            const Icon = navIcons[link.href as keyof typeof navIcons];
            return (
              <a key={link.href} href={link.href} className="btn-hard !justify-start !gap-1.5 !px-2.5 text-left text-[15px] lowercase last:col-span-2">
                <Icon className="w-5 h-5 shrink-0" aria-hidden="true" />
                {link.label}
              </a>
            );
          })}
        </nav>

        <nav
          aria-label="Seções"
          className="card-hard mx-auto mt-12 hidden w-fit flex-wrap justify-center px-4 py-2 lg:flex"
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
