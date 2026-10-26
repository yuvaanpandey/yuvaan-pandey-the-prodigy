import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/Page";
import { Leadership, Bhangra } from "@/components/sections";

export const Route = createFileRoute("/leadership")({
  head: () => ({
    meta: [
      { title: "Leadership — Yuvaan Pandey" },
      { name: "description", content: "Captaincy and leadership roles across cricket, basketball, entrepreneurship, service and UN Night Bhangra." },
    ],
  }),
  component: () => (
    <Page>
      <Leadership />
      <Bhangra />
    </Page>
  ),
});
