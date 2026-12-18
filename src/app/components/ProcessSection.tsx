'use client';

import React, { useEffect, useRef, useState } from 'react';

const steps = [
  {
    number: '01',
    title: 'Discovery & Brief',
    desc: 'Site feasibility, soil & contour evaluation, and aligning scope across civil construction and turnkey interiors.',
  },
  {
    number: '02',
    title: 'Locked BOQ',
    desc: 'Transparent per-item Bill of Quantities, fixed milestone calendar, and zero-escalation specs.',
  },
  {
    number: '03',
    title: '3D BIM Design',
    desc: 'Architectural blueprints, structural models, MEP routing, and interior 3D renders signed off early.',
  },
  {
    number: '04',
    title: 'Direct Sourcing',
    desc: 'Batch-certified steel, cement, glass, and finish materials procured directly from OEM partners.',
  },
  {
    number: '05',
    title: 'Precision Build',
    desc: 'Dedicated site engineers executing civil, structural, MEP, and bespoke interior works with daily logs.',
  },
  {
    number: '06',
    title: '100+ QA Audits',
    desc: 'Independent concrete cube testing, waterproofing checks, and laser alignment sign-offs at every phase.',
  },
  {
    number: '07',
    title: 'Turnkey Keys',
    desc: 'Snag-free handover with as-built drawings, compliance docs, and formal warranty protection.',
  },
];

export default function ProcessSection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 }
    );
    if (ref?.current) observer?.observe(ref?.current);
    return () => observer?.disconnect();
  }, []);

  return (
    <section className="section-pad bg-secondary" aria-labelledby="process-heading" ref={ref}>
      <div className="max-w-7xl mx-auto container-pad">
        <div
          className={`text-center mb-14 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="accent-line mx-auto mb-4" />
          <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">
            The BRZ Blueprint
          </p>
          <h2 id="process-heading" className="text-section-title font-bold text-foreground">
            Seven Stages From Vision to Keys
          </h2>
        </div>

        <div className="relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-8 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-accent/35 to-transparent" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-6">
            {steps?.map((step, i) => (
              <div
                key={step?.number}
                className={`relative text-center transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="w-16 h-16 rounded-full border-2 border-[#3282B8]/40 bg-card flex items-center justify-center mx-auto mb-4 relative z-10 shadow-sm">
                  <span className="font-bold text-[#0F4C75] text-lg">{step?.number}</span>
                </div>
                <h3 className="font-bold text-foreground text-sm mb-2">{step?.title}</h3>
                <p className="text-muted-foreground text-xs leading-relaxed">{step?.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
