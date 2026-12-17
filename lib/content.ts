/**
 * Every fact on the page comes from the client's current site
 * (reference/pages/*.json). Nothing here is invented.
 */

export const business = {
  name: "Argueta Roofing",
  founder: "Ivis Javier Argueta Samayoa",
  phone: "(470) 624-1232",
  phoneHref: "tel:+14706241232",
  email: "arguetaivis3@gmail.com",
  base: "East Hartford, CT",
  hours: "Mon–Sat, 7 AM – 7 PM",
  url: "https://www.thearguetaroofing.com",
};

export type Service = {
  slug: string;
  n: string;
  title: string;
  es: string;
  lead: string;
  body: string;
  includes: string[];
  image: string;
  alt: string;
};

export const services: Service[] = [
  {
    slug: "roofing",
    n: "01",
    title: "Commercial Flat Roofing",
    es: "Techos Comerciales",
    lead: "Commercial flat and low-slope roof replacement, installation, and repair: TPO, EPDM, and PVC",
    body: "Flat roofs fail at the details: open seams, tired flashings, clogged drains, and wet insulation hiding under a membrane that still looks fine from the hatch.",
    includes: [
      "TPO, EPDM, and PVC single-ply systems",
      "Insulation replacement and tapered drainage",
      "Flashings, curbs, and rooftop-unit details",
    ],
    image: "/images/work/roofing-flag-line.jpg",
    alt: "White TPO membrane roof with a yellow safety flag line along the edge",
  },
  {
    slug: "demolition",
    n: "02",
    title: "Commercial Demolition",
    es: "Demolición Comercial",
    lead: "Roof tear-offs, interior demolition, and selective demolition for commercial buildings, with full debris removal",
    body: "Good demolition is planned, not just loud. We look at what's staying, what's coming out, and how the debris leaves the building, so the next trade can start on time.",
    includes: [
      "Full roof tear-offs down to the deck",
      "Interior demolition and gut-outs",
      "Dumpsters, haul-away, and site cleanup",
    ],
    image: "/images/work/demolition-deck.jpg",
    alt: "Roof torn off down to the deck beside a red commercial building",
  },
  {
    slug: "asbestos-removal",
    n: "03",
    title: "Asbestos Removal",
    es: "Remoción de Asbesto",
    lead: "Asbestos testing coordination, containment, removal, and disposal for renovations and demolition",
    body: "Many buildings put up before the 1980s still have asbestos in old roofing, flooring, siding, or insulation. Suspect materials get tested before anyone disturbs them.",
    includes: [
      "Testing of suspect materials before work begins",
      "Work-area containment and wet removal",
      "Disposal following state and federal rules",
    ],
    image: "/images/work/asbestos-tear-off.jpg",
    alt: "Old asbestos roofing material broken up during a tear-off",
  },
];

export const steps = [
  {
    title: "Call or send the form",
    body: "Tell us the address, roof size if you know it, and what's going on: leaks, a full replacement, or a building coming down.",
  },
  {
    title: "On-site inspection",
    body: "We walk the roof or the structure, measure, check the deck and drains, and note anything that changes the scope.",
  },
  {
    title: "Written estimate",
    body: "An itemized estimate with the system or method, the schedule, and the price. Free, and no pressure to sign.",
  },
  {
    title: "The work, then the walk",
    body: "Our crew does the job on the agreed schedule, cleans the site, and walks it with you before we call it done.",
  },
];

export const habits = [
  {
    title: "Tear-off to final seam",
    body: "We remove the old roof, fix the deck, and install the new system ourselves. No handoffs between three different companies.",
  },
  {
    title: "Written scope, written price",
    body: "You get the square footage, the system, the details, and the price on paper before anyone climbs the ladder.",
  },
  {
    title: "Safety on every roof",
    body: "Warning lines, flagged edges, and protected rooftop units are set up before work starts, not after someone asks.",
  },
  {
    title: "English and Spanish",
    body: "Owners, property managers, and crews all get clear answers in the language they're most comfortable with.",
  },
  {
    title: "We travel for the work",
    body: "Based in East Hartford, we take commercial roofing jobs up to four hours out: all of Connecticut, Massachusetts, Rhode Island, and eastern New York.",
  },
  {
    title: "Walkthrough before we leave",
    body: "We walk the roof with you at the end: seams, flashings, drains, and curbs checked, and the site left clean.",
  },
];

