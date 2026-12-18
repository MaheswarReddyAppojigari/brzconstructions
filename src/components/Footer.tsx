import React from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';

const footerLinks = {
  services: [
    { label: 'Residential Construction', href: '/residential-construction' },
    { label: 'Commercial Construction', href: '/commercial' },
    { label: 'Residential Interiors', href: '/services/interiors/residential' },
    { label: 'Commercial Interiors', href: '/services/interiors/commercial' },
  ],
  company: [
    { label: 'About Us', href: '/#about' },
    { label: 'Portfolio', href: '/portfolio' },
    { label: 'Industries', href: '/industries' },
    { label: 'Careers', href: '/#careers' },
    { label: 'Contact', href: '/contact' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms & Conditions', href: '#' },
    { label: 'Sitemap', href: '/sitemap.xml' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[#1B262C] text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <AppLogo variant="mark" tone="light" size={44} />
              <span className="font-bold text-xl tracking-tight text-white">BRZ Constructions</span>
            </div>
            <p className="text-white/70 text-sm leading-relaxed mb-3">
              One Partner. Every Space. Built Without Compromise.
            </p>
            <p className="text-white/55 text-xs leading-relaxed mb-6">
              All-service construction &amp; interior execution partner delivering residential builds, commercial complexes, and turnkey interiors across India.
            </p>
            <div className="flex gap-3">
              {['facebook', 'instagram', 'linkedin', 'youtube']?.map((social) => (
                <a
                  key={social}
                  href="#"
                  aria-label={`Follow on ${social}`}
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#3282B8] hover:text-white flex items-center justify-center transition-colors"
                >
                  <span className="text-xs font-bold uppercase">{social?.[0]}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Services</h3>
            <ul className="space-y-2.5">
              {footerLinks?.services?.map((link) => (
                <li key={link?.label}>
                  <Link href={link?.href} className="text-white/65 hover:text-[#BBE1FA] text-sm transition-colors">
                    {link?.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Company</h3>
            <ul className="space-y-2.5">
              {footerLinks?.company?.map((link) => (
                <li key={link?.label}>
                  <Link href={link?.href} className="text-white/65 hover:text-[#BBE1FA] text-sm transition-colors">
                    {link?.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Contact Us</h3>
            <ul className="space-y-3 text-sm text-white/60">
              <li className="flex gap-2">
                <span className="text-[#BBE1FA] mt-0.5">📍</span>
                <span>Workhub,Doddanakundi Industrail Area,Graphite India Main Rd,WhiteField,KEB Colony,Industrail Area,Mahadevapura,Bengaluru,Karnataka 560048</span>
              </li>
              <li>
                <a href="tel:+918123069600" className="flex gap-2 hover:text-[#BBE1FA] transition-colors">
                  <span className="text-[#BBE1FA]">📞</span>
                  <span>+91 81230 69600</span>
                </a>
              </li>
              <li>
                <a href="tel:+919908087517" className="flex gap-2 hover:text-[#BBE1FA] transition-colors">
                  <span className="text-[#BBE1FA]">📞</span>
                  <span>+91 99080 87517</span>
                </a>
              </li>
              <li>
                <a href="tel:+919701918951" className="flex gap-2 hover:text-[#BBE1FA] transition-colors">
                  <span className="text-[#BBE1FA]">📞</span>
                  <span>+91 97019 18951 </span>
                </a>
              </li>
              <li>
                <a href="mailto:info@brzconstructions.in" className="flex gap-2 hover:text-[#BBE1FA] transition-colors">
                  <span className="text-[#BBE1FA]">✉️</span>
                  <span>info@brzconstructions.in</span>
                </a>
              </li>
              <li className="flex gap-2">
                <span className="text-[#BBE1FA]">🕐</span>
                <span>Mon–Sat: 9AM – 7PM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-sm text-white/45">
          <p>© 2026 BRZ Constructions. All rights reserved.</p>
          <div className="flex gap-6">
            {footerLinks?.legal?.map((link) => (
              <Link key={link?.label} href={link?.href} className="hover:text-[#BBE1FA] transition-colors">
                {link?.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}