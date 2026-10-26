import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/Page";
import { Cricket, CricketGallery } from "@/components/sections";

export const Route = createFileRoute("/cricket")({
  head: () => ({
    meta: [
      { title: "Cricket — Yuvaan Pandey" },
      { name: "description", content: "Cricket journey — Singapore U16 Vice-Captain, U19 and Senior Men's National Team — including the ACC Men's Premier Cup 2026." },
    ],
  }),
  component: () => (
    <Page>
      <Cricket />
      <CricketGallery />
    </Page>
  ),
});
