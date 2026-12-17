/**
 * About, Gallery, Blog and Services. The copy follows the keyword and on-page
 * content plan of December 17, 2026; the rest is the client's earlier site.
 */

export type GalleryPhoto = { src: string; w: number; h: number; alt: string };

const SIZES: [number, number][] = [
  [768, 1024], [1024, 768], [768, 1024], [1024, 768], [1024, 768], [1024, 768], [768, 1024], [1024, 768],
  [1080, 1920], [768, 1024], [1024, 768], [1024, 768], [1024, 576], [768, 1024], [768, 1024], [1024, 768],
  [1024, 768], [768, 1024], [768, 1024], [1024, 768], [1024, 768], [1024, 768], [1024, 768], [1024, 768],
  [768, 1024], [768, 1024], [1024, 768], [1024, 576], [1024, 576],
];

/** What each photo shows. No city or membrane type unless the client confirms it. */
const ALTS = [
  "Crew member working on a new white single-ply membrane on a large commercial flat roof",
  "Older ballasted flat roof with the gravel raked into rows before replacement",
  "Finished white single-ply membrane running along the parapet edge of a commercial roof",
  "Concrete pavers set around a rooftop HVAC unit on a gravel-ballasted flat roof",
  "New white flat roof membrane around rooftop HVAC units and pipe supports",
  "Steel deck exposed around a drain opening in a flat roof",
  "White flat roof membrane behind a yellow safety flag line, with a rooftop exhaust fan",
  "Paver walkway around a rooftop HVAC unit on a ballasted commercial roof",
  "Gray walkway pads around a rooftop HVAC unit on a white single-ply roof at dusk",
  "Black membrane flashing sealed around the corner of a rooftop curb",
  "Insulation cover board fastened down before the new flat roof membrane goes on",
  "Roofing crew on a new white single-ply membrane across a large commercial flat roof",
  "Roof tear-off in progress beside a red commercial building",
  "Flat roof torn off down to the steel deck, with old insulation being cleared",
  "Roofing crew in hi-vis vests clearing gravel from a ballasted roof during a tear-off",
  "New white flat roof at sunset beside a red commercial building",
  "Crew member on a newly installed white flat roof membrane at dusk",
  "Section of old flat roof cut open for a tear-off, with a safety flag line along the edge",
  "Roofing crew hauling away old roofing during a tear-off down to the steel deck",
  "Cover board fastened in rows beside a white membrane parapet on a commercial roof",
  "Wide white single-ply membrane field on a commercial flat roof at dusk",
  "Insulation cover board fastened across a large commercial roof before the membrane",
  "Cover board and new membrane going down around rooftop HVAC units",
  "Walkway pads around a covered roof curb on a new white flat roof membrane",
  "Row of rooftop HVAC units with walkway pads on a white single-ply roof",
  "Black membrane flashing wrapped around a rooftop equipment support",
  "Tapered insulation set around a roof drain on a flat roof",
  "Paver walkway beside a large rooftop HVAC unit on a gravel-ballasted roof",
  "New pavers laid around a rooftop air handler on a ballasted flat roof",
];

/** The 29 job-site photos, in the order the live gallery shows them. */
export const gallery: GalleryPhoto[] = SIZES.map(([w, h], i) => ({
  src: `/images/gallery/${String(i + 1).padStart(2, "0")}.jpg`,
  w,
  h,
  alt: ALTS[i],
}));

export const galleryPage = {
  title: "Commercial Roofing Project Photos in CT | Argueta Roofing",
  description:
    "See real commercial roofing projects in Connecticut: flat roof replacements, TPO and EPDM installs, and tear-offs by Argueta Roofing. Get a free estimate.",
  hero: { src: "/images/gallery/23.jpg", alt: "Project gallery — Argueta Roofing" },
  h1: "Commercial Roofing Project Gallery",
  lede: "Real photos from our commercial flat roof replacements, TPO and EPDM installs, and tear-off job sites across Connecticut.",
  cta: { title: "Need a Commercial Roof Like These?", body: "Get a free commercial roofing estimate for your building." },
};

