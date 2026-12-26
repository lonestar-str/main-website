'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import type { Property } from '@/lib/properties';
import { CITIES } from '@/lib/properties';
import PropertyCard from '@/components/PropertyCard';
import PropertyFilters, { FilterState } from '@/components/PropertyFilters';

interface PropertiesClientProps {
  properties: Property[];
}

export default function PropertiesClient({ properties }: PropertiesClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [filters, setFilters] = useState<FilterState>({
    city: searchParams.get('city') ?? '',
    minBedrooms: searchParams.get('minBedrooms') ?? '',
    minGuests: searchParams.get('minGuests') ?? '',
  });

  // Keep URL in sync when filters change
  useEffect(() => {
    const params = new URLSearchParams();
    if (filters.city) params.set('city', filters.city);
    if (filters.minBedrooms) params.set('minBedrooms', filters.minBedrooms);
    if (filters.minGuests) params.set('minGuests', filters.minGuests);
    const qs = params.toString();
    router.push(`/properties${qs ? `?${qs}` : ''}`, { scroll: false });
  }, [filters, router]);

  const filtered = properties.filter((p) => {
    if (filters.city && p.city !== filters.city) return false;
    if (filters.minBedrooms && p.bedrooms < Number(filters.minBedrooms)) return false;
    if (filters.minGuests && p.maxGuests < Number(filters.minGuests)) return false;
    return true;
  });

  function clearFilters() {
    setFilters({ city: '', minBedrooms: '', minGuests: '' });
  }

  const hasActiveFilters =
    filters.city !== '' || filters.minBedrooms !== '' || filters.minGuests !== '';

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      {/* Page heading */}
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-[#1a2b4a] sm:text-4xl">
          Our Properties
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          Short-term rentals across Houston, Katy, Rosenberg, Sugar Land and surrounding areas.
        </p>
      </div>

      {/* Filters */}
      <div className="mb-6 rounded-xl border border-[#1a2b4a]/10 bg-[#f8f7f2] p-4">
        <PropertyFilters
          cities={[...CITIES]}
          filters={filters}
          onChange={setFilters}
        />
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="mt-3 text-xs font-semibold text-[#c9a84c] underline underline-offset-2 hover:text-[#b8963a]"
          >
            Clear all filters
          </button>
        )}
      </div>

      {/* Count */}
      <p className="mb-6 text-sm text-gray-500">
        Showing <span className="font-semibold text-[#1a2b4a]">{filtered.length}</span> of{' '}
        <span className="font-semibold text-[#1a2b4a]">{properties.length}</span> properties
      </p>

      {/* Grid or empty state */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center gap-4 rounded-xl border border-dashed border-[#1a2b4a]/20 py-20 text-center">
          <p className="text-base font-medium text-[#1a2b4a]">
            No properties match your filters.
          </p>
          <p className="text-sm text-gray-400">Try adjusting or clearing your selections.</p>
          <button
            onClick={clearFilters}
            className="mt-2 rounded-md bg-[#c9a84c] px-5 py-2.5 text-sm font-semibold text-[#1a2b4a] transition-colors hover:bg-[#d4b96a]"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((property) => (
            <PropertyCard key={property.id} property={property} featured={property.featured} />
          ))}
        </div>
      )}
    </section>
  );
}
