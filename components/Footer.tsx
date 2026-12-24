import Link from 'next/link';
import { Phone, Mail, MessageCircle, Home } from 'lucide-react';

const quickLinks = [
  { label: 'Properties', href: '/properties' },
  { label: 'Corporate Housing', href: '/corporate' },
  { label: 'List Your Property', href: '/list-property' },
  { label: 'Contact', href: '/contact' },
];

const cities = ['Houston', 'Katy', 'Rosenberg', 'Sugar Land', 'Fulshear'];

export default function Footer() {
  return (
    <footer className="bg-[#1a2b4a] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          {/* Brand column */}
          <div className="md:col-span-1">
            <div className="mb-3 flex items-center gap-2">
              <Home className="h-5 w-5 text-[#c9a84c]" aria-hidden="true" />
              <span className="font-display text-xl font-bold text-[#c9a84c]">
                Abbas &amp; Partners
              </span>
            </div>
            <p className="text-sm leading-relaxed text-white/70">
              Premium Short-Term Rentals Across Greater Houston
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-[#c9a84c]">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 transition-colors hover:text-[#c9a84c]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Cities */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-[#c9a84c]">
              Cities
            </h3>
            <ul className="space-y-2">
              {cities.map((city) => (
                <li key={city}>
                  <Link
                    href={`/properties?city=${encodeURIComponent(city)}`}
                    className="text-sm text-white/70 transition-colors hover:text-[#c9a84c]"
                  >
                    {city}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-[#c9a84c]">
              Contact
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:+17130000000"
                  className="flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-[#c9a84c]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#c9a84c]" />
                  +1 (713) 000-0000
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@abbasparters.com"
                  className="flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-[#c9a84c]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#c9a84c]" />
                  info@abbasparters.com
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/17130000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-[#c9a84c] px-3 py-1.5 text-sm text-[#c9a84c] transition-colors hover:bg-[#c9a84c] hover:text-[#1a2b4a]"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Us
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-10 border-t border-white/10 pt-6 text-center">
          <p className="text-sm text-white/50">
            &copy; 2024 Abbas &amp; Partners. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
