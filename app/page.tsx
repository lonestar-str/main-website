import type { Metadata } from 'next';
import Link from 'next/link';
import { Shield, Globe, Headphones, BedDouble, Building2, Home } from 'lucide-react';
import HeroSection from '@/components/HeroSection';
import PropertyCard from '@/components/PropertyCard';
import { getFeaturedProperties } from '@/lib/properties';

export const metadata: Metadata = {
  title: 'Houston STR | Premium Short-Term Rentals Across Greater Houston',
  description:
    'Houston STR manages 14 premium short-term rental properties across Houston, Katy, Rosenberg, Sugar Land and surrounding areas. Contact us directly for the best rates.',
};

const stats = [
  { number: '14+', label: 'Properties' },
  { number: '5', label: 'Texas Cities' },
  { number: '24/7', label: 'Support' },
  { number: '50+', label: 'Happy Guests' },
];

const whyCards = [
  {
    icon: Shield,
    heading: 'Professionally Managed',
    body: 'Every property is carefully maintained and managed by our dedicated team.',
  },
  {
    icon: Globe,
    heading: 'Direct Booking',
    body: 'Our properties are professionally listed on Airbnb and VRBO. Contact us directly for personal service and the best rates.',
  },
  {
    icon: Headphones,
    heading: 'Responsive Team',
    body: 'Our team is available 24/7 to ensure your stay is perfect.',
  },
];

const corporateBenefits = [
  'Flexible lease terms',
  'Fully furnished properties',
  'Multiple properties available',
  'Single point of contact',
];

const listBenefits = ['More Bookings', 'Hassle-Free Management', 'Professional Listing'];

