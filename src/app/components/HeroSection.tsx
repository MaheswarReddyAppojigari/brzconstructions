'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRightIcon } from '@heroicons/react/24/outline';

interface HeroSlide {
  id: string;
  category: string;
  tagline: string;
  image: string;
  alt: string;
}

const heroSlides: HeroSlide[] = [
  {
    id: 'residential',
    category: 'Residential Construction',
    tagline: 'Bespoke villas & turnkey homes engineered for generations',
    image: '/assets/images/brz/residential-villa.jpg',
    alt: 'Modern architectural villa at twilight with cantilevered concrete and infinity pool by BRZ Constructions',
  },
  {
    id: 'commercial',
    category: 'Commercial & Industrial',
    tagline: 'Corporate campuses, PEB hubs & high-performance workspaces',
    image: '/assets/images/brz/commercial-hub.jpg',
    alt: 'Contemporary glass-and-steel corporate complex at dusk engineered by BRZ Constructions',
  },
  {
    id: 'residential-interiors',
    category: 'Residential Interiors',
    tagline: 'Custom millwork, honed stone & luminous living spaces',
    image: '/assets/images/brz/residential-interiors.jpg',
    alt: 'Double-height luxury living and dining interior crafted by BRZ Constructions',
  },
  {
    id: 'commercial-interiors',
    category: 'Commercial Interiors',
    tagline: 'Acoustic glass suites & brand-first corporate environments',
    image: '/assets/images/brz/commercial-interiors.jpg',
    alt: 'Contemporary executive office interior with acoustic glass cabins by BRZ Constructions',
  },
];

export default function HeroSection() {
  const scanRef = useRef<HTMLDivElement>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  const transitionDuration = prefersReducedMotion ? 0 : 800;

  return (
    <section
      className="relative h-screen min-h-[640px] flex items-end overflow-hidden bg-[#1B262C]"
      aria-label="Hero"
    >
      {/* Background Slideshow */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        {heroSlides.map((slide, index) => (
          <div
            key={slide.id}
            className="absolute inset-0"
            style={{
              opacity: index === currentSlide ? 1 : 0,
              transition: prefersReducedMotion
                ? 'none'
                : `opacity ${transitionDuration}ms ease-in-out`,
              zIndex: index === currentSlide ? 1 : 0,
            }}
          >
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              priority={index === 0}
              loading={index === 0 ? 'eager' : 'lazy'}
              className="object-cover object-center"
              sizes="100vw"
              quality={index === 0 ? 90 : 80}
            />
          </div>
        ))}

        {/* Deep blue-slate architectural scrim */}
        <div className="absolute inset-0 hero-scrim" style={{ zIndex: 2 }} />
        <div
          className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#1B262C]/90 via-[#1B262C]/35 to-transparent"
          style={{ zIndex: 3 }}
        />
        <div
          className="grain-overlay absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{ zIndex: 4 }}
        />
        <div ref={scanRef} className="scan-line" style={{ zIndex: 4 }} />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 lg:pb-24">
        <div className="max-w-3xl">
          {/* Motto Badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-[#BBE1FA]/30 bg-[#1B262C]/65 backdrop-blur-md mb-7 fade-in-up stagger-1 opacity-0">
            <span className="w-2 h-2 rounded-full bg-[#BBE1FA] animate-pulse" />
            <span className="text-xs font-semibold text-[#BBE1FA] uppercase tracking-[0.18em]">
              One Partner · Every Space · Built Without Compromise
            </span>
          </div>

          {/* Headline */}
          <h1
            className="text-hero-display font-bold text-white mb-5 fade-in-up stagger-2 opacity-0"
            style={{ textShadow: '0 4px 24px rgba(0,0,0,0.35)' }}
          >
            Design. Build.
            <br />
            <span className="text-[#BBE1FA]">Transform Everything.</span>
          </h1>

          {/* Active Division Motto + Subheading */}
          <p className="text-base sm:text-lg lg:text-xl text-white/85 font-light leading-relaxed max-w-2xl mb-4 fade-in-up stagger-3 opacity-0">
            Your complete all-services construction &amp; interior partner across India — uniting
            architecture, residential &amp; commercial builds, MEP engineering, and turnkey
            interiors under one roof.
          </p>
          <p className="text-xs sm:text-sm font-medium text-[#BBE1FA]/90 tracking-wide mb-9 fade-in-up stagger-3 opacity-0">
            Now Showing: {heroSlides[currentSlide]?.category} — {heroSlides[currentSlide]?.tagline}
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4 fade-in-up stagger-4 opacity-0">
            <Link href="/contact" className="btn-primary text-base px-7 py-3.5">
              Start Your Project
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
            <Link href="/#services" className="btn-outline text-base px-7 py-3.5">
              Explore Our Divisions
            </Link>
          </div>
        </div>
      </div>

      {/* Interactive Category Indicator */}
      <div
        className="absolute bottom-20 right-6 lg:right-10 z-10 fade-in-up stagger-5 opacity-0"
        aria-live="polite"
        aria-atomic="true"
      >
        <div className="flex flex-col items-end gap-2">
          {heroSlides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setCurrentSlide(index)}
              aria-label={`Show ${slide.category}`}
              className="flex items-center gap-2.5 group focus:outline-none"
              style={{
                opacity: index === currentSlide ? 1 : 0.45,
                transition: prefersReducedMotion ? 'none' : 'opacity 300ms ease-in-out',
              }}
            >
              <span
                className="text-white text-[11px] font-semibold tracking-wider uppercase hidden sm:block group-hover:text-[#BBE1FA] transition-colors"
              >
                {index === currentSlide ? slide.category : ''}
              </span>
              <div
                className={`rounded-full transition-all ${
                  index === currentSlide ? 'bg-[#BBE1FA]' : 'bg-white/70 group-hover:bg-white'
                }`}
                style={{
                  width: index === currentSlide ? '26px' : '8px',
                  height: '3px',
                  transition: prefersReducedMotion
                    ? 'none'
                    : 'width 350ms ease-in-out, background-color 350ms ease-in-out',
                }}
              />
            </button>
          ))}
        </div>
        <div className="mt-2 text-right sm:hidden">
          <span className="text-[#BBE1FA] text-[10px] font-semibold tracking-wider uppercase">
            {heroSlides[currentSlide]?.category}
          </span>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 hidden sm:flex flex-col items-center gap-1.5 fade-in-up stagger-5 opacity-0">
        <span className="text-white/55 text-[10px] uppercase tracking-[0.25em]">Scroll</span>
        <div className="w-px h-7 bg-gradient-to-b from-[#BBE1FA]/70 to-transparent" />
      </div>
    </section>
  );
}
