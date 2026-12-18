'use client';

import React, { useState, useMemo } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingButtons from '@/components/FloatingButtons';
import Link from 'next/link';
import Image from 'next/image';

type Category =
  | 'All'
  | 'Residential'
  | 'Commercial'
  | 'Residential Interiors'
  | 'Commercial Interiors';

interface Project {
  id: number;
  name: string;
  category: Exclude<Category, 'All'>;
  location: string;
  year: string;
  area: string;
  desc: string;
  image: string;
  featured?: boolean;
}

const projects: Project[] = [
  {
    id: 1,
    name: 'BRZ Horizon Cantilever Villa',
    category: 'Residential',
    location: 'Sadashivanagar, Bengaluru',
    year: '2026',
    area: '4,800 sq.ft',
    desc: 'Cantilevered concrete and glass residence delivered turnkey with infinity pool, smart automation, and custom interiors.',
    image: '/assets/images/brz/residential-villa.jpg',
    featured: true,
  },
  {
    id: 2,
    name: 'Aetheris Tech & Corporate Plaza',
    category: 'Commercial',
    location: 'OMR, Chennai',
    year: '2026',
    area: '38,000 sq.ft',
    desc: 'Grade-A curtain-wall corporate headquarters engineered with high-efficiency HVAC, chilled-water MEP, and granite entry plaza.',
    image: '/assets/images/brz/commercial-hub.jpg',
    featured: true,
  },
  {
    id: 3,
    name: 'Sovereign Double-Height Residence',
    category: 'Residential Interiors',
    location: 'Jubilee Hills, Hyderabad',
    year: '2025',
    area: '3,600 sq.ft',
    desc: 'Full-home architectural interior commission featuring honed marble flooring, charcoal oak millwork, and circadian linear lighting.',
    image: '/assets/images/brz/residential-interiors.jpg',
    featured: true,
  },
  {
    id: 4,
    name: 'Verve Executive Workplace',
    category: 'Commercial Interiors',
    location: 'Hinjewadi, Pune',
    year: '2025',
    area: '18,500 sq.ft',
    desc: 'Turnkey multi-floor office fit-out combining acoustic glass boardrooms, slatted timber ceilings, and modular workstations.',
    image: '/assets/images/brz/commercial-interiors.jpg',
    featured: true,
  },
  {
    id: 5,
    name: 'Northstar Atrium Residence',
    category: 'Residential',
    location: 'Whitefield, Bengaluru',
    year: '2025',
    area: '3,950 sq.ft',
    desc: 'Turnkey 4BHK architectural residence built with M25 concrete, double-glazed UPVC facades, and solar-ready MEP.',
    image: '/assets/images/brz/residential-villa.jpg',
  },
  {
    id: 8,
    name: 'Meridian Logistics & PEB Park',
    category: 'Commercial',
    location: 'Sriperumbudur, Chennai',
    year: '2025',
    area: '62,000 sq.ft',
    desc: 'High-bay pre-engineered warehouse and administrative block built with laser-screeded industrial flooring.',
    image: '/assets/images/brz/commercial-hub.jpg',
  },
  {
    id: 9,
    name: 'Lumina Penthouse Interiors',
    category: 'Residential Interiors',
    location: 'Indiranagar, Bengaluru',
    year: '2026',
    area: '4,100 sq.ft',
    desc: 'Minimalist penthouse interiors integrating bespoke Italian kitchen systems, concealed wardrobes, and recessed architectural lighting.',
    image: '/assets/images/brz/residential-interiors.jpg',
  },
  {
    id: 10,
    name: 'Kinetix R&D Innovation Centre',
    category: 'Commercial Interiors',
    location: 'HITEC City, Hyderabad',
    year: '2025',
    area: '22,000 sq.ft',
    desc: 'Collaborative engineering campus fit-out with acoustic pods, town-hall amphitheatre, and enterprise server room MEP.',
    image: '/assets/images/brz/commercial-interiors.jpg',
  },
];

const categories: Category[] = [
  'All',
  'Residential',
  'Commercial',
  'Residential Interiors',
  'Commercial Interiors',
];

