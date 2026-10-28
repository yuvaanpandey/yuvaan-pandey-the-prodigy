import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/Page";
import { Hero, Marquee, Pillars, About, Testimonials, Explore } from "@/components/sections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Yuvaan Pandey — Scholar, Researcher, Singapore National Cricketer" },
      { name: "description", content: "IB Diploma student at UWCSEA Dover, Sigma Xi–elected sports analytics researcher, community leader and Singapore Men's National Team cricketer." },
      { property: "og:title", content: "Yuvaan Pandey — Singapore" },
      { property: "og:description", content: "Scholar, researcher, leader and changemaker — and a Singapore Men's National Team cricketer." },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <Page>
      <Hero />
      <Marquee />
      <Pillars />
      <About />
      <Testimonials />
      <Explore />
    </Page>
  );
}
