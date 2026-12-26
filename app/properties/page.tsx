import { Suspense } from 'react';
import { properties } from '@/lib/properties';
import PropertiesClient from './PropertiesClient';

export const metadata = {
  title: 'Browse All Properties in Houston & Texas | Houston STR',
  description:
    'Browse 14 short-term rental homes in Houston, Katy, Rosenberg, Sugar Land and surrounding areas. Filter by city and find the perfect property for your stay.',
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
