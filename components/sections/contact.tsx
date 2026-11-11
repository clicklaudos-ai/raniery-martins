import { Linkedin, Mail, MessageCircle } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/utils";
import { contactLinks } from "@/lib/data";

const contactIcons = {
  LinkedIn: Linkedin,
  "E-mail": Mail,
  WhatsApp: MessageCircle,
};

export function Contact() {
  return (
    <section id="contato" className="relative z-10 scroll-mt-16 py-12 md:py-16">
      <Reveal className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Vamos trabalhar juntos</h2>
        <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          Estou sempre interessado em ouvir sobre novos projetos e oportunidades.
        </p>

        <ul className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4">
          {contactLinks.map((link, index) => {
            const Icon = contactIcons[link.label as keyof typeof contactIcons];
            const external = !link.href.startsWith("mailto:");
            return (
              <li key={link.label} className="w-full sm:w-auto">
                <a
                  href={link.href}
                  {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                  className={cn(
                    "inline-flex w-full sm:w-auto items-center justify-center gap-3 px-8 py-4 rounded-full text-lg font-medium transition-colors",
                    index === 0
                      ? "bg-primary text-primary-foreground hover:bg-primary/90"
                      : "border border-border hover:bg-primary/10"
                  )}
                >
                  <Icon className="w-5 h-5" aria-hidden="true" />
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>
      </Reveal>
    </section>
  );
}
