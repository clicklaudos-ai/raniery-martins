import { ChevronDown } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { cases, type Case } from "@/lib/data";

const VISIBLE_CASES = 3;

function CaseCard({ item }: { item: Case }) {
  const blocks = [
    { label: "Problema", text: item.problem },
    { label: "O que fiz", text: item.action },
    { label: "Resultado", text: item.result },
  ];

  return (
    <article className="flex h-full flex-col rounded-xl border border-border bg-card p-6">
      {item.status && (
        <p className="mb-4 inline-flex self-start rounded-full border border-border bg-secondary px-3 py-1 text-xs font-semibold uppercase tracking-wide text-secondary-foreground">
          {item.status}
        </p>
      )}
      <h3 className="text-xl font-bold">{item.title}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{item.context}</p>

      <dl className="mt-6 space-y-4">
        {blocks.map((block) => (
          <div key={block.label}>
            <dt className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              {block.label}
            </dt>
            <dd className="mt-1 leading-relaxed">{block.text}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}

export function Cases() {
  const visible = cases.slice(0, VISIBLE_CASES);
  const hidden = cases.slice(VISIBLE_CASES);

  return (
    <section id="cases" className="relative z-10 scroll-mt-16 py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4">
        <Reveal className="text-center mb-10 md:mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Cases de produto</h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Trabalho de produto na ClickLaudos: o problema, o que fiz e o resultado.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((item) => (
            <Reveal key={item.title} className="h-full">
              <CaseCard item={item} />
            </Reveal>
          ))}
        </div>

        {hidden.length > 0 && (
          // <details> nativo: abre sem JavaScript e funciona pelo teclado
          <details className="group mt-6">
            <summary className="mx-auto flex w-fit min-h-[2.75rem] cursor-pointer list-none items-center gap-2 rounded-full border border-border px-6 font-semibold hover:bg-primary/10 transition-colors [&::-webkit-details-marker]:hidden">
              <span className="group-open:hidden">Ver mais cases</span>
              <span className="hidden group-open:inline">Ver menos cases</span>
              <ChevronDown className="w-5 h-5 transition-transform group-open:rotate-180" aria-hidden="true" />
            </summary>
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {hidden.map((item) => (
                <CaseCard key={item.title} item={item} />
              ))}
            </div>
          </details>
        )}
      </div>
    </section>
  );
}
