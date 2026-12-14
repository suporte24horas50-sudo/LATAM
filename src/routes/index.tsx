import { createFileRoute } from "@tanstack/react-router";
import { Pack2DViralLanding } from "@/components/landing/Pack2DViralLanding";

const TITLE = "Pack 2D Viral — +5.000 vídeos Stickman listos para publicar";
const DESC =
  "Biblioteca digital con +5.000 videos Stickman listos para descargar y publicar en TikTok, Reels y YouTube Shorts.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <Pack2DViralLanding />;
}
