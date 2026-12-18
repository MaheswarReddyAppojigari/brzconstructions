export interface Project {
  id: string;
  title: string;
  location: string;
  year: number;
  category: string;
  description: string;
  image: string;
  area: string;
  duration: string;
}

export const projects: Project[] = [
  {
    id: '1',
    title: 'BRZ Horizon Cantilever Villa',
    location: 'Sadashivanagar, Bengaluru',
    year: 2026,
    category: 'Residential',
    description:
      '4,800 sq.ft cantilevered concrete and glass residence delivered turnkey with custom interiors and smart home automation.',
    image: '/assets/images/brz/residential-villa.jpg',
    area: '4,800 sq.ft',
    duration: '13 months',
  },
  {
    id: '2',
    title: 'Aetheris Tech & Corporate Plaza',
    location: 'OMR, Chennai',
    year: 2026,
    category: 'Commercial',
    description:
      '38,000 sq.ft curtain-wall corporate headquarters engineered with high-efficiency HVAC, chilled-water MEP, and granite entry plaza.',
    image: '/assets/images/brz/commercial-hub.jpg',
    area: '38,000 sq.ft',
    duration: '16 months',
  },
  {
    id: '3',
    title: 'Sovereign Double-Height Residence',
    location: 'Jubilee Hills, Hyderabad',
    year: 2025,
    category: 'Residential Interiors',
    description:
      'Full-home architectural interior commission featuring honed marble flooring, charcoal oak millwork, and circadian linear lighting.',
    image: '/assets/images/brz/residential-interiors.jpg',
    area: '3,600 sq.ft',
    duration: '4 months',
  },
  {
    id: '4',
    title: 'Verve Executive Workplace',
    location: 'Hinjewadi, Pune',
    year: 2025,
    category: 'Commercial Interiors',
    description:
      'Turnkey 18,500 sq.ft corporate fit-out combining acoustic glass boardrooms, slatted timber ceilings, and ergonomic collaboration zones.',
    image: '/assets/images/brz/commercial-interiors.jpg',
    area: '18,500 sq.ft',
    duration: '5 months',
  },
  {
    id: '5',
    title: 'Northstar Atrium Residence',
    location: 'Whitefield, Bengaluru',
    year: 2025,
    category: 'Residential',
    description:
      'Turnkey 4BHK architectural residence built with M25 concrete, double-glazed UPVC facades, and solar-ready MEP systems.',
    image: '/assets/images/brz/residential-villa.jpg',
    area: '3,950 sq.ft',
    duration: '11 months',
  },
  {
    id: '6',
    title: 'Meridian Industrial & PEB Hub',
    location: 'Sriperumbudur, Chennai',
    year: 2025,
    category: 'Commercial',
    description:
      'High-bay pre-engineered warehouse and administrative block built with laser-screeded industrial flooring and modern MEP.',
    image: '/assets/images/brz/commercial-hub.jpg',
    area: '62,000 sq.ft',
    duration: '14 months',
  },
];