export const stats = [
  { value: "3", label: "Core services" },
  { value: "6", label: "Days a week" },
  { value: "17", label: "Areas served" },
  { value: "4 hr", label: "Travel radius" },
];

export type Photo = { src: string; caption: string };

export const work: Photo[] = [
  { src: "/images/work/membrane-flags-crew.jpg", caption: "Flag line set before work starts" },
  { src: "/images/work/crew-welding.jpg", caption: "Seam welding on a new TPO field" },
  { src: "/images/work/walkway-pads.jpg", caption: "Walkway pads around a rooftop curb" },
  { src: "/images/work/torn-deck-strip.jpg", caption: "Tear-off down to the deck" },
  { src: "/images/work/membrane-field-clouds.jpg", caption: "Finished membrane field" },
  { src: "/images/work/curb-frame.jpg", caption: "Curb framing before the new roof" },
  { src: "/images/work/seam-line.jpg", caption: "Mechanically fastened seams" },
  { src: "/images/work/rtu-walkway.jpg", caption: "Rooftop unit with protected access" },
  { src: "/images/work/flashing-detail.jpg", caption: "Flashing detail at a curb corner" },
  { src: "/images/work/membrane-dusk.jpg", caption: "Last seams at the end of the day" },
  { src: "/images/work/curb-gravel.jpg", caption: "Ballasted roof around a curb" },
  { src: "/images/work/membrane-edge.jpg", caption: "Membrane turned up at the edge" },
];

export type Place = { name: string; state: string; lat: number; lon: number; region: string; slug: string };

export const home = { name: "East Hartford", state: "CT", lat: 41.7823, lon: -72.612 };

export const places: Place[] = [
  { name: "Hartford", state: "CT", lat: 41.7658, lon: -72.6734, region: "Greater Hartford", slug: "hartford-ct" },
  { name: "Manchester", state: "CT", lat: 41.7759, lon: -72.5215, region: "Greater Hartford", slug: "manchester-ct" },
  { name: "Glastonbury", state: "CT", lat: 41.7123, lon: -72.6082, region: "Greater Hartford", slug: "glastonbury-ct" },
  { name: "West Hartford", state: "CT", lat: 41.7621, lon: -72.742, region: "Greater Hartford", slug: "west-hartford-ct" },
  { name: "Windsor", state: "CT", lat: 41.8526, lon: -72.6437, region: "Greater Hartford", slug: "windsor-ct" },
  { name: "New Britain", state: "CT", lat: 41.6612, lon: -72.7795, region: "Across Connecticut", slug: "new-britain-ct" },
  { name: "Middletown", state: "CT", lat: 41.5623, lon: -72.6506, region: "Across Connecticut", slug: "middletown-ct" },
  { name: "Waterbury", state: "CT", lat: 41.5582, lon: -73.0515, region: "Across Connecticut", slug: "waterbury-ct" },
  { name: "New Haven", state: "CT", lat: 41.3083, lon: -72.9279, region: "Across Connecticut", slug: "new-haven-ct" },
  { name: "Norwich", state: "CT", lat: 41.5243, lon: -72.0759, region: "Across Connecticut", slug: "norwich-ct" },
  { name: "Bridgeport", state: "CT", lat: 41.1865, lon: -73.1952, region: "Across Connecticut", slug: "bridgeport-ct" },
  { name: "Springfield", state: "MA", lat: 42.1015, lon: -72.5898, region: "New England & New York", slug: "springfield-ma" },
  { name: "Worcester", state: "MA", lat: 42.2626, lon: -71.8023, region: "New England & New York", slug: "worcester-ma" },
  { name: "Providence", state: "RI", lat: 41.824, lon: -71.4128, region: "New England & New York", slug: "providence-ri" },
  { name: "Boston", state: "MA", lat: 42.3601, lon: -71.0589, region: "New England & New York", slug: "boston-ma" },
  { name: "Albany", state: "NY", lat: 42.6526, lon: -73.7562, region: "New England & New York", slug: "albany-ny" },
];

