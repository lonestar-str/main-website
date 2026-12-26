import Image from 'next/image';
import Link from 'next/link';
import { BedDouble, Bath, Users } from 'lucide-react';
import type { Property } from '@/lib/properties';

interface PropertyCardProps {
  property: Property;
  featured?: boolean;
}

export default function PropertyCard({ property, featured }: PropertyCardProps) {
  const {
    name,
    address,
    city,
    bedrooms,
    bathrooms,
    maxGuests,
    propertyType,
    images,
    slug,
  } = property;

  const imageUrl = images[0] ?? 'https://source.unsplash.com/800x600/?house,interior';

  const typeLabel =
    propertyType === 'townhome'
      ? 'Townhome'
      : propertyType === 'condo'
      ? 'Condo'
      : 'House';

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-xl bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Featured badge */}
      {featured && (
        <span className="absolute left-3 top-3 z-10 rounded-full bg-[#c9a84c] px-3 py-0.5 text-xs font-semibold text-[#1a2b4a]">
          Featured
        </span>
      )}

      {/* Image */}
      <div className="relative h-52 w-full overflow-hidden">
        <Image
          src={imageUrl}
          alt={name}
          width={400}
          height={300}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          unoptimized
        />
        {/* City badge */}
        <span className="absolute bottom-3 right-3 rounded-full bg-[#c9a84c] px-3 py-0.5 text-xs font-semibold text-[#1a2b4a]">
          {city}
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg font-semibold text-[#1a2b4a]">{name}</h3>
        {property.locationHighlight ? (
          <p className="mt-0.5 text-xs font-medium text-[#c9a84c]">📍 {property.locationHighlight.split('·')[0].trim()}</p>
        ) : (
          <p className="mt-0.5 text-xs text-gray-500">{city}, TX</p>
        )}

        {/* Stats row */}
        <div className="mt-3 flex items-center gap-4 text-sm text-[#1a2b4a]/80">
          <span className="flex items-center gap-1">
            <BedDouble className="h-4 w-4 text-[#c9a84c]" aria-hidden="true" />
            {bedrooms} {bedrooms === 1 ? 'Bedroom' : 'Bedrooms'}
          </span>
          <span className="flex items-center gap-1">
            <Bath className="h-4 w-4 text-[#c9a84c]" aria-hidden="true" />
            {bathrooms} {bathrooms === 1 ? 'Bathroom' : 'Bathrooms'}
          </span>
          <span className="flex items-center gap-1">
            <Users className="h-4 w-4 text-[#c9a84c]" aria-hidden="true" />
            Up to {maxGuests}
          </span>
        </div>

        {/* Property type + rental type badges */}
        <div className="mt-3 flex flex-wrap gap-2">
          <span className="inline-block self-start rounded-md bg-[#1a2b4a]/10 px-2.5 py-0.5 text-xs font-medium text-[#1a2b4a]">
            {typeLabel}
          </span>
          {property.rentalType === 'student' && (
            <span className="inline-block rounded-md bg-blue-100 px-2.5 py-0.5 text-xs font-medium text-blue-700">
              Student Rental
            </span>
          )}
          {property.rentalType === 'room-only' && (
            <span className="inline-block rounded-md bg-purple-100 px-2.5 py-0.5 text-xs font-medium text-purple-700">
              Individual Rooms Only
            </span>
          )}
        </div>

        {/* CTA */}
        <div className="mt-auto pt-4">
          <Link
            href={`/properties/${slug}`}
            className="block w-full rounded-md bg-[#1a2b4a] py-2.5 text-center text-sm font-bold transition-colors hover:bg-[#243660]"
            style={{ color: '#c9a84c' }}
          >
            View Details →
          </Link>
        </div>
      </div>
    </div>
  );
}