export const about = {
  title: "About Argueta Roofing | Bilingual Roofer, East Hartford CT",
  description:
    "Meet Argueta Roofing, a bilingual commercial roofing crew in East Hartford, CT founded by Ivis Argueta. Flat roofs, tear-offs, demolition. Hablamos Español.",
  hero: { src: "/images/gallery/17.jpg", alt: "Argueta Roofing team at work" },
  h1: "About Argueta Roofing: A Commercial Roofing Crew That Shows Up and Finishes",
  lede: "Founded by Ivis Argueta in East Hartford, Connecticut. Commercial flat roofs, tear-offs, demolition, and asbestos removal, done by the same bilingual crew from start to finish.",
  story: {
    title: "Careful work, clear answers, kept schedules",
    body: [
      "Argueta Roofing was started by Ivis Javier Argueta Samayoa with a simple idea: building owners and property managers deserve a commercial roofing contractor who answers the phone, shows up on the day promised, and finishes the details instead of rushing past them.",
      "Most of our work is on flat and low-slope commercial roofs: tearing off failed membranes, repairing decks, and installing new single-ply systems around drains, curbs, and rooftop units. Because demolition and asbestos removal often come with that kind of work, we do those too, so one crew owns the whole job.",
      "As a bilingual roofing contractor, we work in English and Spanish, we put the scope and price in writing, and we walk the finished roof with you before we leave. That's how we'd want it done on our own building.",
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
      { title: "Bilingual team", body: "Clear communication in English and Spanish. Hablamos Español." },
      { title: "Ready to travel", body: "Jobs across Connecticut and up to four hours out." },
    ],
  },
  experience: {
    title: "Why Property Managers Trust Our Roofing Crew",
    lede: "Generic promises are easy. We focus on the habits that actually make the difference.",
  },
  process: {
    title: "Four Steps From Free Estimate to Final Walkthrough",
    lede: "A clean, predictable process so you always know what's next.",
  },
  travel: {
    title: "Local crew, ready to travel",
    body: "From East Hartford and Hartford County to New Haven, Springfield, Worcester, and Providence: a responsive commercial roofing crew that's local and easy to reach.",
  },
  cta: {
    title: "Ready to Work With a Roofing Team That Puts Quality First?",
    body: "Get a free, no-pressure roofing estimate and see what a careful, service-first process looks like.",
  },
};

export const blogPage = {
  title: "Commercial & Flat Roofing Tips for Property Managers",
  description:
    "Commercial and flat roofing advice for Connecticut building owners and property managers: TPO vs EPDM, repair or replace, leaks, and asbestos.",
  hero: { src: "/images/gallery/21.jpg", alt: "Insights from Argueta Roofing" },
  h1: "Commercial Roofing Tips & Insights",
  lede: "Practical commercial and flat roofing advice for building owners and property managers in Connecticut and New England.",
};

export type Post = {
  slug: string;
  title: string;
  /** the search title, without the brand so the keyword fits */
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  date: string; // ISO
  image: string;
  /** paragraphs; a link is written [words](/path) */
  body: string[];
};

