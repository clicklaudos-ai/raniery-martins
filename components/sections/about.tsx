import Image from "next/image";
import { ShieldCheck, Target } from "lucide-react";
import { Reveal } from "@/components/reveal";

export function About() {
  return (
    <section id="sobre" className="relative z-10 scroll-mt-16 py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <Reveal className="order-first lg:order-last">
            <div className="relative mx-auto aspect-square w-full max-w-[16rem] sm:max-w-sm rounded-full overflow-hidden bg-gradient-to-br from-primary/20 to-primary/5 p-1">
              <div className="relative h-full w-full rounded-full overflow-hidden">
                <Image
                  src="/images/opt/profile-768.webp"
                  alt="Foto de Raniery Martins"
                  fill
                  sizes="(min-width: 640px) 24rem, 16rem"
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </Reveal>

          <div className="space-y-8">
            <Reveal>
              <h2 className="text-3xl md:text-5xl font-bold">Sobre mim</h2>
            </Reveal>
            <Reveal>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                Sou Product Owner na ClickLaudos, plataforma de laudos médicos a distância usada por clínicas, hospitais e médicos. Faço a ponte entre diretoria, operação e desenvolvimento: conduzo o discovery, escrevo PRDs e User Stories com critérios em Gherkin e valido cada entrega no ambiente antes de ir ao cliente. Venho de Análise e Desenvolvimento de Sistemas, então converso com o time técnico na mesma língua e ainda construo ferramentas quando o problema pede.
              </p>
            </Reveal>
            <Reveal className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-6 rounded-xl bg-card border border-border">
                <Target className="w-8 h-8 mb-4 text-primary" aria-hidden="true" />
                <h3 className="text-xl font-semibold mb-2">Gestão de Produto</h3>
                <p className="text-muted-foreground">
                  Direção de roadmap e priorização de backlog para soluções de saúde digital
                </p>
              </div>
              <div className="p-6 rounded-xl bg-card border border-border">
                <ShieldCheck className="w-8 h-8 mb-4 text-primary" aria-hidden="true" />
                <h3 className="text-xl font-semibold mb-2">Inovação e Compliance</h3>
                <p className="text-muted-foreground">
                  Alinhamento de produto às normas regulatórias e melhores práticas de mercado
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
