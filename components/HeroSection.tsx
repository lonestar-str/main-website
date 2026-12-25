'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const CITIES = ['Houston', 'Katy', 'Rosenberg', 'Sugar Land', 'Fulshear'];

export default function HeroSection() {
  const [city, setCity] = useState('');
  const router = useRouter();

  function handleSearch() {
    const query = city ? `?city=${encodeURIComponent(city)}` : '';
    router.push(`/properties${query}`);
  }

  return (
    <section
      className="relative flex min-h-[90vh] w-full items-center justify-center overflow-hidden"
      style={{
        backgroundImage:
          'url(https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1920&h=1080&fit=crop)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Dark overlay gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, rgba(26,43,74,0.75) 0%, rgba(26,43,74,0.55) 60%, rgba(26,43,74,0.80) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-4 py-24 text-center sm:px-6 lg:px-8">
        <h1 className="font-display text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
          Premium Short-Term Rentals
          <br />
          <span className="text-[#c9a84c]">Across Greater Houston</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base text-white/80 sm:text-lg">
          Fully managed properties in Houston, Katy, Rosenberg, Sugar Land &amp; Fulshear,
          available on Airbnb and VRBO
        </p>

        {/* Filter bar */}
        <div className="mx-auto mt-10 flex max-w-md flex-col items-stretch gap-3 rounded-xl bg-white/10 p-4 backdrop-blur-sm sm:flex-row">
          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="flex-1 rounded-md border border-white/30 bg-white px-3 py-2.5 text-sm text-[#1a2b4a] outline-none focus:ring-2 focus:ring-[#c9a84c]"
          >
            <option value="">All Cities</option>
            {CITIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <button
            onClick={handleSearch}
            className="rounded-md bg-[#c9a84c] px-6 py-2.5 text-sm font-semibold text-[#1a2b4a] transition-colors hover:bg-[#d4b96a] sm:shrink-0"
          >
            Search
          </button>
        </div>

        {/* CTA buttons */}
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/properties"
            className="rounded-md bg-[#c9a84c] px-8 py-3 text-sm font-semibold text-[#1a2b4a] transition-colors hover:bg-[#d4b96a]"
          >
            Browse All Properties
          </Link>
          <Link
            href="/corporate"
            className="rounded-md border border-white px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            Corporate Inquiries
          </Link>
        </div>
      </div>
    </section>
  );
}