export default function HomePage() {
  const featured = getFeaturedProperties();

  return (
    <>
      {/* 1. HERO */}
      <HeroSection />

      {/* 2. GREATER HOUSTON COVERAGE */}
      <section className="bg-[#1a2b4a] py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="mb-4 text-center text-xs font-semibold uppercase tracking-widest text-[#c9a84c]">We Cover Greater Houston</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {['Houston', 'Katy', 'Rosenberg', 'Sugar Land', 'Fulshear', 'Tomball', 'The Woodlands', 'Pearland', 'Missouri City', 'Richmond'].map(city => (
              <span key={city} className="rounded-full border border-white/20 px-4 py-1.5 text-sm font-medium text-white/80 hover:border-[#c9a84c] hover:text-[#c9a84c] transition-colors">
                {city}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 3. WHO ARE YOU — 3 clear paths */}      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-2 text-center font-display text-3xl font-bold text-[#1a2b4a] sm:text-4xl">
            What brings you here?
          </h2>
          <p className="mb-10 text-center text-gray-500 text-sm">Pick your path and we will take care of the rest.</p>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">

            {/* Guest */}
            <Link href="/properties" className="group relative overflow-hidden rounded-2xl border-2 border-transparent bg-[#f8f7f2] p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#c9a84c] hover:shadow-lg">
              <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#1a2b4a]">
                <BedDouble className="h-7 w-7 text-[#c9a84c]" />
              </div>
              <h3 className="font-display mb-2 text-xl font-bold text-[#1a2b4a]">I am a Guest</h3>
              <p className="text-sm leading-relaxed text-gray-500">Looking for a place to stay in Houston, Katy, or surrounding areas.</p>
              <div
                className="mt-5 inline-block rounded-lg px-5 py-2 text-sm font-semibold transition-colors"
                style={{ backgroundColor: '#1a2b4a', color: '#c9a84c' }}
              >
                Browse Properties
              </div>
            </Link>

            {/* Corporate */}
            <Link href="/corporate" className="group relative overflow-hidden rounded-2xl border-2 border-transparent bg-[#1a2b4a] p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#c9a84c] hover:shadow-lg">
              <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#c9a84c]">
                <Building2 className="h-7 w-7 text-[#1a2b4a]" />
              </div>
              <h3 className="font-display mb-2 text-xl font-bold text-white">I need Corporate Housing</h3>
              <p className="text-sm leading-relaxed text-white/70">Housing for your team or employees on short or extended stays.</p>
              <div
                className="mt-5 inline-block rounded-lg px-5 py-2 text-sm font-semibold transition-colors"
                style={{ backgroundColor: '#c9a84c', color: '#1a2b4a' }}
              >
                Get Corporate Rates
              </div>
            </Link>

            {/* Property Owner */}
            <Link href="/list-your-property" className="group relative overflow-hidden rounded-2xl border-2 border-transparent bg-[#f8f7f2] p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#c9a84c] hover:shadow-lg">
              <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#1a2b4a]">
                <Home className="h-7 w-7 text-[#c9a84c]" />
              </div>
              <h3 className="font-display mb-2 text-xl font-bold text-[#1a2b4a]">I own a Property</h3>
              <p className="text-sm leading-relaxed text-gray-500">Want us to manage and list your property with our growing Texas portfolio.</p>
              <div
                className="mt-5 inline-block rounded-lg px-5 py-2 text-sm font-semibold transition-colors"
                style={{ backgroundColor: '#1a2b4a', color: '#c9a84c' }}
              >
                Partner with Us
              </div>
            </Link>

          </div>
        </div>
      </section>

      {/* 3. STATS BAR */}
      <section className="bg-[#1a2b4a] py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            {stats.map(({ number, label }) => (
              <div key={label} className="flex flex-col items-center text-center">
                <span className="text-4xl font-bold text-[#c9a84c] sm:text-5xl">{number}</span>
                <span className="mt-1 text-sm font-medium text-white">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FEATURED PROPERTIES */}
      <section className="bg-gray-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-10 text-center font-display text-3xl font-bold text-[#1a2b4a] sm:text-4xl">
            Featured Properties
          </h2>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((property) => (
              <PropertyCard key={property.id} property={property} featured />
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link
              href="/properties"
              className="inline-block rounded-md bg-[#1a2b4a] px-8 py-3 text-sm font-bold transition-colors hover:bg-[#243660]"
              style={{ color: '#c9a84c' }}
            >
              View All Properties
            </Link>
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE US */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-10 text-center font-display text-3xl font-bold text-[#1a2b4a] sm:text-4xl">
            Why Choose Us
          </h2>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            {whyCards.map(({ icon: Icon, heading, body }) => (
              <div
                key={heading}
                className="flex flex-col items-center rounded-xl bg-white p-8 text-center shadow-md"
              >
                <Icon className="mb-4 h-10 w-10 text-[#c9a84c]" aria-hidden="true" />
                <h3 className="mb-2 font-display text-xl font-semibold text-[#1a2b4a]">
                  {heading}
                </h3>
                <p className="text-sm leading-relaxed text-gray-600">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CORPORATE HOUSING CALLOUT */}
      <section className="bg-[#1a2b4a] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-4 font-display text-3xl font-bold text-white sm:text-4xl">
              Corporate Housing Solutions
            </h2>
            <p className="mb-8 text-base leading-relaxed text-white/80">
              Looking for furnished accommodations for your team? We work with corporate housing
              agencies to provide flexible, fully-furnished properties for short and extended stays.
            </p>
            <ul className="mb-10 flex flex-wrap justify-center gap-3">
              {corporateBenefits.map((benefit) => (
                <li
                  key={benefit}
                  className="rounded-full border border-[#c9a84c] px-4 py-1.5 text-sm font-medium text-[#c9a84c]"
                >
                  {benefit}
                </li>
              ))}
            </ul>
            <Link
              href="/corporate"
              className="inline-block rounded-md bg-[#c9a84c] px-8 py-3 text-sm font-semibold text-[#1a2b4a] transition-colors hover:bg-[#d4b96a]"
            >
              Get Corporate Rates
            </Link>
          </div>
        </div>
      </section>

      {/* 6. LIST YOUR PROPERTY */}
      <section className="bg-[#c9a84c]/10 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-4 font-display text-3xl font-bold text-[#1a2b4a] sm:text-4xl">
              Own a Property in Texas?
            </h2>
            <p className="mb-8 text-base leading-relaxed text-gray-700">
              Join our growing portfolio of 14+ managed properties across Greater Houston. We handle
              everything: listing, guest communication, and maintenance.
            </p>
            <div className="mb-10 flex flex-wrap justify-center gap-3">
              {listBenefits.map((pill) => (
                <span
                  key={pill}
                  className="rounded-full bg-[#1a2b4a] px-4 py-1.5 text-sm font-medium text-white"
                >
                  {pill}
                </span>
              ))}
            </div>
            <Link
              href="/list-your-property"
              className="inline-block rounded-md bg-[#1a2b4a] px-8 py-3 text-sm font-bold transition-colors hover:bg-[#243660]"
              style={{ color: '#c9a84c' }}
            >
              Partner with Us
            </Link>
          </div>
        </div>
      </section>

      {/* 7. PLATFORMS WE MANAGE ON */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-4 text-center font-display text-3xl font-bold text-[#1a2b4a] sm:text-4xl">
            We Manage On All Major Platforms
          </h2>
          <p className="mb-10 text-center text-sm text-gray-500 mx-auto max-w-xl">
            Our properties are professionally listed on the top short-term rental platforms, giving you maximum exposure whether you are a guest or a property owner.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <span className="rounded-xl px-8 py-4 text-lg font-bold text-white shadow-md" style={{ backgroundColor: '#FF5A5F' }}>Airbnb</span>
            <span className="rounded-xl px-8 py-4 text-lg font-bold text-white shadow-md" style={{ backgroundColor: '#3D6EC9' }}>VRBO</span>
            <span className="rounded-xl px-8 py-4 text-lg font-bold text-white shadow-md" style={{ backgroundColor: '#003580' }}>Booking.com</span>
          </div>
          <p className="mt-8 text-center text-sm text-gray-500">
            Own a property? We handle everything: listing, guests, maintenance, and income.{' '}
            <a href="/list-your-property" className="font-semibold text-[#1a2b4a] underline hover:text-[#c9a84c]">Partner with us</a>
          </p>
        </div>
      </section>

      {/* 8. WHY CONTACT DIRECT */}
      <section className="bg-gray-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-4 text-center font-display text-3xl font-bold text-[#1a2b4a] sm:text-4xl">
            Why Contact Houston STR Directly?
          </h2>
          <p className="mb-10 text-center text-sm text-gray-500 mx-auto max-w-xl">
            We are the team behind every listing. Reach us directly for a personal, faster, and better experience.
          </p>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            <div className="rounded-xl bg-white p-6 text-center shadow-sm">
              <div className="mb-3 text-3xl">💰</div>
              <h3 className="font-display mb-2 text-lg font-bold text-[#1a2b4a]">Best Rates</h3>
              <p className="text-sm text-gray-500">No platform fees when you inquire directly with our team.</p>
            </div>
            <div className="rounded-xl bg-[#1a2b4a] p-6 text-center shadow-sm">
              <div className="mb-3 text-3xl">⚡</div>
              <h3 className="font-display mb-2 text-lg font-bold text-white">Fast Response</h3>
              <p className="text-sm text-white/70">Call, WhatsApp, or email us and hear back within hours.</p>
            </div>
            <div className="rounded-xl bg-white p-6 text-center shadow-sm">
              <div className="mb-3 text-3xl">🤝</div>
              <h3 className="font-display mb-2 text-lg font-bold text-[#1a2b4a]">Personal Service</h3>
              <p className="text-sm text-gray-500">A real person manages your stay or property from start to finish.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