/** Newest first, as the live blog lists them. */
export const posts: Post[] = [
  {
    slug: "tpo-epdm-pvc-flat-roof-guide",
    title: "TPO vs. EPDM vs. PVC: Choosing a Flat Roof System in New England",
    metaTitle: "TPO vs EPDM vs PVC: Best Flat Roof for New England",
    metaDescription:
      "TPO vs EPDM vs PVC: how the three single-ply flat roof systems differ on seams, heat, and cost, and which fits your New England building.",
    excerpt:
      "All three single-ply membranes can last for decades. Here's how they differ, and which questions decide the right one for your building.",
    date: "2026-10-06",
    image: "/images/gallery/20.jpg",
    body: [
      "Most commercial flat roofs installed today are single-ply membranes: TPO, EPDM, or PVC. When you compare TPO vs EPDM vs PVC, you'll find each one can give a building decades of service when it's installed well. The differences come down to how the seams are made, how the surface handles heat, and what's on or near your roof.",
      "TPO is the white membrane you see on many newer commercial buildings. Its seams are welded with hot air, which makes them very strong, and the white surface reflects summer heat. For most warehouses, retail buildings, and offices, it's a cost-effective choice.",
      "EPDM is a black rubber membrane with a long track record. It's flexible in cold weather and simple to repair, but its seams are taped or glued rather than welded, so seam workmanship matters even more.",
      "PVC is also heat-welded and holds up especially well to grease, oils, and chemicals, which makes it a strong fit for restaurants and some industrial buildings. It usually costs more than TPO.",
      "Whatever the membrane, the details decide how long the roof lasts: insulation that stays dry, drains that actually drain, and properly flashed curbs and edges. Ask any contractor to explain how they'll handle those, not just which membrane they prefer. If you're planning a [commercial flat roof replacement in Connecticut](/services/roofing), we'll walk your roof and put our recommendation in writing.",
    ],
  },
  {
    slug: "repair-or-replace-flat-roof",
    title: "Repair or Replace? Five Signs Your Flat Roof Is Done",
    metaTitle: "Repair or Replace a Flat Roof? 5 Signs It's Time",
    metaDescription:
      "Repair or replace your flat roof? Five signs, from wet insulation to ponding water, that it's time to stop patching and plan a commercial tear-off.",
    excerpt:
      "Patching makes sense until it doesn't. These five signs tell you it's time to stop chasing leaks and plan a tear-off.",
    date: "2026-09-15",
    image: "/images/gallery/18.jpg",
    body: [
      "A good repair can add years to a flat roof. But at some point, every dollar spent on patches is a dollar that would have been better spent on a new roof. Here are the signs we look for when deciding whether to repair or replace a flat roof during an inspection.",
      "First, wet insulation. Once water gets under the membrane, the insulation soaks it up, loses its value, and starts to rot the deck. If a large share of the roof is wet, repairs only seal the water in.",
      "Second, leaks in more than one place, year after year. One leak is a repair. Leaks that move around the building mean the membrane or the seams are failing across the whole roof.",
      "Third, ponding water that sits for days after rain. Standing water speeds up aging and points to drainage or deck problems that a patch can't fix.",
      "Fourth, a membrane that's cracked, shrunk, or pulling away from the edges and curbs. Fifth, age: a roof near the end of its expected life will usually cost more to keep patching than to replace on your schedule instead of in an emergency. A thorough [commercial roof inspection](/services/roofing) with photos is the best way to decide.",
    ],
  },
  {
    slug: "asbestos-before-renovation-demolition",
    title: "Asbestos and Your Building: What to Know Before Renovation or Demolition",
    metaTitle: "Asbestos Testing Before Renovation or Demolition",
    metaDescription:
      "Planning work on a pre-1980s building? Where asbestos hides, why testing comes before renovation or demolition, and how safe removal works.",
    excerpt:
      "If your building went up before the 1980s, asbestos may be hiding in the roof, the floors, or the pipe insulation. Here's how to deal with it safely.",
    date: "2026-08-25",
    image: "/images/gallery/19.jpg",
    body: [
      "Asbestos was used for decades in building materials because it's strong and fire-resistant. In older buildings it can turn up in roofing felts and coatings, floor tiles and adhesives, siding, pipe and boiler insulation, and ceiling texture.",
      "Undisturbed and in good condition, many of these materials pose little risk. The danger comes when they're cut, broken, or torn out during renovation or [demolition](/services/demolition), which releases fibers into the air.",
      "That's why asbestos testing comes first. Before a renovation or demolition, suspect materials should be sampled and tested by a qualified lab. The results decide what has to be removed and how.",
      "When removal is needed, the work area is contained, the material is kept wet to limit dust, and it's packaged and disposed of following state and federal rules. Cutting corners here can expose workers and occupants and put the project on hold.",
      "If you're planning work on an older building, bring up asbestos at the estimate. Planning for [asbestos removal](/services/asbestos-removal) up front keeps the schedule and the budget honest.",
    ],
  },
  {
    slug: "rooftop-units-flat-roof-leaks",
    title: "Why Most Flat Roof Leaks Start Around Rooftop HVAC Units",
    metaTitle: "Why Flat Roofs Leak Around HVAC Units (and How to Fix It)",
    metaDescription:
      "Most commercial flat roof leaks start at HVAC curbs, pipes, and service paths. Here's why, and the flashings, supports, and walk pads that stop them.",
    excerpt:
      "HVAC curbs, pipes, and service traffic are where flat roofs wear out first. Here's how to protect those spots.",
    date: "2026-07-28",
    image: "/images/gallery/24.jpg",
    body: [
      "On most commercial roofs, the open field of the membrane is not where leaks start. Flat roof leaks start where something comes through or sits on the roof: HVAC curbs, gas lines, pipe supports, hatches, and drains.",
      "Every penetration needs its own flashing, and every flashing is a seam that has to be done right. When a roof is installed in a hurry, these details are the first to fail.",
      "Service traffic adds wear. Technicians walking to and from rooftop units, dragging tools and dropping screws, slowly wear the membrane thin along the same paths. Walkway pads along those routes and around the units protect the roof where it takes the most abuse.",
      "Supports matter too. Gas lines and conduit should sit on proper pipe supports, not directly on the membrane, so they can move with temperature changes without cutting into the roof.",
      "A yearly [commercial roof inspection](/services/roofing) that focuses on curbs, penetrations, and drains catches small problems before they turn into wet insulation and ceiling stains, and keeps leak repairs small.",
    ],
  },
];

