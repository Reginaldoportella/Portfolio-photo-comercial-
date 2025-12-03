export type VideoItem = {
  id: string;
  title: string;
  url: string;
  platform: "youtube" | "vimeo";
};

export const videoGrid: VideoItem[] = [
  {
    id: "portella-video-01",
    title: "Linha na Praça Roosevelt",
    url: "https://www.youtube.com/embed/zpOULjyy-n8",
    platform: "youtube"
  },
  {
    id: "portella-video-02",
    title: "Cruise pela orla",
    url: "https://www.youtube.com/embed/9bZkp7q19f0",
    platform: "youtube"
  },
  {
    id: "portella-video-03",
    title: "Flow pelas ruas",
    url: "https://player.vimeo.com/video/76979871?h=bf4c7e0c2a",
    platform: "vimeo"
  },
  {
    id: "portella-video-04",
    title: "Concrete dreams",
    url: "https://player.vimeo.com/video/327292558?h=64d03f2333",
    platform: "vimeo"
  }
];

