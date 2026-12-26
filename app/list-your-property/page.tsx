import type { Metadata } from 'next';
import { TrendingUp, Zap, Star, CheckCircle } from 'lucide-react';
import InquiryForm from '@/components/InquiryForm';

export const metadata: Metadata = {
  title: 'Partner with Us | Houston STR',
  description:
    'Partner with Houston STR to manage your Texas property. Professional short-term rental management across Houston, Katy, Rosenberg, Sugar Land and surrounding areas.',
};

const stats = [
  { number: '14', label: 'Properties Managed' },
  { number: '4', label: 'Texas Cities' },
  { number: '3', label: 'Major Platforms' },
  { number: 'Thousands', label: 'of Guests Served' },
];

const whyPartner = [
  {
    icon: TrendingUp,
    heading: 'More Bookings',
    body: 'We handle listings on Airbnb, VRBO, and all major platforms, maximizing bookings and income for property owners.',
  },
  {
    icon: Zap,
    heading: 'Hassle-Free',
    body: 'We handle guest communication, check-ins, maintenance coordination, and reviews.',
  },
  {
    icon: Star,
    heading: 'Professional Management',
    body: 'With a CPA on board, we help you maximize financial returns and tax savings on your property income.',
  },
];

const whatWeManage = [
  'Property listing and photography',
  'Guest vetting and communication',
  'Check-in and check-out coordination',
  'Cleaning and maintenance',
  'Pricing optimization',
  'Review management',
];

export default function ListYourPropertyPage() {
  return (
    <>
      {/* 1. HERO */}
      <section className="bg-gradient-to-br from-[#c9a84c] to-[#1a2b4a] py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
            Partner With Us
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/85">
            Professional management that keeps your property booked, your guests happy, and your
            hands free. Join our growing portfolio across Greater Houston.
          </p>
          <div className="mt-10">
            <a
              href="#inquiry"
              className="inline-block rounded-md bg-white px-8 py-3.5 text-sm font-semibold text-[#1a2b4a] transition-colors hover:bg-white/90"
            >
              Submit Your Property
            </a>
          </div>
        </div>
      </section>

      {/* 2. STATS BAR */}
      <section className="bg-[#1a2b4a] py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            {stats.map(({ number, label }) => (
              <div key={label} className="flex flex-col items-center text-center">
                <span className="text-3xl font-bold text-[#c9a84c] sm:text-4xl">{number}</span>
                <span className="mt-1 text-sm font-medium text-white">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. WHY PARTNER */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-12 text-center font-display text-3xl font-bold text-[#1a2b4a] sm:text-4xl">
            Why Partner With Us
          </h2>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            {whyPartner.map(({ icon: Icon, heading, body }) => (
              <div key={heading} className="flex flex-col items-center rounded-xl bg-white p-8 text-center shadow-md">
                <Icon className="mb-4 h-10 w-10 text-[#c9a84c]" aria-hidden="true" />
                <h3 className="mb-2 font-display text-xl font-semibold text-[#1a2b4a]">{heading}</h3>
                <p className="text-sm leading-relaxed text-gray-600">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHAT WE MANAGE */}
      <section className="bg-gray-50 py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-[#1a2b4a] p-10">
            <h2 className="mb-8 text-center font-display text-3xl font-bold text-white sm:text-4xl">
              What We Handle
            </h2>
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {whatWeManage.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#c9a84c]" aria-hidden="true" />
                  <span className="text-sm font-medium text-white/90">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 5. INQUIRY FORM */}
      <section id="inquiry" className="bg-white py-16">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-center font-display text-3xl font-bold text-[#1a2b4a] sm:text-4xl">
            Submit Your Property
          </h2>
          <div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-md">
            <p className="text-sm text-gray-600 mb-6">Fill out the form below and we will get back to you within 24 hours.</p>
            <InquiryForm type="list-property" />
          </div>
        </div>
      </section>
    </>
  );
}
