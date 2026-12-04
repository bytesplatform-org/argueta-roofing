/**
 * The service-area pages, word for word from the client's current site
 * (argueta-roofing.com/locations, scraped December 2026). The photos are
 * the crew's own job-site shots; they are not tied to a particular city.
 */

import { home, milesFromHome, places } from "./content";

export type Location = {
  slug: string;
  name: string;
  title: string;
  description: string;
  lede: string;
  body: string[];
  highlights: string[];
  areas: string[];
  photo: string;
};

export const locationsPage = {
  title: "Service Areas | Argueta Roofing",
  description:
    "Argueta Roofing serves East Hartford, Hartford, New Haven, Springfield, Worcester, Providence, Boston, and jobs up to four hours from East Hartford, CT.",
  hero: { src: "/images/gallery/02.jpg", alt: "A flat roof under open sky" },
  h1: "Areas We Serve",
  lede: "Roofing, demolition, and asbestos removal across Connecticut and New England. Call (470) 624-1232 for scheduling.",
  hub: {
    title: "East Hartford, CT — Our Primary Hub",
    note: "Fastest scheduling · Greater Hartford",
  },
  groups: [
    {
      title: "Greater Hartford",
      note: "Home base: East Hartford and Hartford County",
      slugs: [
        "east-hartford-ct",
        "hartford-ct",
        "manchester-ct",
        "glastonbury-ct",
        "west-hartford-ct",
        "windsor-ct",
      ],
    },
    {
      title: "Across Connecticut",
      note: "Cities we serve throughout the state",
      slugs: [
        "new-haven-ct",
        "new-britain-ct",
        "waterbury-ct",
        "middletown-ct",
        "norwich-ct",
        "bridgeport-ct",
      ],
    },
    {
      title: "New England & New York",
      note: "Jobs up to four hours from East Hartford",
      slugs: [
        "springfield-ma",
        "worcester-ma",
        "providence-ri",
        "boston-ma",
        "albany-ny",
      ],
    },
  ],
};

