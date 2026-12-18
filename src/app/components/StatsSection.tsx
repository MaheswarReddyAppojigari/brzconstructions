'use client';

import React, { useEffect, useRef, useState } from 'react';

interface Stat {
  value: number;
  suffix: string;
  label: string;
  sublabel: string;
}

const stats: Stat[] = [
  { value: 4, suffix: '', label: 'Core Service Divisions', sublabel: 'Construction & turnkey interiors' },
  { value: 140, suffix: '+', label: 'Turnkey Commissions', sublabel: 'Residential, corporate & industrial' },
  { value: 1.4, suffix: 'M+', label: 'Sq.Ft Engineered', sublabel: 'Precision-built across India' },
  { value: 100, suffix: '%', label: 'Single-Point Ownership', sublabel: 'Zero third-party blame' },
];

function CountUp({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);
  const isDecimal = !Number.isInteger(target);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1800;
          const steps = 45;
          const increment = target / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(isDecimal ? Number(current.toFixed(1)) : Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.4 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, isDecimal]);

  return (
    <span ref={ref}>
      {isDecimal ? count.toFixed(1) : count}
      {suffix}
    </span>
  );
}

export default function StatsSection() {
  return (
    <section
      className="bg-[#1B262C] border-y border-[#3282B8]/25 py-12"
      aria-label="BRZ Constructions Impact"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-white/10">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center lg:px-8">
              <div className="text-3xl lg:text-4xl font-extrabold text-[#BBE1FA] tracking-tight mb-1">
                <CountUp target={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-white text-sm font-semibold">{stat.label}</p>
              <p className="text-white/50 text-xs mt-0.5">{stat.sublabel}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
