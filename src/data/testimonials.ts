export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  quote: string;
  rating: number;
  avatar: string;
  project: string;
}

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Vikramaditya Rao',
    role: 'Homeowner & Tech Executive',
    location: 'Sadashivanagar, Bengaluru',
    quote:
      'What set BRZ Constructions apart was having architecture, structural engineering, and turnkey interiors under a single contract. Every milestone hit its exact date with zero cost drift.',
    rating: 5,
    avatar: 'https://img.rocket.new/generatedImages/rocket_gen_img_12676403e-1772214987231.png',
    project: '4,800 sq.ft Turnkey Smart Villa',
  },
  {
    id: '2',
    name: 'Meenakshi Sundaram',
    role: 'Managing Director, Verve Labs',
    location: 'OMR, Chennai',
    quote:
      'BRZ engineered our 38,000 sq.ft headquarters from raw civil shell to acoustic glass cabins and executive fit-outs. One project director handled every trade seamlessly.',
    rating: 5,
    avatar: 'https://img.rocket.new/generatedImages/rocket_gen_img_1034635dd-1786087846581.png',
    project: 'Corporate HQ & Commercial Interiors',
  },
  {
    id: '3',
    name: 'Arjun Deshmukh',
    role: 'Director, Meridian Logistics',
    location: 'Hinjewadi, Pune',
    quote:
      'From structural steel erection to precision industrial flooring and administrative offices, BRZ delivered our facility ahead of schedule with complete BOQ transparency.',
    rating: 5,
    avatar: 'https://img.rocket.new/generatedImages/rocket_gen_img_16a0ce76c-1784478195665.png',
    project: 'PEB Warehouse & Corporate Block',
  },
  {
    id: '4',
    name: 'Kavitha & Rohan Nair',
    role: 'Residence Owners',
    location: 'Jubilee Hills, Hyderabad',
    quote:
      'We wanted contemporary interiors and bespoke millwork for our new home. BRZ Constructions executed every room with crisp detailing and verified branded materials.',
    rating: 5,
    avatar: 'https://img.rocket.new/generatedImages/rocket_gen_img_19d341149-1786087846674.png',
    project: 'Bespoke Residential Interiors',
  },
];
