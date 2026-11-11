import { Bot, ClipboardCheck, FileText, Search, Users } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { workSteps, type WorkStep } from "@/lib/data";

const stepIcons = {
  discovery: Search,
  prd: FileText,
  validation: ClipboardCheck,
  governance: Users,
  ai: Bot,
};

function StepCard({ step }: { step: WorkStep }) {
  const Icon = stepIcons[step.icon];
  return (
    <div className="card-hard h-full p-6">
      <Icon className="w-8 h-8 mb-4" aria-hidden="true" />
      <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
      <p className="text-muted-foreground">{step.description}</p>
    </div>
  );
}

export function HowIWork() {
  const steps = workSteps.filter((step) => !step.highlight);
  const highlights = workSteps.filter((step) => step.highlight);

  return (
    <section id="como-trabalho" className="relative z-10 scroll-mt-16 border-y border-border py-12 md:py-16 bg-muted">
      <div className="max-w-6xl mx-auto px-4">
        <Reveal className="text-center mb-10 md:mb-12">
          <h2 className="text-3xl md:text-5xl font-bold lowercase">Como eu trabalho</h2>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => (
            <Reveal key={step.title} className="h-full">
              <StepCard step={step} />
            </Reveal>
          ))}
        </div>

        {highlights.map((step) => {
          const Icon = stepIcons[step.icon];
          return (
            <Reveal key={step.title} className="mt-8">
              {/* destaque: card com as cores invertidas */}
              <div className="flex flex-col gap-4 border border-border bg-foreground p-6 text-background sm:flex-row sm:items-center sm:gap-6 md:p-8">
                <Icon className="w-10 h-10 shrink-0" aria-hidden="true" />
                <div>
                  <p className="mb-1 text-xs font-semibold uppercase tracking-widest opacity-80">
                    Diferencial
                  </p>
                  <h3 className="text-xl md:text-2xl font-bold mb-2">{step.title}</h3>
                  <p className="text-lg opacity-90">{step.description}</p>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
