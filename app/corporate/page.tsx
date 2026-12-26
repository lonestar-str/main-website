import type { Metadata } from 'next';
import Link from 'next/link';
import { Calendar, Home, Building, Phone } from 'lucide-react';
import PropertyCard from '@/components/PropertyCard';
import InquiryForm from '@/components/InquiryForm';
import { properties } from '@/lib/properties';

export const metadata: Metadata = {
  title: 'Corporate Housing Solutions | Houston STR',
  description:
    'Flexible furnished corporate housing in Houston, Katy, Rosenberg, Sugar Land and surrounding areas. We provide single-point-of-contact property management for business travelers and corporate teams.',
};

const benefits = [
  {
    icon: Calendar,
    heading: 'Flexible Lease Terms',
    body: 'From short stays to extended corporate leases, we work around your schedule, not ours.',
  },
  {
    icon: Home,
    heading: 'Fully Furnished',
    body: 'Move-in ready properties with everything already set up. No deliveries, no setup fees.',
  },
  {
    icon: Building,
    heading: 'Multiple Properties',
    body: 'Accommodate teams of any size across Greater Houston with properties in our managed portfolio.',
  },
  {
    icon: Phone,
    heading: 'Single Point of Contact',
    body: 'One dedicated manager handles all your corporate housing needs, no matter how many units.',
  },
];

const steps = [
  { number: '01', heading: 'Tell us your requirements', body: 'Share your team size, preferred city, move-in date, and lease duration.' },
  { number: '02', heading: 'We match you with available properties', body: 'We find the best-fit units from our managed portfolio and send you options within 24 hours.' },
  { number: '03', heading: 'Move in, everything is ready', body: 'Fully furnished, cleaned, and stocked. Your team walks in and gets to work.' },
];

export default function CorporatePage() {
  const corporateProperties = properties.filter((p) => p.bedrooms >= 3);

  return (
    <>
      {/* 1. HERO */}
      <section className="bg-[#1a2b4a] py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
            Corporate Housing Solutions for Greater Houston
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/80">
            Flexible, fully furnished accommodations for business travelers and corporate teams
            across Greater Houston. We handle everything so your team can focus on the work.
          </p>
          <div className="mt-10">
            <a
              href="#inquiry"
              className="inline-block rounded-md bg-[#c9a84c] px-8 py-3.5 text-sm font-semibold text-[#1a2b4a] transition-colors hover:bg-[#d4b96a]"
            >
              Request a Quote
            </a>
          </div>
        </div>
      </section>

      {/* 2. BENEFITS */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-12 text-center font-display text-3xl font-bold text-[#1a2b4a] sm:text-4xl">
            Why Companies Choose Us
          </h2>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map(({ icon: Icon, heading, body }) => (
              <div key={heading} className="flex flex-col items-start rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
                <Icon className="mb-4 h-9 w-9 text-[#c9a84c]" aria-hidden="true" />
                <h3 className="mb-2 font-display text-lg font-semibold text-[#1a2b4a]">{heading}</h3>
                <p className="text-sm leading-relaxed text-gray-600">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SUITABLE PROPERTIES */}
      <section className="bg-gray-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-10 text-center font-display text-3xl font-bold text-[#1a2b4a] sm:text-4xl">
            Properties Ideal for Corporate Stays
          </h2>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {corporateProperties.map((property) => (
              <PropertyCard key={property.id} property={property} featured={property.featured} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. HOW IT WORKS */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-12 text-center font-display text-3xl font-bold text-[#1a2b4a] sm:text-4xl">
            How It Works
          </h2>
          <div className="flex flex-col gap-8 sm:flex-row sm:gap-6">
            {steps.map(({ number, heading, body }) => (
              <div key={number} className="flex flex-1 flex-col items-center text-center">
                <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#c9a84c] font-display text-xl font-bold text-[#1a2b4a]">
                  {number}
                </span>
                <h3 className="mb-2 font-display text-lg font-semibold text-[#1a2b4a]">{heading}</h3>
                <p className="text-sm leading-relaxed text-gray-600">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. INQUIRY FORM */}
      <section id="inquiry" className="bg-[#1a2b4a]/5 py-16">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-center font-display text-3xl font-bold text-[#1a2b4a] sm:text-4xl">
            Get Corporate Rates
          </h2>
          <div className="rounded-2xl bg-white p-8 shadow-md">
            <InquiryForm type="corporate" />
          </div>
        </div>
      </section>
    </>
  );
}
