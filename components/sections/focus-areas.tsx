import { ListChecks, PackageCheck, PiggyBank, UserCog } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { focusAreas } from "@/lib/data";

const areaIcons = {
  costs: PiggyBank,
  team: UserCog,
  value: PackageCheck,
  backlog: ListChecks,
};

export function FocusAreas() {
  return (
    <section id="atuacao" className="relative z-10 scroll-mt-16 py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4">
        <Reveal className="text-center mb-10 md:mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">No que tenho trabalhado</h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            As frentes do meu dia a dia como Product Owner na ClickLaudos.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {focusAreas.map((area) => {
            const Icon = areaIcons[area.icon];
            return (
              <Reveal key={area.title} className="h-full">
                <div className="h-full rounded-xl border border-border bg-card p-6">
                  <Icon className="w-8 h-8 mb-4 text-primary" aria-hidden="true" />
                  <h3 className="text-lg font-semibold mb-2">{area.title}</h3>
                  <p className="text-muted-foreground">{area.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
