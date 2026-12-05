export interface Service {
  slug: string;
  name: string;
  /** <title> for the service page. Lead with the search phrase. */
  seoTitle: string;
  summary: string;
  body: string[];
  benefits: string[];
  /** Gallery category to preview on the page. */
  galleryCategory?: 'finished' | 'in-progress' | 'framing';
  faqs: { q: string; a: string }[];
}

export const services: Service[] = [
  {
    slug: 'commercial-drop-ceilings',
    name: 'Commercial & Retail Ceilings',
    seoTitle: 'Commercial Drop Ceiling Installation in Chicagoland',
    summary:
      'Ceilings for salons, restaurants, storefronts and showrooms, from standard grid to custom curves with built-in lighting.',
    body: [
      'Customers notice the ceiling when they walk in. A stained or dated one makes the whole place look run down.',
      'We install standard suspended grid ceilings as well as custom drywall features: curved soffits, tiered rings, coves for LED lighting, and centerpieces for chandeliers. We work with general contractors and business owners on build-outs of every size.',
    ],
    benefits: [
      'Custom curves, rings and tiers built on-site',
      'Coves and pockets for LED and recessed lighting',
      'Coordinated with your GC, electrician and HVAC',
      'Clean finish ready for paint',
    ],
    galleryCategory: 'finished',
    faqs: [
      {
        q: 'Do you work with general contractors?',
        a: 'Yes. We regularly work as the ceiling sub on commercial build-outs and coordinate with the other trades on site.',
      },
      {
        q: 'Can you build a custom design from a drawing or photo?',
        a: 'Yes. Send us plans, a sketch, or an inspiration photo and we will tell you what it takes to build it.',
      },
    ],
  },
  {
    slug: 'office-drop-ceilings',
    name: 'Office Drop Ceilings',
    seoTitle: 'Office Drop Ceiling Installation & Replacement',
    summary:
      'Bright, clean office ceilings with easy access to wiring, data and HVAC above. New installs and tile or grid replacement.',
    body: [
      'Most offices use a suspended ceiling because it hides ductwork and cabling, and you can still lift a tile to get at them for repairs or changes.',
      'We install new grid and tile, replace stained or sagging tiles, and swap out old grids.',
    ],
    benefits: [
      'Easy access to wiring, data and HVAC',
      'Acoustic tiles to reduce office noise',
      'Fits recessed lights, vents and sprinklers',
      'Replacement of stained or damaged tiles',
    ],
    galleryCategory: 'in-progress',
    faqs: [
      {
        q: 'Can you replace just the damaged tiles?',
        a: 'Often, yes. We can match common tile sizes and styles, or recommend a full refresh if the grid itself is damaged or out of date.',
      },
    ],
  },
  {
    slug: 'basement-drop-ceilings',
    name: 'Basement Drop Ceilings',
    seoTitle: 'Basement Drop Ceiling Installation in Chicagoland',
    summary:
      'Finishing a basement? A drop ceiling hides pipes and wires but keeps them reachable, so you never have to cut into drywall.',
    body: [
      'Basements are full of plumbing, ductwork and wiring that you will need to reach again someday. A drop ceiling gives you a finished look while keeping every shutoff valve and junction box one tile away.',
      'If you are adding a home theater, you can run new cable above the ceiling whenever you need to.',
    ],
    benefits: [
      'Hides pipes, ducts and wiring',
      'Easy access for future repairs',
      'Simple to run cables for TVs and speakers',
      'Moisture-resistant tile options',
    ],
    galleryCategory: 'in-progress',
    faqs: [
      {
        q: 'Is a drop ceiling or drywall better for a basement?',
        a: 'If you have shutoff valves, cleanouts or junction boxes overhead, a drop ceiling is usually the better choice because you keep access without cutting holes later.',
      },
      {
        q: 'Will a drop ceiling lower my ceiling height a lot?',
        a: 'Typically only a few inches below the lowest pipe or duct. We will measure and tell you exactly what to expect before we start.',
      },
    ],
  },
  {
    slug: 'custom-ceiling-design',
    name: 'Custom Curved & Tiered Ceilings',
    seoTitle: 'Custom Curved & Tiered Ceiling Design | Chicagoland',
    summary:
      'Spirals, rings, waves and multi-level soffits, framed and finished on site.',
    body: [
      'We frame and finish curved soffits, concentric rings, spirals and multi-level tray ceilings, often with coves for LED strip lighting and a centerpiece for a chandelier.',
      'The curves are only as smooth as the framing under them, so we take our time on the steel. The gallery has photos of jobs at every stage, from bare framing to the finished room.',
    ],
    benefits: [
      'Curved metal-stud framing built on-site',
      'LED cove and accent lighting details',
      'Chandelier and feature centerpieces',
      'From one feature to an entire space',
    ],
    galleryCategory: 'framing',
    faqs: [
      {
        q: 'How long does a custom ceiling take?',
        a: 'It depends on size and complexity. After seeing your space and design we will give you a timeline with your estimate.',
      },
    ],
  },
  {
    slug: 'metal-stud-framing',
    name: 'Metal Stud Framing',
    seoTitle: 'Metal Stud Framing Contractor in Chicagoland',
    summary: 'Steel stud walls, soffits, bulkheads and the curved framing behind custom ceilings.',
    body: [
      'We frame with light-gauge steel studs and track: interior walls, partitions, ceilings, soffits and bulkheads for homes and businesses.',
      'We also build the curved framing for rings, spirals and waves. Most of the framing photos in our gallery are this kind of work, before the drywall goes on.',
    ],
    benefits: [
      'Interior walls and partitions',
      'Ceiling framing, soffits and bulkheads',
      'Curved and radius framing',
      'Framing ready for drywall',
    ],
    galleryCategory: 'framing',
    faqs: [
      {
        q: 'Can you hang the drywall too?',
        a: 'Yes. We frame and hang drywall, and we bring in subcontractors for taping and painting, so you can give us the whole job.',
      },
    ],
  },
  {
    slug: 'drywall-installation',
    name: 'Drywall Installation',
    seoTitle: 'Drywall Installation in Chicagoland',
    summary: 'Drywall on walls, ceilings and curved features for basements, offices and storefronts.',
    body: [
      'We hang drywall on walls and ceilings, including the bent board on curved soffits, rings and multi-level ceilings.',
      'For taping, mudding and painting we bring in subcontractors we work with, so you do not have to find and schedule another trade.',
    ],
    benefits: [
      'Walls and ceilings',
      'Curved and multi-level features',
      'Basements, offices and storefronts',
      'Taping and painting arranged for you',
    ],
    galleryCategory: 'in-progress',
    faqs: [
      {
        q: 'Do you do the taping and painting too?',
        a: 'We arrange it through subcontractors we work with, and we coordinate the schedule with them.',
      },
    ],
  },
  {
    slug: 'taping-painting-finishing',
    name: 'Taping, Painting & Finishing',
    seoTitle: 'Drywall Taping & Painting | Chicagoland',
    summary: 'Taping, mudding, painting and other finish work, done by subcontractors we work with.',
    body: [
      'Most framing and drywall jobs need a few more trades before the room is done. Instead of hiring and scheduling each one yourself, you can have us bring in subcontractors for taping, painting and just about anything else the job needs.',
      'You deal with one contact from the first stud to the last coat of paint.',
    ],
    benefits: [
      'Drywall taping and mudding',
      'Painting',
      'Other trades as the job needs',
      'One point of contact',
    ],
    galleryCategory: 'finished',
    faqs: [
      {
        q: 'What other work can you arrange?',
        a: 'Just about anything the job needs. Tell us what the project includes and we will let you know what we can cover.',
      },
    ],
  },
  {
    slug: 'ceiling-repair',
    name: 'Ceiling Repair & Tile Replacement',
    seoTitle: 'Drop Ceiling Repair & Ceiling Tile Replacement',
    summary:
      'Water-stained tiles, sagging grid, or a ceiling torn up by another trade? We fix it.',
    body: [
      'We replace stained and broken tiles, re-level and repair sagging grid, and put ceilings back together after plumbing, electrical or HVAC work.',
    ],
    benefits: [
      'Stained and broken tile replacement',
      'Grid leveling and repair',
      'Patching after trade work',
      'Repairs after leaks',
    ],
    faqs: [
      {
        q: 'Should I fix the leak first?',
        a: 'Yes. Make sure the source of a water stain is repaired first, otherwise new tiles will stain again.',
      },
    ],
  },
];
