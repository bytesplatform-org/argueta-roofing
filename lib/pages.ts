/**
 * About, Gallery and Blog, word for word from the client's current site
 * (argueta-roofing.com, scraped December 2026). Nothing here is invented.
 */

export type GalleryPhoto = { src: string; w: number; h: number; alt: string };

const SIZES: [number, number][] = [
  [768, 1024], [1024, 768], [768, 1024], [1024, 768], [1024, 768], [1024, 768], [768, 1024], [1024, 768],
  [1080, 1920], [768, 1024], [1024, 768], [1024, 768], [1024, 576], [768, 1024], [768, 1024], [1024, 768],
  [1024, 768], [768, 1024], [768, 1024], [1024, 768], [1024, 768], [1024, 768], [1024, 768], [1024, 768],
  [768, 1024], [768, 1024], [1024, 768], [1024, 576], [1024, 576],
];

/** The 29 job-site photos, in the order the live gallery shows them. */
export const gallery: GalleryPhoto[] = SIZES.map(([w, h], i) => ({
  src: `/images/gallery/${String(i + 1).padStart(2, "0")}.jpg`,
  w,
  h,
  alt: `Argueta Roofing project photo ${i + 1}`,
}));

export const galleryPage = {
  title: "Project Gallery | Argueta Roofing",
  description:
    "Real photos of commercial roofing, tear-offs, and membrane installs by Argueta Roofing across Connecticut and New England.",
  hero: { src: "/images/gallery/23.jpg", alt: "Project gallery — Argueta Roofing" },
  h1: "Our Work",
  lede: "Real photos from our roofing and tear-off job sites.",
  cta: { title: "Like what you see?", body: "Get a free estimate for your own project." },
};

export const about = {
  title: "About Us | Argueta Roofing",
  description:
    "Argueta Roofing is an East Hartford, CT roofing and demolition crew. Flat roofs, tear-offs, and asbestos removal. Call (470) 624-1232.",
  hero: { src: "/images/gallery/17.jpg", alt: "Argueta Roofing team at work" },
  h1: "A roofing crew that shows up and finishes",
  lede: "Founded by Ivis Argueta in East Hartford, Connecticut. Flat roofs, tear-offs, demolition, and asbestos removal, done by the same crew from start to finish.",
  story: {
    title: "Careful work, clear answers, kept schedules",
    body: [
      "Argueta Roofing was started by Ivis Javier Argueta Samayoa with a simple idea: owners and property managers deserve a roofing contractor who answers the phone, shows up on the day promised, and finishes the details instead of rushing past them.",
      "Most of our work is on flat and low-slope commercial roofs: tearing off failed membranes, repairing decks, and installing new single-ply systems around drains, curbs, and rooftop units. Because demolition and asbestos removal often come with that kind of work, we do those too, so one crew owns the whole job.",
      "We work in English and Spanish, we put the scope and price in writing, and we walk the finished roof with you before we leave. That's how we'd want it done on our own building.",
    ],
  },
  values: {
    title: "What we stand for",
    lede: "Six standards we hold ourselves to on every project — big or small.",
    items: [
      { title: "Safety first", body: "Flagged edges, protected equipment, and a clean site every day." },
      { title: "Straight answers", body: "Honest inspections, written estimates, no surprise add-ons." },
      { title: "Details done right", body: "Flashings, drains, curbs, and seams get the time they need." },
      { title: "Kept schedules", body: "Six days a week, 7 AM to 7 PM, when we said we'd be there." },
      { title: "Bilingual team", body: "Clear communication in English and Spanish." },
      { title: "Ready to travel", body: "Jobs across Connecticut and up to four hours out." },
    ],
  },
  experience: {
    title: "A better service experience, by design",
    lede: "Generic promises are easy. We focus on the habits that actually make the difference.",
  },
  process: {
    title: "Four steps from first call to final walkthrough",
    lede: "A clean, predictable process so you always know what's next.",
  },
  travel: {
    title: "Local crew, ready to travel",
    body: "From East Hartford and Hartford County to New Haven, Springfield, Worcester, and Providence: responsive, local, and easy to reach.",
  },
  cta: {
    title: "Ready to work with a team that puts quality first?",
    body: "Get a free, no-pressure estimate and see what a careful, service-first process looks like.",
  },
};

export const blogPage = {
  title: "Roofing Tips & Insights | Argueta Roofing",
  description:
    "Practical advice for building owners and property managers: flat roof systems, repair vs. replacement, demolition, and asbestos.",
  hero: { src: "/images/gallery/21.jpg", alt: "Insights from Argueta Roofing" },
  h1: "Our Blog",
  lede: "Practical roofing advice for building owners and property managers.",
};

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string; // ISO
  image: string;
  body: string[];
};

