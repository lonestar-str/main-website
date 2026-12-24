'use client';

export interface FilterState {
  city: string;
  minBedrooms: string;
  minGuests: string;
}

interface PropertyFiltersProps {
  cities: string[];
  filters: FilterState;
  onChange: (updated: FilterState) => void;
}

const bedroomOptions = [
  { label: 'Any', value: '' },
  { label: '1+', value: '1' },
  { label: '2+', value: '2' },
  { label: '3+', value: '3' },
  { label: '4+', value: '4' },
  { label: '5+', value: '5' },
];

const guestOptions = [
  { label: 'Any', value: '' },
  { label: '2+', value: '2' },
  { label: '4+', value: '4' },
  { label: '6+', value: '6' },
  { label: '8+', value: '8' },
  { label: '10+', value: '10' },
];

const selectClass =
  'w-full rounded-md border border-[#1a2b4a] bg-white px-3 py-2 text-sm text-[#1a2b4a] outline-none transition-shadow focus:ring-2 focus:ring-[#c9a84c] focus:ring-offset-1';

export default function PropertyFilters({ cities, filters, onChange }: PropertyFiltersProps) {
  function handleChange(field: keyof FilterState, value: string) {
    onChange({ ...filters, [field]: value });
  }

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end">
      {/* City */}
      <div className="flex flex-col gap-1 sm:w-48">
        <label className="text-xs font-semibold uppercase tracking-wide text-[#1a2b4a]">
          City
        </label>
        <select
          value={filters.city}
          onChange={(e) => handleChange('city', e.target.value)}
          className={selectClass}
        >
          <option value="">All Cities</option>
          {cities.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {/* Bedrooms */}
      <div className="flex flex-col gap-1 sm:w-40">
        <label className="text-xs font-semibold uppercase tracking-wide text-[#1a2b4a]">
          Bedrooms
        </label>
        <select
          value={filters.minBedrooms}
          onChange={(e) => handleChange('minBedrooms', e.target.value)}
          className={selectClass}
        >
          {bedroomOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {/* Guests */}
      <div className="flex flex-col gap-1 sm:w-40">
        <label className="text-xs font-semibold uppercase tracking-wide text-[#1a2b4a]">
          Guests
        </label>
        <select
          value={filters.minGuests}
          onChange={(e) => handleChange('minGuests', e.target.value)}
          className={selectClass}
        >
          {guestOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
