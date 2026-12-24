import { Suspense } from 'react';
import { properties } from '@/lib/properties';
import PropertiesClient from './PropertiesClient';

export const metadata = {
  title: 'All Properties',
  description:
    'Browse all 13 short-term rental properties managed by Abbas & Partners across Houston, Katy, Rosenberg, Sugar Land, and Fulshear, Texas.',
};

export default function PropertiesPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-14 text-center text-sm text-gray-400">
          Loading properties…
        </div>
      }
    >
      <PropertiesClient properties={properties} />
    </Suspense>
  );
}