/** Newest first, as the live blog lists them. */
export const posts: Post[] = [
  {
    slug: "tpo-epdm-pvc-flat-roof-guide",
    title: "TPO, EPDM, or PVC: Choosing a Flat Roof System in New England",
    excerpt:
      "All three single-ply membranes can last for decades. Here's how they differ, and which questions decide the right one for your building.",
    date: "2026-10-06",
    image: "/images/gallery/20.jpg",
    body: [
      "Most commercial flat roofs installed today are single-ply membranes: TPO, EPDM, or PVC. Each one can give a building decades of service when it's installed well. The differences come down to how the seams are made, how the surface handles heat, and what's on or near your roof.",
      "TPO is the white membrane you see on many newer commercial buildings. Its seams are welded with hot air, which makes them very strong, and the white surface reflects summer heat. For most warehouses, retail buildings, and offices, it's a cost-effective choice.",
      "EPDM is a black rubber membrane with a long track record. It's flexible in cold weather and simple to repair, but its seams are taped or glued rather than welded, so seam workmanship matters even more.",
      "PVC is also heat-welded and holds up especially well to grease, oils, and chemicals, which makes it a strong fit for restaurants and some industrial buildings. It usually costs more than TPO.",
      "Whatever the membrane, the details decide how long the roof lasts: insulation that stays dry, drains that actually drain, and properly flashed curbs and edges. Ask any contractor to explain how they'll handle those, not just which membrane they prefer.",
    ],
  },
  {
    slug: "repair-or-replace-flat-roof",
    title: "Repair or Replace? Five Signs Your Flat Roof Is Done",
    excerpt:
      "Patching makes sense until it doesn't. These five signs tell you it's time to stop chasing leaks and plan a tear-off.",
    date: "2026-09-15",
    image: "/images/gallery/18.jpg",
    body: [
      "A good repair can add years to a flat roof. But at some point, every dollar spent on patches is a dollar that would have been better spent on a new roof. Here are the signs we look for during an inspection.",
      "First, wet insulation. Once water gets under the membrane, the insulation soaks it up, loses its value, and starts to rot the deck. If a large share of the roof is wet, repairs only seal the water in.",
      "Second, leaks in more than one place, year after year. One leak is a repair. Leaks that move around the building mean the membrane or the seams are failing across the whole roof.",
      "Third, ponding water that sits for days after rain. Standing water speeds up aging and points to drainage or deck problems that a patch can't fix.",
      "Fourth, a membrane that's cracked, shrunk, or pulling away from the edges and curbs. Fifth, age: a roof near the end of its expected life will usually cost more to keep patching than to replace on your schedule instead of in an emergency. A thorough inspection with photos is the best way to decide.",
    ],
  },
  {
    slug: "asbestos-before-renovation-demolition",
    title: "Asbestos and Your Building: What to Know Before Renovation or Demolition",
    excerpt:
      "If your building went up before the 1980s, asbestos may be hiding in the roof, the floors, or the pipe insulation. Here's how to deal with it safely.",
    date: "2026-08-25",
    image: "/images/gallery/19.jpg",
    body: [
      "Asbestos was used for decades in building materials because it's strong and fire-resistant. In older buildings it can turn up in roofing felts and coatings, floor tiles and adhesives, siding, pipe and boiler insulation, and ceiling texture.",
      "Undisturbed and in good condition, many of these materials pose little risk. The danger comes when they're cut, broken, or torn out during renovation or demolition, which releases fibers into the air.",
      "That's why testing comes first. Before a renovation or demolition, suspect materials should be sampled and tested by a qualified lab. The results decide what has to be removed and how.",
      "When removal is needed, the work area is contained, the material is kept wet to limit dust, and it's packaged and disposed of following state and federal rules. Cutting corners here can expose workers and occupants and put the project on hold.",
      "If you're planning work on an older building, bring up asbestos at the estimate. Planning for it up front keeps the schedule and the budget honest.",
    ],
  },
  {
    slug: "rooftop-units-flat-roof-leaks",
    title: "Why Most Flat Roof Leaks Start Around Rooftop Units",
    excerpt:
      "HVAC curbs, pipes, and service traffic are where flat roofs wear out first. Here's how to protect those spots.",
    date: "2026-07-28",
    image: "/images/gallery/24.jpg",
    body: [
      "On most commercial roofs, the open field of the membrane is not where leaks start. They start where something comes through or sits on the roof: HVAC curbs, gas lines, pipe supports, hatches, and drains.",
      "Every penetration needs its own flashing, and every flashing is a seam that has to be done right. When a roof is installed in a hurry, these details are the first to fail.",
      "Service traffic adds wear. Technicians walking to and from rooftop units, dragging tools and dropping screws, slowly wear the membrane thin along the same paths. Walkway pads along those routes and around the units protect the roof where it takes the most abuse.",
      "Supports matter too. Gas lines and conduit should sit on proper pipe supports, not directly on the membrane, so they can move with temperature changes without cutting into the roof.",
      "A yearly inspection that focuses on curbs, penetrations, and drains catches small problems before they turn into wet insulation and ceiling stains.",
    ],
  },
];

