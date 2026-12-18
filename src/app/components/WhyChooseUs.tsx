'use client';

import React, { useEffect, useRef, useState } from 'react';
import Icon from '@/components/ui/AppIcon';

const reasons = [
  {
    icon: 'SquaresPlusIcon',
    title: 'All Disciplines, One Command',
    desc: 'Civil, structural, MEP, and turnkey residential & commercial interiors coordinated by one integrated BRZ team—eliminating contractor friction.',
  },
  {
    icon: 'PencilSquareIcon',
    title: 'Design-Led BIM Engineering',
    desc: 'In-house architects and structural engineers build clash-free 3D digital models before a single brick is laid on site.',
  },
  {
    icon: 'DocumentCheckIcon',
    title: 'Locked BOQ Transparency',
    desc: 'Itemised Bill of Quantities with fixed specification rates and milestone-linked billing. Zero surprise escalations.',
  },
  {
    icon: 'CubeTransparentIcon',
    title: 'Verified Material Provenance',
    desc: 'Batch-certified steel, cement, glazing, and finish hardware sourced directly from TATA, JSW, UltraTech, Kajaria, and Schneider.',
  },
  {
    icon: 'SignalIcon',
    title: 'Live Progress Telemetry',
    desc: 'Dedicated project directors share weekly drone & site photo logs, lab test certificates, and milestone completion trackers.',
  },
  {
    icon: 'ShieldCheckIcon',
    title: 'Backed Written Warranties',
    desc: 'Every build carries formal structural, waterproofing, and surface warranties backed by rapid post-handover engineering support.',
  },
];

export default function WhyChooseUs() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      className="section-pad bg-background"
      aria-labelledby="why-heading"
      ref={ref}
    >
      <div className="max-w-7xl mx-auto container-pad">
        {/* Header */}
        <div
          className={`text-center mb-14 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="accent-line mx-auto mb-4" />
          <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">
            The BRZ Standard
          </p>
          <h2 id="why-heading" className="text-section-title font-bold text-foreground">
            Every Service. One Seamless Standard.
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Built to replace fragmented sub-contracting with unified engineering accountability —
            from soil testing and structural framing to final millwork and turnkey handover.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((item, i) => (
            <div
              key={item.title}
              className={`bg-card rounded-2xl p-7 border border-border/70 card-shadow hover-lift card-shadow-hover transition-all duration-700 ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="w-12 h-12 rounded-xl bg-[#0F4C75]/10 border border-[#3282B8]/20 flex items-center justify-center mb-5">
                <Icon name={item.icon as any} size={24} className="text-[#0F4C75]" />
              </div>
              <h3 className="font-bold text-foreground text-lg mb-2">{item.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
