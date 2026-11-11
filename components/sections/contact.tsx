import { Linkedin, Mail, MessageCircle } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { contactLinks } from "@/lib/data";

const contactIcons = {
  LinkedIn: Linkedin,
  "E-mail": Mail,
  WhatsApp: MessageCircle,
};

export function Contact() {
  return (
    <section id="contato" className="relative z-10 scroll-mt-16 py-12 md:py-20">
      <Reveal className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-5xl font-bold lowercase mb-4">Vamos trabalhar juntos</h2>
        <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
          Estou sempre interessado em ouvir sobre novos projetos e oportunidades.
        </p>

        <ul className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-5">
          {contactLinks.map((link) => {
            const Icon = contactIcons[link.label as keyof typeof contactIcons];
            const external = !link.href.startsWith("mailto:");
            return (
              <li key={link.label} className="w-full max-w-xs sm:w-auto">
                <a
                  href={link.href}
                  {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                  className="btn-hard w-full sm:w-auto !px-8 !py-4 text-lg lowercase"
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
