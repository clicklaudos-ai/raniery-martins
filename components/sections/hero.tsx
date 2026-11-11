import { ArrowRight, ChevronDown, MessageCircle } from "lucide-react";
import { ParticlesBackground } from "@/components/particles-background";

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen min-h-[100svh] flex items-center justify-center overflow-hidden px-4 pt-16 pb-20"
    >
      <ParticlesBackground />
      <div className="relative z-10 text-center space-y-6">
        <h1 className="font-bold">
          <span className="block text-5xl sm:text-6xl md:text-7xl">Raniery Martins</span>
          <span className="sr-only"> — </span>
          <span
            className="mt-3 block pb-1 text-2xl sm:text-3xl md:text-4xl text-transparent bg-clip-text"
            style={{
              backgroundImage: "linear-gradient(to right, #3B82F6, #8B5CF6, #EC4899)",
              backgroundSize: "200% auto",
              animation: "gradient 8s linear infinite"
            }}
          >
            Product Owner em saúde digital
          </span>
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
          Transformo dores de operação de clínicas e hospitais em produto entregue: do discovery ao PRD, do backlog à validação em produção.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <a
            href="#atuacao"
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-full font-semibold hover:bg-primary/90 transition-colors"
          >
            Ver minha atuação
            <ArrowRight className="w-5 h-5" aria-hidden="true" />
          </a>
          <a
            href="#contato"
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 px-8 py-4 border border-border bg-background/60 backdrop-blur-sm rounded-full font-semibold hover:bg-primary/10 transition-colors"
          >
            <MessageCircle className="w-5 h-5" aria-hidden="true" />
            Falar comigo
          </a>
        </div>
      </div>

      <a
        href="#sobre"
        aria-label="Rolar para a seção Sobre"
        className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground hover:text-foreground motion-safe:animate-bounce"
      >
        <ChevronDown className="w-8 h-8" aria-hidden="true" />
      </a>
    </section>
  );
}