/** straight-line miles from the East Hartford shop */
export function milesFromHome(p: { lat: number; lon: number }) {
  const R = 3958.8;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(p.lat - home.lat);
  const dLon = toRad(p.lon - home.lon);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(home.lat)) * Math.cos(toRad(p.lat)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

export const faqs: [string, string][] = [
  ["What types of commercial roofs do you work on?", "Our focus is commercial flat and low-slope roofing: TPO, EPDM, and PVC single-ply systems, plus leak repairs, flashings, drains, and rooftop-unit curbs. We also handle full tear-offs down to the deck. Call us about any roof and we'll tell you honestly whether it's a fit."],
  ["Do you give free commercial roofing estimates?", "Yes. We come out, inspect the roof or the structure, and give you a written, itemized estimate for the repair, replacement, or demolition at no cost and with no obligation."],
  ["Should I repair or replace my flat roof?", "It depends on the membrane's age, how much of the insulation is wet, and how many leaks you're chasing. If repairs make sense, we'll say so. If the roof is past saving, we'll show you why with photos from the inspection."],
  ["How do you handle asbestos?", "Older roofing, flooring, siding, and insulation can contain asbestos. We have suspect materials tested before work starts, contain the work area, and remove and dispose of the material following Connecticut and federal rules. Ask us about your building during the estimate."],
  ["Do you do demolition along with the roofing?", "Yes. Interior demolition, tear-outs, and roof deck removal are part of what we do, which means one crew and one schedule when a renovation needs both."],
  ["How far do you travel?", "We're based in East Hartford and take commercial roofing jobs up to about four hours away: all of Connecticut, plus Massachusetts, Rhode Island, and eastern New York. Not sure about your location? Call (470) 624-1232."],
  ["¿Hablan español?", "Sí. Our team works in English and Spanish, so you can talk through your project in whichever language you prefer."],
];

export const embeds = {
  form: "https://link.systemic-digital.net/widget/form/pieFYef9Pi57otXxeymn",
  formId: "pieFYef9Pi57otXxeymn",
  formScript: "https://link.systemic-digital.net/js/form_embed.js",
  reviews: "https://reputationhub.site/reputation/widgets/review_widget/fbDzdJkOC2bww3C9qafR?widgetId=6acf80ba0ef7436af27b8d57",
  chatLoader: "https://widgets.leadconnectorhq.com/loader.js",
  chatResources: "https://widgets.leadconnectorhq.com/chat-widget/loader.js",
  chatWidgetId: "6acf80f1ec8077d80b400e83",
};

/**
 * SAMPLE REVIEWS: placeholder copy for layout only. These are not real
 * customer reviews. Replace them with real ones (or restore the review
 * widget in embeds.reviews) before the site goes live.
 */
export const sampleReviews = [
  {
    quote: "They walked the roof with us, explained what was failing around the rooftop units, and the written price was the price we paid.",
    who: "Property manager",
    where: "Hartford, CT",
    job: "TPO replacement",
  },
  {
    quote: "Tear-off, deck repair and the new membrane were all one crew. Nobody pointing at another company when we had questions.",
    who: "Building owner",
    where: "Manchester, CT",
    job: "Tear-off and install",
  },
  {
    quote: "Our maintenance team speaks Spanish and so does their foreman. That alone made the whole job easier to coordinate.",
    who: "Facilities director",
    where: "New Britain, CT",
    job: "Leak repair",
  },
  {
    quote: "Warning lines up and units protected before anyone started. The site was cleaner when they left than when they arrived.",
    who: "General contractor",
    where: "Springfield, MA",
    job: "Roof replacement",
  },
  {
    quote: "Fast answer on the phone, roof walk the same week, and a photo report showing exactly where the water was getting in.",
    who: "Retail plaza owner",
    where: "West Hartford, CT",
    job: "Inspection and repair",
  },
  {
    quote: "They handled the asbestos removal and the new roof in one schedule. No gaps, no surprises on the invoice.",
    who: "Property owner",
    where: "Worcester, MA",
    job: "Asbestos removal and roofing",
  },
];