export const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

/** Rough reading time at 220 words a minute */
export const readMinutes = (p: Post) => Math.max(1, Math.round(p.body.join(" ").replace(/\]\([^)]*\)/g, "]").split(/\s+/).length / 220));

/* ------------------------------------------------------------- services */

export const servicesPage = {
  title: "Commercial Roofing, Demolition & Asbestos Services in CT",
  description:
    "Commercial roofing services in Connecticut: flat roof replacement and repair, roof tear-offs, demolition, and asbestos removal by one crew. Free estimates.",
  hero: { src: "/images/gallery/22.jpg", alt: "Argueta Roofing services" },
  h1: "Commercial Roofing, Demolition & Asbestos Removal Services",
  lede: "Commercial roofing services across Connecticut and New England: flat roof replacement, installation, and repair, full tear-offs, demolition, and asbestos removal, handled by one crew on one schedule.",
  cta: {
    title: "Need a Roof Inspected or Replaced?",
    body: "Free written estimates across Connecticut and New England.",
    button: "Get a Free Commercial Estimate",
  },
};

export type ServiceDetail = {
  /** the live page's photo for this service */
  hero: string;
  title: string;
  description: string;
  eyebrow: string;
  /** the two lines of the ask that are this service's own */
  badges: string[];
  introTitle: string;
  intro: string[];
  essentialsTitle: string;
  essentials: string[];
  stepsTitle: string;
  steps: { title: string; body: string }[];
  ask: { title: string; body: string };
  /** where this service says it differently from serviceShared.serving */
  serving?: string;
  /** the first question in the list; the rest are shared */
  howLong: string;
  cta: { title: string; body: string };
};

