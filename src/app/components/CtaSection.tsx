'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRightIcon, PhoneIcon } from '@heroicons/react/24/outline';

export default function CtaSection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setVisible(true);
      },
      { threshold: 0.2 }
    );
    if (ref?.current) observer?.observe(ref?.current);
    return () => observer?.disconnect();
  }, []);

  return (
    <section className="relative py-24 overflow-hidden" aria-labelledby="cta-heading" ref={ref}>
      <div className="absolute inset-0 navy-gradient" />
      <div className="grain-overlay absolute inset-0 opacity-[0.03] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(187,225,250,0.16)_0%,transparent_70%)]" />

      <div
        className={`relative z-10 max-w-4xl mx-auto container-pad text-center transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      >
        <div className="accent-line mx-auto mb-5" />
        <p className="text-[#BBE1FA] font-semibold text-xs uppercase tracking-[0.25em] mb-4">
          Design · Build · Transform
        </p>
        <h2 id="cta-heading" className="text-section-title font-bold text-white mb-5">
          One Team From Groundbreaking to Keys
        </h2>
        <p className="text-white/75 text-lg mb-10 max-w-2xl mx-auto">
          Whether it&apos;s a custom residence, corporate complex, or turnkey interior fit-out —
          request a locked BOQ and timeline consultation from BRZ Constructions.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link href="/contact" className="btn-primary text-base px-8 py-4">
            Book Free Consultation <ArrowRightIcon className="w-4 h-4" />
          </Link>
          <a href="tel:+918123069600" className="btn-outline text-base px-8 py-4">
            <PhoneIcon className="w-4 h-4" /> Speak With an Engineer
          </a>
        </div>
        <p className="text-[#BBE1FA]/70 text-xs mt-8 tracking-wide">
          One Partner · Every Space · Built Without Compromise
        </p>
      </div>
    </section>
  );
}
