import PageTransition from "@/components/PageTransition";
import { videoGrid } from "@/data/videos";

export const metadata = {
  title: "Vídeos — Portella Photo",
  description:
    "Seleção de vídeos, reels e colaborações dirigidas por Reginaldo Portella."
};

const VideoPage = () => {
  return (
    <PageTransition>
      <section className="space-y-4">
        <p className="text-xs uppercase tracking-[0.3em] text-mist">Vídeos</p>
        <h2 className="font-heading text-3xl uppercase tracking-wide">
          Video journal — Skate, rua e vida real
        </h2>
        <p className="text-sm text-white/80">
          Clips autorais e colaborações com marcas, crews e festivais. Cada
          take expande a narrativa fotográfica para movimento.
        </p>
      </section>

      <section className="grid gap-8 pt-10 md:grid-cols-2">
        {videoGrid.map((video) => (
          <article
            key={video.id}
            className="space-y-3 rounded-2xl border border-white/10 bg-graphite/40 p-5"
          >
            <div className="relative aspect-video overflow-hidden rounded-xl border border-white/5">
              <iframe
                src={video.url}
                title={video.title}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full"
              />
            </div>
            <p className="text-xs uppercase tracking-[0.3em] text-white/70">
              {video.title}
            </p>
          </article>
        ))}
      </section>
    </PageTransition>
  );
};

export default VideoPage;

