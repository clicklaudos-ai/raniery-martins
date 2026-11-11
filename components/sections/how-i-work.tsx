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

// Mesmo gradiente do destaque do título no hero
const brandGradient = "linear-gradient(to right, #3B82F6, #8B5CF6, #EC4899)";

function StepCard({ step }: { step: WorkStep }) {
  const Icon = stepIcons[step.icon];
  return (
    <div className="h-full rounded-xl border border-border bg-card p-6">
      <Icon className="w-8 h-8 mb-4 text-primary" aria-hidden="true" />
      <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
      <p className="text-muted-foreground">{step.description}</p>
    </div>
  );
}

export function HowIWork() {
  const steps = workSteps.filter((step) => !step.highlight);
  const highlights = workSteps.filter((step) => step.highlight);

  return (
    <section id="como-trabalho" className="relative z-10 scroll-mt-16 py-12 md:py-16 bg-muted">
      <div className="max-w-7xl mx-auto px-4">
        <Reveal className="text-center mb-10 md:mb-12">
          <h2 className="text-3xl md:text-5xl font-bold">Como eu trabalho</h2>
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
            <Reveal key={step.title} className="mt-6">
              {/* borda em gradiente: o fundo aparece no padding de 2px */}
              <div className="rounded-xl p-[2px]" style={{ backgroundImage: brandGradient }}>
                <div className="flex flex-col gap-4 rounded-[10px] bg-card p-6 sm:flex-row sm:items-center sm:gap-6 md:p-8">
                  <Icon className="w-10 h-10 shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                      Diferencial
                    </p>
                    <h3 className="text-xl md:text-2xl font-bold mb-2">{step.title}</h3>
                    <p className="text-lg text-muted-foreground">{step.description}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
