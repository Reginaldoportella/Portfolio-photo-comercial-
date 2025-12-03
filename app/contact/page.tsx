import Link from "next/link";
import PageTransition from "@/components/PageTransition";

export const metadata = {
  title: "Contato — Portella Photo",
  description:
    "Fale com Reginaldo Portella — Instagram, WhatsApp e Email para produções."
};

const contactLinks = [
  {
    label: "Instagram",
    href: "https://instagram.com/portellaphoto",
    description: "@portellaphoto — diário visual atualizado"
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/5511999990000",
    description: "Briefings, orçamentos e agendas"
  },
  {
    label: "Email",
    href: "mailto:contato@portellaphoto.com",
    description: "Envie referências, decks e press kits"
  }
];

const ContactPage = () => {
  return (
    <PageTransition>
      <section className="space-y-4">
        <p className="text-xs uppercase tracking-[0.3em] text-mist">
          Contato direto
        </p>
        <h2 className="font-heading text-3xl uppercase tracking-wide text-white">
          Projetos, tours, campanhas e editoriais
        </h2>
        <p className="text-sm text-white/80">
          Portella Photo é um estúdio móvel. Envie uma mensagem com contexto,
          referências e prazos. Respondo em até 24h úteis.
        </p>
      </section>

      <section className="grid gap-6 pt-10 md:grid-cols-3">
        {contactLinks.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            target="_blank"
            className="group rounded-2xl border border-white/10 bg-gradient-to-br from-black to-graphite/80 p-6 transition hover:-translate-y-1 hover:border-white/40"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-mist">
              {link.label}
            </p>
            <p className="mt-2 text-base font-semibold text-white">
              {link.description}
            </p>
            <span className="mt-6 inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.3em] text-white/60">
              Abrir →
            </span>
          </Link>
        ))}
      </section>
    </PageTransition>
  );
};

export default ContactPage;

