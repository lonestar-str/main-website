import { notFound } from 'next/navigation';
import Image from 'next/image';
import type { Metadata } from 'next';
import { MapPin, BedDouble, Bath, Users, Home, Check } from 'lucide-react';
import { properties, getPropertyBySlug } from '@/lib/properties';
import InquiryForm from '@/components/InquiryForm';
import PhotoGallery from '@/components/PhotoGallery';

// ── Static generation ─────────────────────────────────────────────────────────

export function generateStaticParams() {
  return properties.map((p) => ({ slug: p.slug }));
}

// ── Metadata ──────────────────────────────────────────────────────────────────

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);
  if (!property) return {};

  return {
    title: `${property.name} | ${property.city}`,
    description: property.description,
    openGraph: {
      title: `${property.name} | ${property.city}, TX`,
      description: property.description,
      images: [{ url: property.images[0], alt: property.name }],
    },
  };
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default async function PropertyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);
  if (!property) notFound();

  const {
    name,
    address,
    city,
    state,
    zip,
    bedrooms,
    bathrooms,
    maxGuests,
    propertyType,
    description,
    amenities,
    images,
  } = property;

  const typeLabel =
    propertyType === 'townhome'
      ? 'Townhome'
      : propertyType === 'condo'
      ? 'Condo'
      : 'House';

  // JSON-LD structured data
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LodgingBusiness',
    name,
    address: {
      '@type': 'PostalAddress',
      streetAddress: address,
      addressLocality: city,
      addressRegion: state,
      postalCode: zip,
      addressCountry: 'US',
    },
    numberOfRooms: bedrooms,
    petsAllowed: false,
    checkinTime: '15:00',
    checkoutTime: '11:00',
  };

  return (
    <>
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">

        {/* ── Photo Gallery ──────────────────────────────────────────────── */}
        {property.photoCategories ? (
          <PhotoGallery
            name={name}
            heroImage={property.images[0]}
            categories={[
              { label: 'Exterior', icon: '🏠', photos: property.photoCategories.exterior ?? [] },
              { label: 'Kitchen', icon: '🍳', photos: property.photoCategories.kitchen ?? [] },
              { label: 'Living Area', icon: '🛋️', photos: property.photoCategories.living ?? [] },
              { label: 'Dining', icon: '🪑', photos: property.photoCategories.dining ?? [] },
              { label: 'Bedrooms', icon: '🛏️', photos: property.photoCategories.bedrooms ?? [] },
              { label: 'Bathrooms', icon: '🚿', photos: property.photoCategories.bathrooms ?? [] },
              { label: 'Interior', icon: '🏡', photos: property.photoCategories.interior ?? [] },
              { label: 'Other', icon: '📷', photos: property.photoCategories.other ?? [] },
            ].filter(c => c.photos.length > 0)}
          />
        ) : (
          <div className="mb-10 overflow-hidden rounded-2xl">
            <div className="relative h-72 w-full sm:h-96">
              <Image src={images[0]} alt={`${name} main photo`} fill className="object-cover" priority unoptimized />
            </div>
            <div className="mt-1 grid grid-cols-2 gap-1">
              {images.slice(1, 3).map((src, i) => (
                <div key={i} className="relative h-44 w-full sm:h-56">
                  <Image src={src} alt={`${name} photo ${i + 2}`} fill className="object-cover" unoptimized />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── Section 2: Property Header ─────────────────────────────────── */}
        <div className="mb-8">
          {/* City badge */}
          <span className="inline-block rounded-full bg-[#c9a84c] px-3 py-0.5 text-xs font-semibold text-[#1a2b4a]">
            {city}
          </span>

          <h1 className="font-display mt-3 text-3xl font-bold text-[#1a2b4a] sm:text-4xl">
            {name}
          </h1>

          {/* Location */}
          <p className="mt-2 flex items-center gap-1.5 text-sm text-gray-500">
            <MapPin className="h-4 w-4 shrink-0 text-[#c9a84c]" aria-hidden="true" />
            {property.locationHighlight ?? `${city}, ${state}`}
          </p>

          {/* Stats row */}
          <div className="mt-4 flex flex-wrap items-center gap-5 text-sm text-[#1a2b4a]/80">
            <span className="flex items-center gap-1.5">
              <BedDouble className="h-4 w-4 text-[#c9a84c]" aria-hidden="true" />
              {bedrooms} {bedrooms === 1 ? 'Bedroom' : 'Bedrooms'}
            </span>
            <span className="flex items-center gap-1.5">
              <Bath className="h-4 w-4 text-[#c9a84c]" aria-hidden="true" />
              {bathrooms} {bathrooms === 1 ? 'Bathroom' : 'Bathrooms'}
            </span>
            <span className="flex items-center gap-1.5">
              <Users className="h-4 w-4 text-[#c9a84c]" aria-hidden="true" />
              Up to {maxGuests} Guests
            </span>
            <span className="flex items-center gap-1.5">
              <Home className="h-4 w-4 text-[#c9a84c]" aria-hidden="true" />
              {typeLabel}
            </span>
          </div>
        </div>

        {/* ── Section 3: Description ─────────────────────────────────────── */}
        <div className="mb-10">
          <h2 className="font-display mb-3 text-xl font-semibold text-[#1a2b4a]">
            About This Property
          </h2>
          <p className="leading-relaxed text-gray-600">{description}</p>
        </div>

        {/* ── Section 4: Amenities ───────────────────────────────────────── */}
        <div className="mb-10">
          <h2 className="font-display mb-4 text-xl font-semibold text-[#1a2b4a]">Amenities</h2>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {amenities.map((amenity) => (
              <span
                key={amenity}
                className="flex items-center gap-2 rounded-lg border border-[#1a2b4a]/10 bg-[#f8f7f2] px-3 py-2 text-sm text-[#1a2b4a]"
              >
                <Check className="h-4 w-4 shrink-0 text-[#c9a84c]" aria-hidden="true" />
                {amenity}
              </span>
            ))}
          </div>
        </div>

        {/* ── Section 5: Book / Inquire ─────────────────────────────────── */}
        <div className="mb-10 rounded-2xl bg-[#1a2b4a] p-6 text-center">
          <h2 className="font-display mb-2 text-xl font-bold text-white">
            Interested in this property?
          </h2>
          <p className="mb-4 text-sm text-white/70">
            Send us an inquiry below and we will get back to you within a few hours.
          </p>
          <a
            href="#inquiry"
            className="inline-block rounded-lg px-6 py-3 text-sm font-bold transition-colors"
            style={{ backgroundColor: '#c9a84c', color: '#1a2b4a' }}
          >
            Send an Inquiry
          </a>
        </div>

        {/* ── Section 6: Inquiry Form ────────────────────────────────────── */}
        <div id="inquiry" className="rounded-2xl border border-[#1a2b4a]/10 bg-[#f8f7f2] p-6 sm:p-8">
          <h2 className="font-display mb-5 text-xl font-semibold text-[#1a2b4a]">
            Send an Inquiry
          </h2>
          <InquiryForm type="property" propertyName={name} />
        </div>

      </article>
    </>
  );
}