export const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

/** Rough reading time at 220 words a minute */
export const readMinutes = (p: Post) => Math.max(1, Math.round(p.body.join(" ").split(/\s+/).length / 220));

/* ------------------------------------------------------------- services */

export const servicesPage = {
  title: "Roofing, Demolition & Asbestos Removal | Argueta Roofing",
  description:
    "Flat and low-slope roofing, demolition, and asbestos removal from East Hartford, CT, serving Connecticut and New England. Free written estimates.",
  hero: { src: "/images/gallery/22.jpg", alt: "Argueta Roofing services" },
  h1: "Our Services",
  lede: "Roof installs and repairs, full tear-offs, demolition, and asbestos removal, handled by one crew on one schedule.",
  cta: { title: "Need a Roof Inspected or Replaced?", body: "Free written estimates across Connecticut and New England." },
};

export type ServiceDetail = {
  /** the live page's photo for this service */
  hero: string;
  description: string;
  intro: string[];
  essentials: string[];
  steps: { title: string; body: string }[];
};

const fit =
  "This service is a good fit for homeowners and property managers who want a clean, professional result without juggling the details themselves. We handle the prep, the finish work, and the cleanup so the space is ready to enjoy when we're done.";

export const serviceDetails: Record<string, ServiceDetail> = {
  roofing: {
    hero: "/images/gallery/11.jpg",
    description:
      "Flat and low-slope roof replacement, installation, and repair: TPO, EPDM, and PVC. Free estimates from Argueta Roofing. Call (470) 624-1232.",
    intro: [
      "Flat roofs fail at the details: open seams, tired flashings, clogged drains, and wet insulation hiding under a membrane that still looks fine from the hatch. Argueta Roofing inspects the whole roof, tells you plainly whether it needs a repair or a replacement, and then does the work with our own crew. On replacements we tear off to the deck, fix what's underneath, install new insulation, and fasten and weld a single-ply membrane around every drain, curb, and rooftop unit. The result is a roof that drains, seals, and holds up to New England winters.",
      fit,
    ],
    essentials: [
      "TPO, EPDM, and PVC single-ply membrane systems",
      "Full tear-offs with deck inspection and repair",
      "Insulation replacement and tapered drainage",
      "Flashings, curbs, and rooftop-unit details done right",
      "Drain, scupper, and walkway pad installation",
      "Leak repairs and roof inspections with photo reports",
    ],
    steps: [
      { title: "Roof Inspection", body: "We walk the roof, check seams, flashings, and drains, and look for wet insulation and soft decking." },
      { title: "Written Estimate", body: "Repair or replacement, the system we recommend, the schedule, and the price, all itemized." },
      { title: "Tear-Off & Install", body: "Old roof removed, deck repaired, insulation and membrane installed, every detail sealed." },
      { title: "Final Walkthrough", body: "We walk the finished roof with you, check every seam and drain, and leave the site clean." },
    ],
  },
  demolition: {
    hero: "/images/gallery/13.jpg",
    description:
      "Roof tear-offs, interior demolition, and selective tear-outs with full debris removal. Free estimates from Argueta Roofing. Call (470) 624-1232.",
    intro: [
      "Good demolition is planned, not just loud. Before we start, we look at what's staying, what's coming out, and how the debris leaves the building, so the site stays safe and the next trade can start on time. Argueta Roofing handles full roof tear-offs down to the deck, interior gut-outs, and selective demolition for renovations, with dumpsters, haul-away, and daily cleanup included. Because we're roofers too, we know how to open up a building without damaging the parts that need to stay.",
      fit,
    ],
    essentials: [
      "Full roof tear-offs down to the deck",
      "Interior demolition and gut-outs for renovations",
      "Selective demolition around what needs to stay",
      "Dumpsters, debris haul-away, and site cleanup",
      "Protection for rooftop units, drains, and finishes",
      "Coordinated with roofing so one crew owns the schedule",
    ],
    steps: [
      { title: "Site Walk", body: "We look at the structure, confirm what's coming out and what stays, and plan access and debris removal." },
      { title: "Written Scope", body: "An itemized estimate with the demolition plan, disposal, schedule, and price." },
      { title: "Demolition", body: "Controlled tear-out with protected surroundings, daily cleanup, and debris hauled off site." },
      { title: "Clean Handoff", body: "The site is left broom-clean and ready for the next phase of work." },
    ],
  },
  "asbestos-removal": {
    hero: "/images/gallery/14.jpg",
    description:
      "Testing coordination, containment, removal, and disposal of asbestos-containing materials. Free estimates from Argueta Roofing. Call (470) 624-1232.",
    intro: [
      "Many buildings put up before the 1980s still have asbestos in old roofing, flooring, siding, pipe insulation, or ceiling texture. Disturbing it during a renovation or demolition releases fibers you can't see. Argueta Roofing makes sure suspect materials are tested before work starts, sets up containment, removes the material carefully, and handles disposal following Connecticut and federal requirements. When the asbestos work is part of a roof replacement or demolition, it all runs on one schedule with the same crew.",
      fit,
    ],
    essentials: [
      "Testing of suspect materials before work begins",
      "Asbestos roofing, flooring, siding, and insulation removal",
      "Work-area containment and protection",
      "Wet removal methods to keep fibers down",
      "Packaging and disposal following state and federal rules",
      "Coordinated with demolition and roof replacement",
    ],
    steps: [
      { title: "Inspection & Testing", body: "We identify suspect materials and have samples tested so the scope is based on facts." },
      { title: "Written Plan", body: "What's coming out, how the area will be contained, disposal, schedule, and price." },
      { title: "Containment & Removal", body: "The work area is sealed off and the material is removed using wet methods and careful handling." },
      { title: "Disposal & Cleanup", body: "Material is packaged and disposed of properly, and the area is cleaned before we hand it back." },
    ],
  },
};

