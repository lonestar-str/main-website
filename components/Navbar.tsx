'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Home, Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Short-Term Rentals', href: '/properties' },
  { label: 'Corporate Housing', href: '/corporate' },
  { label: 'Partner with Us', href: '/list-your-property' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`sticky top-0 z-50 w-full bg-[#1a2b4a] transition-shadow duration-300 ${
        scrolled ? 'shadow-lg' : 'shadow-none'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" aria-label="logo">
            <div className="flex items-center gap-2" aria-label="logo">
              <Home className="h-5 w-5 text-[#c9a84c]" aria-hidden="true" />
              <span className="font-display text-xl font-bold text-[#c9a84c]">
                LoneStar STR
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden items-center gap-6 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-white/80 transition-colors hover:text-[#c9a84c]"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/properties"
              className="rounded-md bg-[#c9a84c] px-4 py-2 text-sm font-semibold text-[#1a2b4a] transition-colors hover:bg-[#d4b96a]"
            >
              Browse Properties
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="flex items-center justify-center rounded-md p-2 text-white md:hidden"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            {menuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="border-t border-white/10 bg-[#1a2b4a] px-4 pb-4 pt-2 md:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-md px-3 py-2 text-sm font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-[#c9a84c]"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/properties"
              className="mt-2 rounded-md bg-[#c9a84c] px-4 py-2 text-center text-sm font-semibold text-[#1a2b4a] transition-colors hover:bg-[#d4b96a]"
              onClick={() => setMenuOpen(false)}
            >
              Browse Properties
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
