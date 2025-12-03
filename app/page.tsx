import Gallery from "@/components/Gallery";
import PageTransition from "@/components/PageTransition";
import { galleryImages } from "@/data/photos";

export const metadata = {
  title: "Portella Photo — Skate • Rua • Cidade • Natureza"
};

const HomePage = () => {
  return (
    <PageTransition>
      <section className="space-y-6 text-sm uppercase tracking-[0.3em] text-mist">
        <p>Reginaldo Portella — Fotógrafo e Criador Visual</p>
        <h1 className="font-heading text-4xl uppercase tracking-wide text-white md:text-5xl">
          Portella Photo
        </h1>
        <p className="max-w-2xl text-base normal-case tracking-normal text-white/80">
          Rua • Arquitetura minimalista • Natureza
          • Narrativas visuais urbanas com camadas
          de luz, texturas e movimentos reais.
        </p>
      </section>

      <section className="pt-10">
        <Gallery photos={galleryImages} />
      </section>
    </PageTransition>
  );
};

export default HomePage;