/** The same on every service page of the live site */
export const serviceShared = {
  ask: {
    title: "Need this service?",
    body: "Tell us about your space and we'll send a clear, no-pressure estimate.",
    points: ["Free, no-pressure estimates", "Local, responsive service", "Clear timelines & communication"],
  },
  serving: {
    title: "Serving Connecticut & New England",
    body: "Based in East Hartford, serving all of Connecticut and jobs up to four hours away. Not sure if we cover your address? Mention it when you request your free estimate.",
  },
  essentialsTitle: "Every project covers the essentials",
  stepsTitle: "Four steps from first call to final walkthrough",
  difference: {
    title: "The difference a careful job makes",
    lede: "Small choices in prep, materials, and finish work add up to a result that looks better and lasts longer.",
    items: [
      { title: "Polished Finish", body: "A clean, professional result that elevates the look and feel of the space." },
      { title: "Built to Last", body: "Careful preparation and quality materials help the result hold up over time." },
      { title: "Detail-Driven", body: "We sweat the edges, transitions, and finish work that cheaper jobs skip." },
      { title: "Respect for Time", body: "Clear timelines and steady communication from first contact to walkthrough." },
    ],
  },
  standards: {
    title: "Detail-driven from start to finish",
    lede: "Premium results come from disciplined habits — not shortcuts. Here's the standard we hold ourselves to on every project.",
    items: [
      { title: "Clear Communication", body: "Straightforward answers, transparent scope, no surprises." },
      { title: "Careful Preparation", body: "Surfaces, materials, and the site are prepped before any real work begins." },
      { title: "Professional Materials", body: "We work with materials chosen for the finish and longevity they deliver." },
      { title: "Respect for Property", body: "Floors, fixtures, and surroundings are protected throughout the project." },
      { title: "Final Quality Check", body: "Every job ends with a walkthrough so the result matches expectations." },
    ],
  },
  faqs: (name: string): [string, string][] => [
    [
      `How long does ${name} typically take?`,
      "Timelines depend on the size and scope of the project. After a quick conversation about your space, we'll share a realistic estimate before any work starts.",
    ],
    [
      "Do you provide free estimates?",
      "Yes — every project starts with a free, no-pressure estimate so you know exactly what's included before deciding to move forward.",
    ],
    [
      "What preparation is included?",
      "Careful prep is part of the work. We protect surrounding surfaces, prepare the work area, and stage materials so the project runs cleanly start to finish.",
    ],
    [
      "Can you help us choose finishes or materials?",
      "Absolutely. We're happy to walk through options that fit the look you want and the way the space is actually used day-to-day.",
    ],
    ["Do you clean up after the project?", "Yes. Cleanup and a final walkthrough are part of every job — the space should feel finished, not unfinished."],
    [
      "What areas do you serve?",
      "We're based in East Hartford and serve Hartford County, the rest of Connecticut, and jobs up to about four hours away in Massachusetts, Rhode Island, and eastern New York. Not sure about your address? Just ask when you request your estimate.",
    ],
  ],
  cta: {
    body: "Share a few details about your project and we'll get back to you with clear next steps.",
  },
};
