import Image from "next/image";
import PageTransition from "@/components/PageTransition";

export const metadata = {
  title: "Sobre — Portella Photo",
  description:
    "História, manifesto e visão de Reginaldo Portella. Fotografia urbana, skate e natureza."
};

const AboutPage = () => {
  return (
    <PageTransition>
      <section className="grid gap-12 md:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <p className="text-xs uppercase tracking-[0.3em] text-mist">Sobre</p>
          <h2 className="font-heading text-3xl uppercase tracking-wide">
            Reginaldo Portella — Fotógrafo e Criador Visual
          </h2>
          <p className="text-sm leading-relaxed text-white/80">
            Portella Photo nasce da rua. Nasce do concreto quente, do som das
            rodas e do vento cortando os becos. Meu trabalho mistura skate,
            lifestyle e natureza sob uma ótica documental, focada em texturas
            reais e luz crua. Cada série é produzida pensando em editoriais,
            marcas e artistas que respiram cultura urbana.
          </p>
          <p className="text-sm leading-relaxed text-white/80">
            Já fotografei tours, campeonatos, campanhas e projetos pessoais em
            São Paulo, Barcelona e Lisboa. Busco conexões honestas com quem vive
            a rua: skatistas, músicos, dançarinos e creators independentes.
            Trabalho em projetos autorais, editoriais e comerciais.
          </p>
          <p className="text-sm leading-relaxed text-white/80">
            Referências: Atiba Jefferson, Sarah Mather, Martha Cooper, cinema
            independente brasileiro. Equipamentos híbridos, fluxo ágil e
            entrega pronta para galerias digitais, impressões e publicações.
          </p>
        </div>
        <div className="relative aspect-[3/4] overflow-hidden rounded-3xl border border-white/10 bg-graphite">
          <Image
            src="/photos/portella-portrait.jpg"
            alt="Retrato de Reginaldo Portella"
            fill
            className="object-cover"
            priority
          />
        </div>
      </section>
    </PageTransition>
  );
};

export default AboutPage;