export const locations: Location[] = [
  {
    slug: "east-hartford-ct",
    name: "East Hartford",
    title: "Roofing & Demolition in East Hartford, CT | Argueta Roofing",
    description:
      "Flat roofing, tear-offs, demolition, and asbestos removal from our home base in East Hartford. Free estimates from Argueta Roofing. Call (470) 624-1232.",
    lede: "Flat roofing, tear-offs, demolition, and asbestos removal from our home base in East Hartford.",
    body: [
      "East Hartford is where Argueta Roofing is based, which means the quickest inspections and the shortest drive to your building. The town's mix of industrial buildings, retail plazas, and older commercial blocks along Main Street and Silver Lane is exactly the kind of flat and low-slope roofing we work on every week.",
      "Many of these roofs have been patched for years. We inspect the whole surface, check for wet insulation and failing flashings, and tell you honestly whether another repair makes sense or whether it's time for a tear-off and a new single-ply system.",
      "When a renovation needs demolition or the removal of old asbestos-containing materials first, our crew handles that too, so the whole job runs on one schedule from one local contractor.",
    ],
    highlights: [
      "Home base with fastest scheduling",
      "Commercial and industrial flat roofs",
      "Tear-offs and demolition",
      "Free on-site estimates",
    ],
    areas: ["Burnside", "Silver Lane", "Hockanum", "Rentschler Field area"],
    photo: "/images/gallery/15.jpg",
  },
  {
    slug: "hartford-ct",
    name: "Hartford",
    title: "Roofing & Demolition in Hartford, CT | Argueta Roofing",
    description:
      "Commercial roof replacement, repairs, and demolition for Hartford's offices, mixed-use blocks, and older brick buildings. Free estimates from Argueta Roofing. Call (470) 624-1232.",
    lede: "Commercial roof replacement, repairs, and demolition for Hartford's offices, mixed-use blocks, and older brick buildings.",
    body: [
      "Hartford is just across the river from our shop, so city jobs get fast scheduling. The capital's older brick buildings, mixed-use blocks, and low-rise commercial properties often carry roofs that have been layered and patched for decades.",
      "We tear those roofs back to the deck when they need it, repair what's underneath, and install new insulation and membrane with properly flashed parapets and drains. Tight city sites get planned access and debris removal so neighbors and tenants aren't disrupted.",
      "Renovating an older Hartford building? We can test for and remove asbestos-containing materials and handle interior demolition before the new work starts.",
    ],
    highlights: [
      "Minutes from our East Hartford base",
      "Older brick and mixed-use buildings",
      "Roof drains and parapet details",
      "Free on-site estimates",
    ],
    areas: ["Downtown", "Frog Hollow", "Parkville", "North End", "South End"],
    photo: "/images/gallery/05.jpg",
  },
  {
    slug: "manchester-ct",
    name: "Manchester",
    title: "Roofing & Demolition in Manchester, CT | Argueta Roofing",
    description:
      "Flat roof replacement and repair for Manchester's retail centers, offices, and light-industrial buildings. Free estimates from Argueta Roofing. Call (470) 624-1232.",
    lede: "Flat roof replacement and repair for Manchester's retail centers, offices, and light-industrial buildings.",
    body: [
      "Manchester's retail corridors, office parks, and light-industrial buildings rely on large flat roofs crowded with rooftop units, and those units are where most leaks start. We pay special attention to curbs, flashings, and walkway pads so service traffic doesn't wear holes in your membrane.",
      "Whether you need a single leak tracked down or a full tear-off and new TPO roof, you'll get a written estimate with photos from the inspection so you can see what we saw.",
      "Being next door in East Hartford means Manchester jobs get quick response times and easy follow-up.",
    ],
    highlights: [
      "Retail and office flat roofs",
      "Rooftop-unit curbs and walk pads",
      "Leak repairs with photo reports",
      "Free on-site estimates",
    ],
    areas: ["Downtown Manchester", "Buckland Hills", "Highland Park"],
    photo: "/images/gallery/16.jpg",
  },
  {
    slug: "glastonbury-ct",
    name: "Glastonbury",
    title: "Roofing & Demolition in Glastonbury, CT | Argueta Roofing",
    description:
      "Roofing repairs, replacements, and demolition for Glastonbury's commercial buildings and professional offices. Free estimates from Argueta Roofing. Call (470) 624-1232.",
    lede: "Roofing repairs, replacements, and demolition for Glastonbury's commercial buildings and professional offices.",
    body: [
      "Glastonbury sits right next to East Hartford, and its professional offices, retail plazas, and commercial buildings along the Main Street and Route 2 corridors are a short drive from our shop.",
      "We inspect low-slope roofs for the problems that don't show from the ground: ponding water, open seams, and soft insulation. Then we give you a straight recommendation and a written price.",
      "For renovations, we also handle selective demolition and asbestos removal so the project can move forward with one contractor.",
    ],
    highlights: [
      "Professional and retail buildings",
      "Repair-or-replace roof inspections",
      "Selective and interior demolition",
      "Free on-site estimates",
    ],
    areas: ["Glastonbury Center", "South Glastonbury", "Naubuc"],
    photo: "/images/gallery/12.jpg",
  },
  {
    slug: "west-hartford-ct",
    name: "West Hartford",
    title: "Roofing & Demolition in West Hartford, CT | Argueta Roofing",
    description:
      "Commercial roofing and renovation demolition for West Hartford's storefronts, offices, and mixed-use buildings. Free estimates from Argueta Roofing. Call (470) 624-1232.",
    lede: "Commercial roofing and renovation demolition for West Hartford's storefronts, offices, and mixed-use buildings.",
    body: [
      "West Hartford's busy commercial centers mean roof work has to be planned around customers, tenants, and tight parking. We schedule material deliveries and debris removal to keep sidewalks and storefronts clear.",
      "From small storefront roofs to larger office and mixed-use buildings, we handle repairs, recovers, and full replacements with single-ply systems detailed around every penetration.",
      "Older buildings being renovated often need demolition or asbestos removal first. We can take care of that part of the job too.",
    ],
    highlights: [
      "Storefront and mixed-use roofs",
      "Careful work in busy town centers",
      "Asbestos removal for renovations",
      "Free on-site estimates",
    ],
    areas: ["West Hartford Center", "Elmwood", "Bishops Corner"],
    photo: "/images/gallery/20.jpg",
  },
  {
    slug: "windsor-ct",
    name: "Windsor",
    title: "Roofing & Demolition in Windsor, CT | Argueta Roofing",
    description:
      "Large flat roof installs, tear-offs, and repairs for Windsor's warehouses, distribution centers, and office parks. Free estimates from Argueta Roofing. Call (470) 624-1232.",
    lede: "Large flat roof installs, tear-offs, and repairs for Windsor's warehouses, distribution centers, and office parks.",
    body: [
      "Windsor's warehouses, distribution centers, and office parks near Bradley Airport have some of the largest flat roofs in the region. On roofs that size, small problems spread: one clogged drain or failed seam can soak a lot of insulation before anyone notices.",
      "We plan big tear-offs and installs in sections so the building stays dry and operations keep running, then fasten and weld the new membrane with drains, walkway pads, and rooftop units properly detailed.",
      "Need a roof survey before budgeting a replacement? We'll inspect, photograph, and give you a written estimate you can take to ownership.",
    ],
    highlights: [
      "Warehouse and distribution roofs",
      "Large-area TPO installations",
      "Drain and walkway pad upgrades",
      "Free on-site estimates",
    ],
    areas: ["Windsor Center", "Poquonock", "Wilson"],
    photo: "/images/gallery/07.jpg",
  },
  {
    slug: "new-haven-ct",
    name: "New Haven",
    title: "Roofing & Demolition in New Haven, CT | Argueta Roofing",
    description:
      "Commercial roof replacement, demolition, and asbestos removal for New Haven's older brick and mixed-use buildings. Free estimates from Argueta Roofing. Call (470) 624-1232.",
    lede: "Commercial roof replacement, demolition, and asbestos removal for New Haven's older brick and mixed-use buildings.",
    body: [
      "New Haven has a deep stock of older brick and mixed-use buildings, and many of them carry roofs built up in layers over the decades. When it's time to replace, we tear off to the deck, fix what's underneath, and install a new single-ply system with tight details at parapets and drains.",
      "Urban job sites need planning: material lifts, debris chutes, and protected sidewalks. We work all of that out before day one.",
      "Older buildings also mean a higher chance of asbestos in roofing, flooring, or insulation. We make sure suspect materials are tested and removed properly before renovation or demolition begins.",
    ],
    highlights: [
      "Older urban building roofs",
      "Tight-site logistics handled",
      "Asbestos removal for renovations",
      "Free on-site estimates",
    ],
    areas: ["Downtown", "Fair Haven", "Westville"],
    photo: "/images/gallery/02.jpg",
  },
  {
    slug: "new-britain-ct",
    name: "New Britain",
    title: "Roofing & Demolition in New Britain, CT | Argueta Roofing",
    description:
      "Flat roofing, tear-offs, and demolition for New Britain's former factory buildings and commercial properties. Free estimates from Argueta Roofing. Call (470) 624-1232.",
    lede: "Flat roofing, tear-offs, and demolition for New Britain's former factory buildings and commercial properties.",
    body: [
      "New Britain grew up as an industrial city, and many of its former factory and commercial buildings are now being reused. Those roofs are often large, old, and overdue for replacement.",
      "We tear off failed roofing, repair decks, and install new insulation and membrane sized for the building's drainage. When a building is being converted, we can handle interior demolition and asbestos removal as part of the same contract.",
      "New Britain is a short drive from East Hartford, so inspections and estimates are easy to schedule.",
    ],
    highlights: [
      "Former industrial and mill buildings",
      "Full tear-offs to the deck",
      "Interior demolition",
      "Free on-site estimates",
    ],
    areas: ["Downtown New Britain", "Belvidere"],
    photo: "/images/gallery/04.jpg",
  },
  {
    slug: "waterbury-ct",
    name: "Waterbury",
    title: "Roofing & Demolition in Waterbury, CT | Argueta Roofing",
    description:
      "Commercial roofing, demolition, and asbestos removal for Waterbury's mill-era and commercial buildings. Free estimates from Argueta Roofing. Call (470) 624-1232.",
    lede: "Commercial roofing, demolition, and asbestos removal for Waterbury's mill-era and commercial buildings.",
    body: [
      "Waterbury's brass-mill history left the city with large masonry buildings that are now warehouses, workshops, and offices. Their roofs tend to be wide, flat, and full of old penetrations that leak.",
      "We remove what's failed, repair the deck, and install a new roof with every penetration either properly flashed or removed. For older buildings, we make sure asbestos-containing roofing and insulation are identified and handled correctly.",
      "Demolition for renovation or reuse? Our crew can take care of that too.",
    ],
    highlights: [
      "Mill-era building experience",
      "Roof tear-offs and replacements",
      "Asbestos testing and removal",
      "Free on-site estimates",
    ],
    areas: ["Downtown", "East End", "Town Plot"],
    photo: "/images/gallery/21.jpg",
  },
  {
    slug: "middletown-ct",
    name: "Middletown",
    title: "Roofing & Demolition in Middletown, CT | Argueta Roofing",
    description:
      "Roof repairs, replacements, and renovation demolition for Middletown's commercial and institutional buildings. Free estimates from Argueta Roofing. Call (470) 624-1232.",
    lede: "Roof repairs, replacements, and renovation demolition for Middletown's commercial and institutional buildings.",
    body: [
      "Middletown's Main Street storefronts, offices, and institutional buildings are about half an hour south of our base, so we schedule inspections there regularly.",
      "We trace leaks to their source instead of patching the stain on the ceiling, and when a roof is past repair we give you a clear written estimate for a full replacement.",
      "Renovation projects can lean on us for demolition and asbestos removal before the new work begins.",
    ],
    highlights: [
      "Commercial and institutional roofs",
      "Leak tracing and repair",
      "Demolition for renovations",
      "Free on-site estimates",
    ],
    areas: ["Downtown Middletown", "Westfield"],
    photo: "/images/gallery/24.jpg",
  },
  {
    slug: "norwich-ct",
    name: "Norwich",
    title: "Roofing & Demolition in Norwich, CT | Argueta Roofing",
    description:
      "Flat roof replacement, tear-offs, and demolition for Norwich and eastern Connecticut commercial buildings. Free estimates from Argueta Roofing. Call (470) 624-1232.",
    lede: "Flat roof replacement, tear-offs, and demolition for Norwich and eastern Connecticut commercial buildings.",
    body: [
      "Norwich and the surrounding towns of eastern Connecticut have a large share of older commercial and former mill buildings, many with roofs that have outlived several rounds of patching.",
      "We inspect, give you a written recommendation, and then handle the tear-off and new roof with our own crew, including the details at drains, edges, and rooftop equipment.",
      "If the building needs demolition or asbestos removal before a renovation, we can include it in the same estimate.",
    ],
    highlights: [
      "Eastern Connecticut coverage",
      "Older commercial and mill buildings",
      "Full tear-offs and new roofs",
      "Free on-site estimates",
    ],
    areas: ["Downtown Norwich", "Taftville"],
    photo: "/images/gallery/27.jpg",
  },
  {
    slug: "bridgeport-ct",
    name: "Bridgeport",
    title: "Roofing & Demolition in Bridgeport, CT | Argueta Roofing",
    description:
      "Commercial roofing, demolition, and asbestos removal for Bridgeport's industrial and mixed-use buildings. Free estimates from Argueta Roofing. Call (470) 624-1232.",
    lede: "Commercial roofing, demolition, and asbestos removal for Bridgeport's industrial and mixed-use buildings.",
    body: [
      "Bridgeport's industrial buildings and mixed-use blocks deal with coastal wind and weather, which puts extra stress on roof edges, seams, and flashings.",
      "We pay close attention to perimeter securement and edge details on every install, and we replace failed roofs down to the deck when patching no longer makes sense.",
      "Older Bridgeport buildings being renovated often need demolition and asbestos removal first. We handle both.",
    ],
    highlights: [
      "Industrial and mixed-use roofs",
      "Coastal weather considerations",
      "Asbestos removal for renovations",
      "Free on-site estimates",
    ],
    areas: ["Downtown", "Black Rock", "North End"],
    photo: "/images/gallery/25.jpg",
  },
  {
    slug: "springfield-ma",
    name: "Springfield",
    title: "Roofing & Demolition in Springfield, MA | Argueta Roofing",
    description:
      "Commercial flat roofing, tear-offs, and demolition for Springfield, Massachusetts and the Pioneer Valley. Free estimates from Argueta Roofing. Call (470) 624-1232.",
    lede: "Commercial flat roofing, tear-offs, and demolition for Springfield, Massachusetts and the Pioneer Valley.",
    body: [
      "Springfield is less than an hour up I-91 from our shop, so western Massachusetts jobs are a regular part of our schedule.",
      "The city's warehouses, commercial buildings, and older brick blocks often have large flat roofs that need either focused repairs or a full replacement. We inspect, recommend, and do the work with our own crew.",
      "Demolition and asbestos removal for renovation projects can be part of the same contract.",
    ],
    highlights: [
      "Under an hour from East Hartford",
      "Warehouse and commercial roofs",
      "Tear-offs and demolition",
      "Free on-site estimates",
    ],
    areas: ["Metro Center", "Indian Orchard", "Sixteen Acres"],
    photo: "/images/gallery/03.jpg",
  },
  {
    slug: "worcester-ma",
    name: "Worcester",
    title: "Roofing & Demolition in Worcester, MA | Argueta Roofing",
    description:
      "Roof replacement, demolition, and asbestos removal for Worcester's mill buildings and commercial properties. Free estimates from Argueta Roofing. Call (470) 624-1232.",
    lede: "Roof replacement, demolition, and asbestos removal for Worcester's mill buildings and commercial properties.",
    body: [
      "Worcester has a long industrial history and plenty of large masonry buildings that are being put back to work as offices, apartments, and workshops. Those conversions usually start with the roof.",
      "We tear off failed roofing, repair decks, and install new insulated single-ply systems. When older materials may contain asbestos, we make sure they're tested and removed correctly before demolition or renovation starts.",
      "Worcester is an easy drive from East Hartford, and we schedule inspections there regularly.",
    ],
    highlights: [
      "Mill and industrial buildings",
      "Full tear-offs and new roofs",
      "Asbestos testing and removal",
      "Free on-site estimates",
    ],
    areas: ["Downtown", "Shrewsbury Street", "Greendale"],
    photo: "/images/gallery/01.jpg",
  },
  {
    slug: "providence-ri",
    name: "Providence",
    title: "Roofing & Demolition in Providence, RI | Argueta Roofing",
    description:
      "Commercial roofing and renovation demolition for Providence, Rhode Island and surrounding communities. Free estimates from Argueta Roofing. Call (470) 624-1232.",
    lede: "Commercial roofing and renovation demolition for Providence, Rhode Island and surrounding communities.",
    body: [
      "Providence is about an hour and a half from East Hartford, and its former mills and older commercial buildings keep us busy with tear-offs and replacements.",
      "Urban sites get planned material handling and debris removal so the work stays safe for tenants and neighbors. On the roof, we detail every drain, parapet, and penetration so the new system stays watertight.",
      "If your renovation needs demolition or asbestos removal first, we can handle that part too.",
    ],
    highlights: [
      "Older urban and mill buildings",
      "Roof replacements and repairs",
      "Demolition for renovations",
      "Free on-site estimates",
    ],
    areas: ["Downcity", "Olneyville", "Fox Point"],
    photo: "/images/gallery/23.jpg",
  },
  {
    slug: "boston-ma",
    name: "Boston",
    title: "Roofing & Demolition in Boston, MA | Argueta Roofing",
    description:
      "Flat roof replacement, tear-offs, and demolition for commercial buildings in the Boston area. Free estimates from Argueta Roofing. Call (470) 624-1232.",
    lede: "Flat roof replacement, tear-offs, and demolition for commercial buildings in the Boston area.",
    body: [
      "Boston is within our four-hour travel range, and we take on commercial roofing, tear-off, and demolition projects in the city and surrounding communities.",
      "Larger projects get a written plan for staging, material lifts, and debris removal before work starts, so the job runs smoothly on tight urban sites.",
      "Call to talk through your project and schedule an on-site inspection.",
    ],
    highlights: [
      "Commercial flat roof replacements",
      "Planned urban logistics",
      "Tear-offs and demolition",
      "Free on-site estimates",
    ],
    areas: ["South Boston", "Dorchester", "Charlestown"],
    photo: "/images/gallery/08.jpg",
  },
  {
    slug: "albany-ny",
    name: "Albany",
    title: "Roofing & Demolition in Albany, NY | Argueta Roofing",
    description:
      "Commercial roofing, tear-offs, and demolition for Albany and New York's Capital Region. Free estimates from Argueta Roofing. Call (470) 624-1232.",
    lede: "Commercial roofing, tear-offs, and demolition for Albany and New York's Capital Region.",
    body: [
      "Albany and the Capital Region are about two hours from East Hartford, within the range we travel for commercial roofing and demolition work.",
      "Upstate winters are hard on flat roofs, so we focus on proper drainage, well-secured edges, and tight seams that hold up to snow load and freeze-thaw cycles.",
      "Get in touch to schedule an inspection and a written estimate.",
    ],
    highlights: [
      "Capital Region coverage",
      "Large flat roof installs",
      "Tear-offs and demolition",
      "Free on-site estimates",
    ],
    areas: ["Downtown Albany", "Pine Hills"],
    photo: "/images/gallery/28.jpg",
  },
];

export const locationBySlug = (slug: string) => locations.find((l) => l.slug === slug);

/** "hartford-ct" → "CT" */
export const stateOf = (slug: string) => slug.slice(-2).toUpperCase();

/** Straight-line miles from the East Hartford shop, rounded; 0 for East Hartford itself */
export function milesTo(slug: string) {
  const p = places.find((x) => x.slug === slug);
  return p ? Math.round(milesFromHome(p)) : Math.round(milesFromHome(home));
}
