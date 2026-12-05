// Single source of truth for business details. Keep the name, email and area
// identical to the Google Business Profile once it exists.
// No phone number on purpose: the only number is the owner's personal cell.
// If they get a business line (e.g. Google Voice), add it back here.
export const site = {
  name: 'Drop Ceilings Unlimited',
  shortName: 'DCU',
  url: 'https://dropceilingsunlimited.com',
  tagline: 'Metal framing, drop ceilings and drywall in Chicagoland',
  description:
    'Metal framing, drop ceilings, drywall and custom curved ceilings for homes, offices and businesses across Chicagoland, plus taping and painting through our subcontractors. 20+ years of experience. Free estimates.',
  // Forwards to the owner's Gmail via Cloudflare Email Routing (docs/EMAIL-SETUP.md).
  email: 'info@dropceilingsunlimited.com',
  yearsExperience: '20+',
  formspreeId: 'mnjydlrb',
  primaryArea: 'Chicagoland',
  // Cities listed on /service-areas/ and in structured data. Edit freely.
  areas: {
    core: [
      'Chicago',
      'Naperville',
      'Aurora',
      'Joliet',
      'Schaumburg',
      'Elgin',
      'Oak Brook',
      'Orland Park',
      'Bolingbrook',
      'Arlington Heights',
      'Evanston',
      'Waukegan',
    ],
    extended: [
      { name: 'Rockford, IL', region: 'IL' },
      { name: 'Springfield, IL', region: 'IL' },
      { name: 'Southern Wisconsin', region: 'WI' },
      { name: 'Northwest Indiana', region: 'IN' },
      { name: 'Eastern Iowa', region: 'IA' },
    ],
  },
} as const;

export const nav = [
  { href: '/services/', label: 'Services' },
  { href: '/gallery/', label: 'Our Work' },
  { href: '/service-areas/', label: 'Service Areas' },
  { href: '/about/', label: 'About' },
] as const;
