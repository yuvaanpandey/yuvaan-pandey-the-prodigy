import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/Page";
import { Research } from "@/components/sections";

export const Route = createFileRoute("/research")({
  head: () => ({
    meta: [
      { title: "Research — Yuvaan Pandey" },
      { name: "description", content: "Does the good-length wicket zone survive match context? Hawk-Eye ball-tracking research published in NHSJS and the Wharton Sports Analytics Journal and presented at icSPORTS 2026, plus the Wharton Moneyball yellow-card study." },
    ],
  }),
  component: () => (
    <Page>
      <Research />
    </Page>
  ),
});
