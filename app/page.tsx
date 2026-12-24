import type { Metadata } from 'next';
import Link from 'next/link';
import { Shield, Globe, Headphones } from 'lucide-react';
import HeroSection from '@/components/HeroSection';
import PropertyCard from '@/components/PropertyCard';
import { getFeaturedProperties } from '@/lib/properties';

export const metadata: Metadata = {
  title: 'Premium Short-Term Rentals Across Greater Houston',
  description:
    'Abbas & Partners manages 13+ premium short-term rental properties across Houston, Katy, Rosenberg, Sugar Land, and Fulshear. Book directly or find us on Airbnb, VRBO, and Booking.com.',
};

const stats = [
  { number: '13+', label: 'Properties' },
  { number: '5', label: 'Texas Cities' },
  { number: '3', label: 'Booking Platforms' },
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
    heading: 'Multiple Platforms',
    body: 'Find our properties on Airbnb, VRBO, and Booking.com for flexible booking.',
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

      {/* 2. STATS BAR */}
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

      {/* 3. FEATURED PROPERTIES */}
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
              className="inline-block rounded-md bg-[#1a2b4a] px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#243660]"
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
              Join our growing portfolio of 13+ managed properties across Greater Houston. We handle
              everything — from listing to guest communication to maintenance.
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
              className="inline-block rounded-md bg-[#1a2b4a] px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#243660]"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* 7. PLATFORMS SECTION */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-10 text-center font-display text-3xl font-bold text-[#1a2b4a] sm:text-4xl">
            Find Us On
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <span
              className="rounded-xl px-8 py-4 text-lg font-bold text-white shadow-md"
              style={{ backgroundColor: '#FF5A5F' }}
            >
              Airbnb
            </span>
            <span
              className="rounded-xl px-8 py-4 text-lg font-bold text-white shadow-md"
              style={{ backgroundColor: '#3D6EC9' }}
            >
              VRBO
            </span>
            <span
              className="rounded-xl px-8 py-4 text-lg font-bold text-white shadow-md"
              style={{ backgroundColor: '#003580' }}
            >
              Booking.com
            </span>
          </div>
          <p className="mt-8 text-center text-sm text-gray-500">
            Our properties are listed across all major platforms for maximum availability and
            flexibility.
          </p>
        </div>
      </section>
    </>
  );
}