export const serviceDetails: Record<string, ServiceDetail> = {
  roofing: {
    hero: "/images/gallery/11.jpg",
    title: "Commercial Flat Roof Replacement & Repair in CT | Argueta",
    description:
      "Commercial flat roof replacement and repair in CT: TPO, EPDM & PVC installs, tear-offs, and leak repairs. Free written estimate. Call (470) 624-1232.",
    eyebrow: "Commercial Flat Roof Replacement & Repair",
    badges: ["Serving All of Connecticut", "TPO · EPDM · PVC"],
    introTitle: "Commercial Flat Roof Replacement and Repair in Connecticut",
    intro: [
      "Commercial flat roofs fail at the details: open seams, tired flashings, clogged drains, and wet insulation hiding under a membrane that still looks fine from the hatch. Argueta Roofing inspects the whole roof, tells you plainly whether it needs a flat roof repair or a full replacement, and then does the work with our own crew. On a commercial flat roof replacement we tear off to the deck, fix what's underneath, install new insulation, and fasten and weld a TPO, EPDM, or PVC membrane around every drain, curb, and rooftop unit. The result is a roof that drains, seals, and holds up to New England winters.",
      "This service is built for building owners, property managers, and facility teams who need a watertight roof without juggling three contractors. We handle the inspection, the tear-off, the new roof system, and the cleanup, and we schedule the work around your tenants and operations.",
    ],
    essentialsTitle: "What's Included in Every Commercial Roof Replacement",
    essentials: [
      "TPO, EPDM, and PVC single-ply membrane systems",
      "Full tear-offs with deck inspection and repair",
      "Insulation replacement and tapered drainage",
      "Flashings, curbs, and rooftop-unit details done right",
      "Drain, scupper, and walkway pad installation",
      "Commercial roof leak repairs and inspections with photo reports",
    ],
    stepsTitle: "Our Flat Roof Replacement Process, Start to Finish",
    steps: [
      { title: "Roof Inspection", body: "We walk the roof, check seams, flashings, and drains, and look for wet insulation and soft decking." },
      { title: "Written Estimate", body: "Repair or replacement, the system we recommend, the schedule, and the price, all itemized." },
      { title: "Tear-Off & Install", body: "Old roof removed, deck repaired, insulation and membrane installed, every detail sealed." },
      { title: "Final Walkthrough", body: "We walk the finished roof with you, check every seam and drain, and leave the site clean." },
    ],
    ask: {
      title: "Need a Flat Roof Repair or Replacement?",
      body: "Tell us about your building and roof, and we'll inspect it and send a clear, itemized estimate at no cost.",
    },
    serving:
      "Based in East Hartford, we handle commercial roof replacements across Connecticut and jobs up to four hours away. Not sure if we cover your address? Mention it when you request your free estimate.",
    howLong: "How long does a commercial flat roof replacement take?",
    cta: {
      title: "Get a free estimate for commercial flat roofing",
      body: "Share the address and a few details about the roof, and we'll schedule a free inspection and written estimate.",
    },
  },
  demolition: {
    hero: "/images/gallery/13.jpg",
    title: "Commercial & Interior Demolition Contractor in CT | Argueta",
    description:
      "Commercial demolition contractor in CT: interior gut-outs, selective demolition, and roof tear-offs with debris haul-away. Free estimate: (470) 624-1232.",
    eyebrow: "Commercial & Interior Demolition",
    badges: ["Serving All of Connecticut", "Debris Haul-Away Included"],
    introTitle: "Commercial and Interior Demolition in Connecticut",
    intro: [
      "Good commercial demolition is planned, not just loud. Before we start, we look at what's staying, what's coming out, and how the debris leaves the building, so the site stays safe and the next trade can start on time. As a demolition contractor serving Connecticut, Argueta Roofing handles full roof tear-offs down to the deck, interior demolition and gut-outs, and selective demolition for renovations, with dumpsters, haul-away, and daily cleanup included. Because we're roofers too, we know how to open up a building without damaging the parts that need to stay.",
      "This service is built for building owners, property managers, and general contractors who need the building opened up safely and on schedule. We handle the planning, the tear-out, the debris removal, and the cleanup, and we hand the site over ready for the next phase.",
    ],
    essentialsTitle: "What's Included in Every Demolition Project",
    essentials: [
      "Full roof tear-offs down to the deck",
      "Interior demolition and gut-outs for renovations",
      "Selective demolition around what needs to stay",
      "Dumpsters, debris haul-away, and site cleanup",
      "Protection for rooftop units, drains, and finishes",
      "Coordinated with roofing so one crew owns the schedule",
    ],
    stepsTitle: "Our Commercial Demolition Process",
    steps: [
      { title: "Site Walk", body: "We look at the structure, confirm what's coming out and what stays, and plan access and debris removal." },
      { title: "Written Scope", body: "An itemized estimate with the demolition plan, disposal, schedule, and price." },
      { title: "Demolition", body: "Controlled tear-out with protected surroundings, daily cleanup, and debris hauled off site." },
      { title: "Clean Handoff", body: "The site is left broom-clean and ready for the next phase of work." },
    ],
    ask: {
      title: "Need Interior or Roof Demolition?",
      body: "Tell us what's coming out and what's staying, and we'll walk the site and send a clear, itemized demolition estimate at no cost.",
    },
    howLong: "How long does a commercial demolition project take?",
    cta: {
      title: "Get a free estimate for commercial demolition",
      body: "Share the address and what needs to come out, and we'll schedule a free site walk and written estimate.",
    },
  },
  "asbestos-removal": {
    hero: "/images/gallery/14.jpg",
    title: "Asbestos Removal & Abatement in Connecticut | Argueta",
    description:
      "Asbestos removal in Connecticut for roofing, flooring, siding & insulation before renovation or demolition. Testing, containment, disposal. Free estimate.",
    eyebrow: "Asbestos Removal for Renovation & Demolition",
    badges: ["Serving All of Connecticut", "Testing Before Removal"],
    introTitle: "Asbestos Removal and Abatement in Connecticut",
    intro: [
      "Many buildings put up before the 1980s still have asbestos in old roofing, flooring, siding, pipe insulation, or ceiling texture. Disturbing it during a renovation or demolition releases fibers you can't see. For asbestos removal in Connecticut, Argueta Roofing makes sure suspect materials are tested before work starts, sets up containment, removes the material carefully, and handles disposal following Connecticut and federal requirements. When the asbestos abatement is part of a roof replacement or demolition, it all runs on one schedule with the same crew.",
      "This service is built for owners and property managers planning a renovation, roof replacement, or demolition on an older building. We coordinate testing, contain the area, remove and dispose of the material, and clean up so the rest of the project can move forward.",
    ],
    essentialsTitle: "What's Included in Every Asbestos Removal Job",
    essentials: [
      "Testing of suspect materials before work begins",
      "Asbestos roofing, flooring, siding, and insulation removal",
      "Work-area containment and protection",
      "Wet removal methods to keep fibers down",
      "Packaging and disposal following state and federal rules",
      "Coordinated with demolition and roof replacement",
    ],
    stepsTitle: "Our Asbestos Removal Process",
    steps: [
      { title: "Inspection & Testing", body: "We identify suspect materials and have samples tested so the scope is based on facts." },
      { title: "Written Plan", body: "What's coming out, how the area will be contained, disposal, schedule, and price." },
      { title: "Containment & Removal", body: "The work area is sealed off and the material is removed using wet methods and careful handling." },
      { title: "Disposal & Cleanup", body: "Material is packaged and disposed of properly, and the area is cleaned before we hand it back." },
    ],
    ask: {
      title: "Need Asbestos Removed Before a Project?",
      body: "Tell us about the building and the materials you're worried about, and we'll send a clear, itemized estimate at no cost.",
    },
    howLong: "How long does asbestos removal take?",
    cta: {
      title: "Get a free estimate for asbestos removal",
      body: "Share the address and what you're planning, and we'll schedule testing and a free written estimate.",
    },
  },
};

