export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  href: string;
  image: string;
  features: string[];
}

export const services: Service[] = [
  {
    id: 'residential',
    title: 'Residential Construction',
    description:
      'Architect-led custom villas, urban residences, and multi-storey homes engineered for generational durability.',
    icon: 'HomeModernIcon',
    href: '/residential-construction',
    image: '/assets/images/brz/residential-villa.jpg',
    features: ['Custom Luxury Villas', 'Turnkey Home Builds', 'Structural & MEP Engineering'],
  },
  {
    id: 'commercial',
    title: 'Commercial & Industrial',
    description:
      'High-efficiency corporate campuses, PEB warehouses, retail hubs, and institutional complexes built on schedule.',
    icon: 'BuildingOffice2Icon',
    href: '/commercial',
    image: '/assets/images/brz/commercial-hub.jpg',
    features: ['Corporate Campuses', 'PEB & Warehousing', 'Industrial & Retail Civil'],
  },
  {
    id: 'residential-interiors',
    title: 'Residential Interiors',
    description:
      'Bespoke modular kitchens, custom joinery, lighting design, and move-in-ready living environments.',
    icon: 'SwatchIcon',
    href: '/services/interiors/residential',
    image: '/assets/images/brz/residential-interiors.jpg',
    features: ['Architectural Millwork', 'Turnkey Home Fit-Outs', 'Smart Lighting & Finishes'],
  },
  {
    id: 'commercial-interiors',
    title: 'Commercial Interiors',
    description:
      'Acoustic workspaces, executive suites, hospitality lounges, and brand-aligned retail fit-outs under one roof.',
    icon: 'Squares2X2Icon',
    href: '/services/interiors/commercial',
    image: '/assets/images/brz/commercial-interiors.jpg',
    features: ['Workplace Strategy', 'Acoustic Partitions & MEP', 'Multi-Floor Fit-Outs'],
  },
];
