export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export const homeFaqs: FAQ[] = [
  {
    id: '1',
    question: 'Does BRZ Constructions handle both civil construction and turnkey interiors?',
    answer:
      'Yes. BRZ Constructions is built as an integrated all-services partner. Our in-house teams manage architectural design, structural & civil construction, MEP systems, and bespoke residential & commercial interiors under one unified contract.',
    category: 'services',
  },
  {
    id: '2',
    question: 'Which cities and regions do you execute projects in?',
    answer:
      'We actively deliver turnkey projects across Bengaluru, Hyderabad, Chennai, Pune, Mumbai, Kochi, and Coimbatore, with dedicated engineering teams for commercial and industrial commissions pan-India.',
    category: 'general',
  },
  {
    id: '3',
    question: 'How does BRZ ensure zero hidden costs and schedule predictability?',
    answer:
      'Before breaking ground, you receive an itemised Bill of Quantities (BOQ), locked material specifications, and a milestone-linked payment schedule. Progress is tracked weekly with photo, video, and quality audit logs.',
    category: 'pricing',
  },
  {
    id: '4',
    question: 'What structural and workmanship warranties do you provide?',
    answer:
      'Every BRZ Constructions build is backed by written warranties — from 5-year to Lifetime structural protection on residential packages, alongside dedicated waterproofing and workmanship defect-liability support.',
    category: 'warranty',
  },
  {
    id: '5',
    question: 'Can I engage BRZ for a single service like interiors or commercial fit-out?',
    answer:
      'Absolutely. While many clients choose our full end-to-end turnkey delivery, each BRZ division — Residential Construction, Commercial Construction, Residential Interiors, and Commercial Interiors — can also be engaged independently.',
    category: 'process',
  },
];

export const residentialFaqs: FAQ[] = [
  {
    id: '1',
    question: 'How is residential turnkey pricing structured?',
    answer:
      'Pricing is calculated per square foot of built-up area based on your selected specification tier. Every package details structural steel grades, cement brands, flooring, MEP fittings, and finishes upfront—with GST billed transparently as applicable.',
    category: 'pricing',
  },
  {
    id: '2',
    question: 'Can BRZ integrate custom interiors into my residential build?',
    answer:
      'Yes. Because our residential construction and interior design teams operate under one roof, your modular kitchens, wardrobes, lighting, and custom millwork are coordinated early to eliminate rework and speed up move-in.',
    category: 'inclusions',
  },
  {
    id: '3',
    question: 'What is the typical build timeline for a custom villa or home?',
    answer:
      'A 1,800–2,500 sq.ft residence typically completes in 10–13 months from foundation to handover. Larger multi-level villas or integrated construction-plus-interior commissions follow a custom critical-path schedule agreed before contract sign-off.',
    category: 'timeline',
  },
  {
    id: '4',
    question: 'Can I upgrade specific materials or brands within a package?',
    answer:
      'Yes. You can customise individual line items—such as upgrading vitrified tiles to Italian marble, adding smart automation, or selecting bespoke veneer joinery—with exact delta pricing shown before approval.',
    category: 'materials',
  },
  {
    id: '5',
    question: 'How do you verify material quality on site?',
    answer:
      'BRZ sources directly from authorised distributors of TATA, JSW, UltraTech, Kajaria, Jaquar, and Schneider. Every steel lot, concrete pour, and waterproofing stage passes documented 100+ point engineering checks.',
    category: 'quality',
  },
  {
    id: '6',
    question: 'What warranty coverage comes with a BRZ home?',
    answer:
      'Essential includes a 5-year structural warranty, Classic includes 7 years, Premium includes 10 years, and Luxury carries Lifetime structural support—alongside dedicated waterproofing and workmanship guarantees.',
    category: 'warranty',
  },
];