/** The same on every service page of the live site */
export const serviceShared = {
  /** the service's own two badges go between these */
  points: ["Free, no-pressure estimates", "Clear timelines & communication"],
  serving: {
    title: "Serving Connecticut & New England",
    body: "Based in East Hartford, serving all of Connecticut and jobs up to four hours away. Not sure if we cover your address? Mention it when you request your free estimate.",
  },
  difference: {
    title: "Why a Careful Commercial Job Lasts Longer",
    lede: "Small choices in prep, materials, and details add up to a roof or a site that performs better and lasts longer.",
    items: [
      { title: "Watertight Details", body: "Seams, flashings, drains, and curbs sealed and checked, the places where commercial roofs usually fail." },
      { title: "Built for New England", body: "Proper drainage, secured edges, and quality materials that hold up to snow load and freeze-thaw cycles." },
      { title: "Detail-Driven", body: "We take the time on the edges, penetrations, and transitions that rushed jobs skip." },
      { title: "Respect for Operations", body: "Work is planned around tenants and business hours, with steady updates from first call to final walkthrough." },
    ],
  },
  standards: {
    title: "Our Commercial Job-Site Standard",
    lede: "Reliable roofs and clean job sites come from disciplined habits, not shortcuts. Here's the standard we hold ourselves to on every commercial project.",
    items: [
      { title: "Clear Communication", body: "Straightforward answers, transparent scope, no surprises." },
      { title: "Careful Preparation", body: "Access, safety lines, material staging, and debris removal are planned before any work begins." },
      { title: "Professional Materials", body: "We install commercial-grade membranes, insulation, and flashings chosen for how long they last on your building." },
      { title: "Respect for Property", body: "Rooftop units, drains, finishes, sidewalks, and neighboring property are protected throughout the project." },
      { title: "Final Quality Check", body: "Every job ends with a walkthrough so the result matches expectations." },
    ],
  },
  faqs: (howLong: string): [string, string][] => [
    [
      howLong,
      "It depends on the square footage, the number of layers coming off, and the weather. After the on-site inspection, your written estimate includes a realistic schedule before any work starts.",
    ],
    [
      "Do you provide free estimates?",
      "Yes. Every commercial project starts with a free on-site inspection and a written, itemized estimate, so you know exactly what's included before you decide.",
    ],
    [
      "What preparation is included?",
      "Prep is part of the price: safety lines and flagged edges, protection for rooftop units and drains, dumpster placement, and material staging so the job runs cleanly from start to finish.",
    ],
    [
      "Can you help us choose the right roof system or method?",
      "Yes. We explain TPO, EPDM, and PVC (or the demolition and removal method) for your building, budget, and how the roof is used, and put our recommendation in writing.",
    ],
    ["Do you clean up after the project?", "Yes. Debris haul-away, daily cleanup, and a final walkthrough are part of every job. The site is left clean and ready for the next trade or for tenants."],
    [
      "What areas do you serve?",
      "We're based in East Hartford and serve Hartford County, the rest of Connecticut, and jobs up to about four hours away in Massachusetts, Rhode Island, and eastern New York. Not sure about your address? Just ask when you request your estimate.",
    ],
  ],
};
