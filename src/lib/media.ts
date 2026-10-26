// Photo catalog for the CommonApp media in src/assets/media.
const files = import.meta.glob<string>("../assets/media/*.jpg", { eager: true, import: "default" });

export type Photo = { src: string; alt: string; caption: string; w: number; h: number };

const L = { w: 1600, h: 1066 } as const;
const W = { w: 1600, h: 900 } as const;
const P = { w: 1067, h: 1600 } as const;
const T = { w: 1200, h: 1600 } as const;

function photo(slug: string, alt: string, caption: string, size: { w: number; h: number }): Photo {
  const src = files[`../assets/media/${slug}.jpg`];
  if (!src) throw new Error(`Missing media asset: ${slug}`);
  return { src, alt, caption, ...size };
}

export const media = {
  // Senior men's
  mensPhotoshoot: photo("mens-photoshoot-2", "Yuvaan Pandey in the Singapore national kit, pointing to the crest", "Singapore Men's National Team, 2026", P),
  mensPhotoshootAlt: photo("mens-photoshoot", "Yuvaan Pandey in the Singapore national kit, tossing a ball", "Singapore Men's National Team photoshoot", P),
  mensBatting: photo("mens-batting-qatar", "Yuvaan batting for Singapore against Qatar", "Batting for Singapore vs Qatar", L),
  mensThrowing: photo("mens-throwing-qatar", "Yuvaan throwing from the outfield against Qatar", "In the field vs Qatar", L),
  mensWalkout: photo("mens-walkout", "Yuvaan walking out in Singapore team kit", "Match-day walkout, Senior Men's squad", L),
  mensTeam: photo("mens-team", "Singapore Men's National Team squad photo", "Singapore Men's National Team", L),
  // U19
  u19Bowling: photo("u19-bowling", "Yuvaan bowling for Singapore U19", "Bowling for Singapore U19 — ACC U19 Premier Cup", L),
  u19Iran: photo("u19-iran-celebration", "Yuvaan celebrating a wicket on his knees against Iran", "Wicket celebration vs Iran, ACC U19 Premier Cup", L),
  u19Malaysia: photo("u19-malaysia-wicket", "Singapore U19 players celebrating a wicket against Malaysia", "Wicket vs Malaysia, U19", L),
  u19Team: photo("u19-team", "Singapore U19 squad at the ACC U19 Premier Cup 2025", "Singapore U19 — ACC U19 Men's Premier Cup 2025, UAE", L),
  u19Ceremony: photo("u19-ceremony", "Singapore U19 team at the tournament ceremony", "U19 tournament ceremony", L),
  u19DressingRoom: photo("u19-dressing-room", "Singapore's home dugout tent with flag at the U19 Premier Cup", "Home dugout, ACC U19 Premier Cup", L),
  u19Plane: photo("u19-plane", "Yuvaan with U19 teammates on the flight", "En route with the U19 squad", { w: 1600, h: 957 }),
  u19Squad: photo("u19-squad", "Singapore Men's U19 squad announcement graphic featuring Yuvaan", "U19 squad announcement", { w: 1600, h: 890 }),
  // U16
  u16Japan: photo("u16-japan", "Yuvaan in the field against Japan", "vs Japan, ACC U16 East Zone Cup", P),
  u16Nepal: photo("u16-nepal-batting", "Yuvaan batting against Nepal", "Batting vs Nepal, ACC U16 East Zone Cup", { w: 1600, h: 1067 }),
  u16Team: photo("u16-team", "Singapore U16 team photo", "Singapore U16 — ACC Men's U16 East Zone Cup 2025, Malaysia", L),
  u16Photoshoot: photo("u16-photoshoot", "Yuvaan in Singapore U16 kit holding a ball", "Singapore U16 Vice-Captain", P),
  u16Coach: photo("u16-coach", "Yuvaan with the U16 coach", "With the U16 coach", { w: 1058, h: 1600 }),
  u16Final: photo("u16-finals-poster", "ACC U16 East Zone Cup grand finale poster, Nepal vs Singapore", "Grand Finale poster — Nepal vs Singapore", { w: 1264, h: 1600 }),
  u16Semi: photo("u16-semifinal-poster", "ACC U16 semi-final poster, Hong Kong vs Singapore", "Semi-final poster — Hong Kong vs Singapore", { w: 1303, h: 1600 }),
  u16Squad: photo("u16-squad", "Singapore Men's U16 squad announcement graphic", "U16 squad announcement", { w: 1600, h: 720 }),
  // Stories from the Stumps / Awaaz Do
  podcast: photo("cabi-podcast", "Yuvaan interviewing a blind cricketer on stage for Stories from the Stumps", "Stories from the Stumps — podcast recording", W),
  podcast2: photo("cabi-podcast-2", "Podcast set in an indoor stadium with Yuvaan and a player", "Stories from the Stumps — on set", W),
  somjeet: photo("cabi-somjeet-singh", "Yuvaan with Somjeet Singh", "With Mr Somjeet Singh", T),
  trainStation: photo("cabi-train-station", "A railway platform scene from the documentary shoot", "On location", W),
  village: photo("cabi-village", "A woman carrying a bag through fields in a village", "On location in a village", W),
  awaazPoster: photo("awaaz-poster", "Awaaz Do: The World Will Listen press-kit poster", "Awaaz Do — press kit", { w: 1131, h: 1600 }),
  awaazStill1: photo("awaaz-still-1", "Three women smiling, film still from Awaaz Do", "Awaaz Do — film still", W),
  awaazStill2: photo("awaaz-still-2", "Two figures by a lake at dusk, film still", "Awaaz Do — film still", W),
  awaazStill3: photo("awaaz-still-3", "Close-up of hands holding a white cane", "Awaaz Do — film still", W),
  awaazStill4: photo("awaaz-still-4", "A player running along a lakeside road", "Awaaz Do — film still", W),
  awaazStill5: photo("awaaz-still-5", "A blind cricketer batting in front of the wicket-keeper", "Awaaz Do — film still", W),
  awaazStill6: photo("awaaz-still-6", "Stumps in the foreground with a player on the ground", "Awaaz Do — film still", W),
  awaazBts: photo("awaaz-bts", "Yuvaan interviewing a player and her mother", "Awaaz Do — behind the scenes", W),
  awaazBts2: photo("awaaz-bts-2", "Wide shot of a practice ground during filming", "Awaaz Do — behind the scenes", W),
  awardBlueBird: photo("award-blue-bird", "Blue Bird Film Festival Best Documentary certificate", "Best Documentary — Blue Bird Film Festival", { w: 1600, h: 1131 }),
  awardAiffDoc: photo("award-world-will-listen", "Asian Independent Film Festival Best Documentary certificate", "Best Documentary — Asian Independent Film Festival", { w: 1600, h: 1150 }),
  awardAiffDirector: photo("award-world-will-listen-bd", "Asian Independent Film Festival Best Director finalist certificate", "Best Director (Finalist) — Asian Independent Film Festival", { w: 1600, h: 1150 }),
  awardSundarbanDirector: photo("award-sundarban-director", "Sundarban International Film Festival Best Director certificate", "Best Director — Sundarban International Film Festival", { w: 1131, h: 1600 }),
  awardSundarbanOutstanding: photo("award-sundarban-outstanding", "Sundarban International Film Festival Outstanding Achievement certificate", "Outstanding Achievement (Documentary) — Sundarban IFF", { w: 1131, h: 1600 }),
  // UN Night Bhangra
  bhangra2025Stage: photo("bhangra-2025-stage", "Bhangra troupe performing on a lit stage at UN Night 2025", "UN Night 2025 — on stage", L),
  bhangra2025Final: photo("bhangra-2025-final-pose", "Bhangra troupe's final pose with light sticks", "UN Night 2025 — final pose", { w: 1600, h: 1067 }),
  bhangra2025Sign: photo("bhangra-2025-un-sign", "Dancers with glowing sticks under blue light", "UN Night 2025", L),
  bhangra2025Stairs: photo("bhangra-2025-stairs", "A dancer silhouetted in a green spotlight", "UN Night 2025", L),
  bhangra2025Group: photo("bhangra-2025-group", "Bhangra troupe group photo outdoors", "UN Night 2025 — the troupe", T),
  bhangra2025Boys: photo("bhangra-2025-boys", "The boys of the 2025 Bhangra troupe", "UN Night 2025", T),
  bhangra2026Final: photo("bhangra-2026-final-pose", "Bhangra troupe's final pose under purple stage lights", "UN Night 2026 — final pose", W),
  bhangra2026Group: photo("bhangra-2026-group", "The 2026 Bhangra troupe in red and blue outfits", "UN Night 2026 — the troupe Yuvaan produced", { w: 1600, h: 1200 }),
  bhangra2026Producer: photo("bhangra-2026-producer", "Yuvaan receiving producer's gifts", "UN Night 2026 — thank-you gifts for the producers", T),
  bhangra2026Lift: photo("bhangra-2026-lift", "The troupe packed into a lift before the show", "UN Night 2026 — backstage", T),
  bhangra2026Selfie: photo("bhangra-2026-selfie", "Selfie of the Bhangra troupe", "UN Night 2026", { w: 1600, h: 1200 }),
  bhangra2026Boys: photo("bhangra-2026-boys", "The boys of the 2026 Bhangra troupe", "UN Night 2026", T),
  // Certificates
  crestCricscore: photo("cert-crest-cricscore", "CREST Gold Award certificate for CricScore+", "CREST Gold — CricScore+", { w: 1157, h: 1600 }),
  crestResearch: photo("cert-crest-research", "CREST Gold Award certificate for the ball-tracking study", "CREST Gold — ball-tracking study", { w: 1197, h: 1600 }),
  ssepLeadership: photo("cert-ssep-leadership", "SSEP 2026 Certificate of Leadership", "SSEP 2026 — Certificate of Leadership", { w: 1600, h: 1131 }),
  peAward: photo("cert-pe-award-letter", "GCSE Physical Education Academic Award letter", "GCSE PE Academic Award letter", { w: 1112, h: 1600 }),
};
