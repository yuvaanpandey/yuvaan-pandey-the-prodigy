import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/Page";
import { Reveal } from "@/components/Reveal";
import { Gallery } from "@/components/Gallery";
import { media } from "@/lib/media";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Yuvaan Pandey" },
      { name: "description", content: "Photos from the Singapore national cricket teams, the Awaaz Do documentary, Stories from the Stumps and UN Night Bhangra." },
    ],
  }),
  component: GalleryPage,
});

const albums = [
  { t: "Senior Men's National Team", photos: [media.mensPhotoshoot, media.mensBatting, media.mensThrowing, media.mensTeam, media.mensWalkout, media.mensPhotoshootAlt] },
  { t: "Singapore U19", photos: [media.u19Iran, media.u19Bowling, media.u19Malaysia, media.u19Team, media.u19Ceremony, media.u19Plane, media.u19DressingRoom, media.u19Squad] },
  { t: "Singapore U16", photos: [media.u16Japan, media.u16Nepal, media.u16Photoshoot, media.u16Team, media.u16Semi, media.u16Final, media.u16Coach, media.u16Squad] },
  { t: "Awaaz Do & Stories from the Stumps", photos: [media.awaazPoster, media.awaazStill5, media.awaazStill1, media.awaazBts, media.podcast, media.somjeet, media.awaazStill3, media.awaazStill4, media.podcast2, media.awaazStill6, media.awaazStill2, media.awaazBts2, media.trainStation, media.village] },
  { t: "UN Night Bhangra", photos: [media.bhangra2026Final, media.bhangra2025Stage, media.bhangra2026Group, media.bhangra2025Final, media.bhangra2026Producer, media.bhangra2025Group, media.bhangra2026Lift, media.bhangra2025Sign, media.bhangra2026Selfie, media.bhangra2025Stairs, media.bhangra2026Boys, media.bhangra2025Boys] },
  { t: "Certificates & Awards", photos: [media.crestResearch, media.crestCricscore, media.awardBlueBird, media.awardAiffDoc, media.awardSundarbanDirector, media.awardSundarbanOutstanding, media.awardAiffDirector, media.ssepLeadership, media.peAward] },
];

function GalleryPage() {
  return (
    <Page>
      <section className="pt-32 md:pt-40 pb-28 px-6 md:px-12">
        <div className="mx-auto max-w-[1400px]">
          <Reveal>
            <span className="type-eyebrow">Gallery</span>
            <h1 className="type-h2 mt-6">In <em className="font-display">pictures.</em></h1>
            <nav className="mt-8 flex flex-wrap gap-3">
              {albums.map((a, i) => (
                <a key={a.t} href={`#album-${i}`} className="px-4 py-2 border border-ink/15 rounded-full text-sm hover:bg-ink hover:text-white transition-colors">{a.t}</a>
              ))}
            </nav>
          </Reveal>
          {albums.map((a, i) => (
            <div key={a.t} id={`album-${i}`} className="mt-20 scroll-mt-28">
              <Reveal className="flex items-baseline justify-between flex-wrap gap-4 border-t border-ink/15 pt-6 mb-8">
                <h2 className="font-serif text-3xl md:text-4xl">{a.t}</h2>
                <span className="type-mono text-muted-foreground">{a.photos.length} photos</span>
              </Reveal>
              <Gallery photos={a.photos} columns={a.photos.length > 8 ? 4 : 3} />
            </div>
          ))}
        </div>
      </section>
    </Page>
  );
}
