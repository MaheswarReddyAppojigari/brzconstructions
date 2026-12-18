import React from 'react';
import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingButtons from '@/components/FloatingButtons';
import ContactHero from './components/ContactHero';
import ContactMain from './components/ContactMain';

export const metadata: Metadata = {
  title: 'Contact Us | BRZ Constructions',
  description: 'Get in touch with BRZ Constructions for a free consultation on residential, commercial, interior, sports infrastructure, or landscaping projects. Call, WhatsApp, or fill our contact form.',
  alternates: { canonical: 'https://brzconstructions.in/contact' },
  openGraph: {
    title: 'Contact BRZ Constructions — Free Construction Consultation',
    description: 'Reach our expert team for residential, commercial, and infrastructure inquiries across India.',
    url: 'https://brzconstructions.in/contact',
    images: [{ url: '/assets/images/app_logo.png', width: 1200, height: 630 }],
  },
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main>
        <ContactHero />
        <ContactMain />
      </main>
      <Footer />
      <FloatingButtons />
    </>
  );
}