"use client";

import { useMemo, useState } from "react";
import NextImage from "next/image";
import PhotoAlbum, { RenderPhotoProps } from "react-photo-album";
import "react-photo-album/styles.css";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import Captions from "yet-another-react-lightbox/plugins/captions";
import Download from "yet-another-react-lightbox/plugins/download";
import Zoom from "yet-another-react-lightbox/plugins/zoom";

export type GalleryImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

type Props = {
  photos: GalleryImage[];
};

const Gallery = ({ photos }: Props) => {
  const [index, setIndex] = useState<number | null>(null);

  const albumPhotos = useMemo(
    () =>
      photos.map((photo) => ({
        src: photo.src,
        width: photo.width,
        height: photo.height,
        alt: photo.alt
      })),
    [photos]
  );

  const renderPhoto = ({
    photo,
    layout,
    imageProps
  }: RenderPhotoProps) => (
    <div style={{ width: layout.width, padding: layout.padding ?? 0 }}>
      <div
        className="group relative h-full w-full cursor-pointer overflow-hidden rounded-2xl border border-white/5 bg-graphite"
        style={{ aspectRatio: `${layout.width} / ${layout.height}` }}
      >
        <NextImage
          src={photo.src}
          alt={photo.alt ?? "Portella Photo"}
          fill
          quality={90}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          loading="lazy"
          onClick={imageProps.onClick}
          placeholder="blur"
          blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMSIgaGVpZ2h0PSIxIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxyZWN0IHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGZpbGw9IiMxMTExMTEiLz48L3N2Zz4="
          className="object-cover transition duration-500 group-hover:scale-105 group-hover:opacity-80"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent opacity-0 transition group-hover:opacity-100" />
        <span className="pointer-events-none absolute bottom-3 left-3 text-[10px] uppercase tracking-[0.3em] text-white/80">
          {photo.alt}
        </span>
      </div>
    </div>
  );

  return (
    <>
      <PhotoAlbum
        layout="columns"
        photos={albumPhotos}
        spacing={24}
        padding={0}
        columns={(containerWidth) => {
          if (containerWidth < 640) return 1;
          if (containerWidth < 1024) return 2;
          return 3;
        }}
        renderPhoto={renderPhoto}
        onClick={({ index: current }) => setIndex(current)}
      />

      <Lightbox
        open={index !== null}
        close={() => setIndex(null)}
        slides={albumPhotos}
        index={index ?? 0}
        animation={{ fade: 400, swipe: 400 }}
        carousel={{ finite: false }}
        plugins={[Zoom, Captions, Download]}
      />
    </>
  );
};

export default Gallery;