const ITEMS_PER_PAGE = 9;

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [lightbox, setLightbox] = useState<Project | null>(null);

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchCat = activeCategory === 'All' || p.category === activeCategory;
      const matchSearch =
        search === '' ||
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.location.toLowerCase().includes(search.toLowerCase()) ||
        p.category.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [activeCategory, search]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const handleFilter = (cat: Category) => {
    setActiveCategory(cat);
    setPage(1);
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    setPage(1);
  };

  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden bg-[#1B262C]">
          <div className="absolute inset-0 bg-gradient-to-br from-[#1B262C] via-[#0F4C75] to-[#1B262C]" />
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                'radial-gradient(circle at 25% 40%, #3282B8 0%, transparent 55%), radial-gradient(circle at 75% 60%, #BBE1FA 0%, transparent 45%)',
            }}
          />
          <div className="relative z-10 text-center px-4 max-w-3xl mx-auto pt-28 pb-16">
            <div className="inline-flex items-center gap-2 bg-[#BBE1FA]/15 border border-[#BBE1FA]/30 rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 rounded-full bg-[#BBE1FA] animate-pulse" />
              <span className="text-[#BBE1FA] text-sm font-medium">BRZ Signature Portfolio</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
              Built Across Every Discipline.
              <span className="block text-[#BBE1FA]">Proof in Every Project.</span>
            </h1>
            <p className="text-white/75 text-lg">
              140+ turnkey commissions delivered across residences, corporate hubs, and bespoke
              residential &amp; commercial interiors.
            </p>
          </div>
        </section>

        {/* Portfolio Section */}
        <section className="py-16 bg-[#F4F9FD]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Search & Filters */}
            <div className="mb-10 space-y-6">
              <div className="max-w-md mx-auto">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search projects by name, location, or division..."
                    value={search}
                    onChange={handleSearch}
                    className="w-full pl-12 pr-4 py-3 bg-white border border-[#CBE2F2] rounded-xl text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#3282B8] focus:ring-1 focus:ring-[#3282B8]"
                  />
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 justify-center">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => handleFilter(cat)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                      activeCategory === cat
                        ? 'bg-[#0F4C75] text-white shadow-md'
                        : 'bg-white text-gray-600 hover:bg-[#0F4C75] hover:text-white border border-[#CBE2F2]'
                    }`}
                  >
                    {cat}
                    <span
                      className={`ml-1.5 text-xs ${activeCategory === cat ? 'text-[#BBE1FA]' : 'text-gray-400'}`}
                    >
                      (
                      {cat === 'All'
                        ? projects.length
                        : projects.filter((p) => p.category === cat).length}
                      )
                    </span>
                  </button>
                ))}
              </div>

              <p className="text-center text-gray-500 text-sm">
                Showing {paginated.length} of {filtered.length} projects
                {activeCategory !== 'All' && ` in ${activeCategory}`}
                {search && ` matching "${search}"`}
              </p>
            </div>

            {/* Projects Grid */}
            {paginated.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {paginated.map((project) => (
                  <div
                    key={project.id}
                    className="bg-white rounded-2xl overflow-hidden border border-[#CBE2F2]/60 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 group cursor-pointer"
                    onClick={() => setLightbox(project)}
                  >
                    <div className="relative h-56 overflow-hidden bg-[#1B262C]">
                      <Image
                        src={project.image}
                        alt={`${project.name} — ${project.category} by BRZ Constructions`}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1B262C]/80 via-transparent to-transparent" />
                      {project.featured && (
                        <div className="absolute top-3 left-3 bg-[#BBE1FA] text-[#1B262C] text-xs font-bold px-2.5 py-1 rounded-full">
                          Signature
                        </div>
                      )}
                      <div className="absolute top-3 right-3 bg-[#1B262C]/75 backdrop-blur-sm text-white text-xs px-2.5 py-1 rounded-full border border-white/15">
                        {project.category}
                      </div>
                    </div>

                    <div className="p-6">
                      <h3 className="font-bold text-[#1B262C] mb-2 group-hover:text-[#0F4C75] transition-colors">
                        {project.name}
                      </h3>
                      <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-2">
                        {project.desc}
                      </p>
                      <div className="flex flex-wrap gap-3 text-xs text-gray-500 mb-4">
                        <span className="flex items-center gap-1">📍 {project.location}</span>
                        <span className="flex items-center gap-1">📅 {project.year}</span>
                        <span className="flex items-center gap-1">📐 {project.area}</span>
                      </div>
                      <button className="text-[#0F4C75] text-sm font-semibold group-hover:text-[#3282B8] transition-colors flex items-center gap-1">
                        View Case Brief →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <div className="text-5xl mb-4">🔍</div>
                <h3 className="text-xl font-bold text-[#1B262C] mb-2">No projects found</h3>
                <p className="text-gray-500">Try adjusting your search or filter criteria.</p>
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-12">
                <button
                  onClick={() => setPage(Math.max(1, page - 1))}
                  disabled={page === 1}
                  className="px-4 py-2 rounded-lg border border-[#CBE2F2] text-sm font-medium text-gray-600 hover:bg-[#0F4C75] hover:text-white hover:border-[#0F4C75] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  ← Prev
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                  <button
                    key={p}
                    onClick={() => setPage(p)}
                    className={`w-10 h-10 rounded-lg text-sm font-medium transition-colors ${
                      page === p
                        ? 'bg-[#0F4C75] text-white'
                        : 'border border-[#CBE2F2] text-gray-600 hover:bg-[#0F4C75] hover:text-white hover:border-[#0F4C75]'
                    }`}
                  >
                    {p}
                  </button>
                ))}
                <button
                  onClick={() => setPage(Math.min(totalPages, page + 1))}
                  disabled={page === totalPages}
                  className="px-4 py-2 rounded-lg border border-[#CBE2F2] text-sm font-medium text-gray-600 hover:bg-[#0F4C75] hover:text-white hover:border-[#0F4C75] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  Next →
                </button>
              </div>
            )}
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-gradient-to-r from-[#1B262C] to-[#0F4C75]">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Your Commission Could Be Next
            </h2>
            <p className="text-white/75 text-lg mb-10">
              Partner with BRZ Constructions for single-point execution across residential,
              commercial, and turnkey interior projects.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="bg-[#3282B8] text-white font-semibold px-8 py-4 rounded-xl hover:bg-[#BBE1FA] hover:text-[#1B262C] transition-colors"
              >
                Start Your Project
              </Link>
              <Link
                href="/residential-construction"
                className="border border-white/30 text-white font-semibold px-8 py-4 rounded-xl hover:bg-white/10 transition-colors"
              >
                View Residential Packages
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-56 relative bg-[#1B262C]">
              <Image
                src={lightbox.image}
                alt={lightbox.name}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1B262C]/70 via-transparent to-transparent" />
              <div className="absolute top-4 right-4">
                <button
                  onClick={() => setLightbox(null)}
                  className="w-8 h-8 rounded-full bg-black/40 hover:bg-black/60 flex items-center justify-center text-white transition-colors"
                >
                  ✕
                </button>
              </div>
              {lightbox.featured && (
                <div className="absolute top-4 left-4 bg-[#BBE1FA] text-[#1B262C] text-xs font-bold px-3 py-1 rounded-full">
                  Signature Build
                </div>
              )}
            </div>
            <div className="p-8">
              <div className="inline-block bg-[#3282B8]/10 text-[#0F4C75] text-xs font-semibold px-3 py-1 rounded-full mb-3">
                {lightbox.category}
              </div>
              <h3 className="text-xl font-bold text-[#1B262C] mb-3">{lightbox.name}</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-5">{lightbox.desc}</p>
              <div className="grid grid-cols-3 gap-4 mb-6">
                {[
                  ['📍', 'Location', lightbox.location],
                  ['📅', 'Year', lightbox.year],
                  ['📐', 'Area', lightbox.area],
                ].map(([icon, label, value]) => (
                  <div key={label} className="text-center p-3 bg-[#F4F9FD] rounded-xl">
                    <div className="text-lg mb-1">{icon}</div>
                    <div className="text-xs text-gray-400">{label}</div>
                    <div className="text-sm font-semibold text-[#1B262C]">{value}</div>
                  </div>
                ))}
              </div>
              <Link
                href="/contact"
                className="w-full bg-[#0F4C75] text-white font-semibold py-3 rounded-xl hover:bg-[#3282B8] transition-colors text-center block"
                onClick={() => setLightbox(null)}
              >
                Enquire About a Similar Build
              </Link>
            </div>
          </div>
        </div>
      )}

      <Footer />
      <FloatingButtons />
    </>
  );
}
