import type { Metadata } from 'next';
import { Phone, Mail, MessageCircle, MapPin } from 'lucide-react';
import InquiryForm from '@/components/InquiryForm';

export const metadata: Metadata = {
  title: 'Contact Us | LoneStar STR',
  description:
    'Get in touch with LoneStar STR. We manage short-term rentals across Houston, Katy, Rosenberg, Sugar Land, and Fulshear. Call, email, or message us on WhatsApp.',
};

const cities = ['Houston', 'Katy', 'Rosenberg', 'Sugar Land', 'Fulshear'];

export default function ContactPage() {
  return (
    <section className="bg-gray-50 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Page heading */}
        <div className="mb-12 text-center">
          <h1 className="font-display text-4xl font-bold text-[#1a2b4a] sm:text-5xl">
            Get In Touch
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base text-gray-600">
            We typically respond within a few hours. Reach us by phone, email, or WhatsApp,
            whichever is easiest for you.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* LEFT: Contact info */}
          <div className="flex flex-col gap-8">
            {/* Contact details */}
            <div className="rounded-2xl bg-white p-8 shadow-md">
              <h2 className="mb-6 font-display text-2xl font-semibold text-[#1a2b4a]">
                Contact Information
              </h2>

              <ul className="flex flex-col gap-5">
                {/* Phone */}
                <li className="flex items-start gap-4">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#c9a84c]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">Phone</p>
                    <a
                      href="tel:+18326846146"
                      className="text-sm font-medium text-[#1a2b4a] hover:text-[#c9a84c]"
                    >
                      +1 (832) 684-6146
                    </a>
                  </div>
                </li>

                {/* Email */}
                <li className="flex items-start gap-4">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#c9a84c]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">Email</p>
                    <a
                      href="mailto:aaa110.lofts@gmail.com"
                      className="text-sm font-medium text-[#1a2b4a] hover:text-[#c9a84c]"
                    >
                      aaa110.lofts@gmail.com
                    </a>
                  </div>
                </li>

                {/* WhatsApp */}
                <li className="flex items-start gap-4">
                  <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-green-500" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">WhatsApp</p>
                    <a
                      href="https://wa.me/18326846146"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-2 rounded-md bg-green-500 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-green-600"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      WhatsApp: +1 (832) 684-6146
                    </a>
                  </div>
                </li>
              </ul>

              {/* Hours */}
              <div className="mt-6 rounded-lg bg-[#1a2b4a]/5 p-4">
                <p className="text-sm font-medium text-[#1a2b4a]">
                  Available 7 days a week, 9 AM – 9 PM CST
                </p>
              </div>
            </div>

            {/* Cities served */}
            <div className="rounded-2xl bg-[#1a2b4a] p-8 shadow-md">
              <div className="mb-4 flex items-center gap-3">
                <MapPin className="h-5 w-5 text-[#c9a84c]" aria-hidden="true" />
                <h2 className="font-display text-xl font-semibold text-white">Cities We Serve</h2>
              </div>
              <ul className="flex flex-wrap gap-2">
                {cities.map((city) => (
                  <li
                    key={city}
                    className="rounded-full border border-[#c9a84c] px-4 py-1.5 text-sm font-medium text-[#c9a84c]"
                  >
                    {city}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* RIGHT: Inquiry form */}
          <div className="rounded-2xl bg-white p-8 shadow-md">
            <h2 className="mb-6 font-display text-2xl font-semibold text-[#1a2b4a]">
              Send a Message
            </h2>
            <InquiryForm type="property" />
          </div>
        </div>
      </div>
    </section>
  );
}
