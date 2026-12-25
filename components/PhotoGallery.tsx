'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

interface PhotoCategory {
  label: string;
  photos: string[];
  icon: string;
}

interface PhotoGalleryProps {
  name: string;
  heroImage: string;
  categories: PhotoCategory[];
}

export default function PhotoGallery({ name, heroImage, categories }: PhotoGalleryProps) {
  const [activeCategory, setActiveCategory] = useState<PhotoCategory | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  function openCategory(cat: PhotoCategory) {
    setActiveCategory(cat);
    setLightboxIndex(0);
  }

  function close() {
    setActiveCategory(null);
  }

  const prev = useCallback(() => {
    setLightboxIndex(i => {
      if (!activeCategory) return i;
      return (i - 1 + activeCategory.photos.length) % activeCategory.photos.length;
    });
  }, [activeCategory]);

  const next = useCallback(() => {
    setLightboxIndex(i => {
      if (!activeCategory) return i;
      return (i + 1) % activeCategory.photos.length;
    });
  }, [activeCategory]);

  // Keyboard navigation
  useEffect(() => {
    if (!activeCategory) return;
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'Escape') close();
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeCategory, next, prev]);

  // Prevent body scroll when open
  useEffect(() => {
    if (activeCategory) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [activeCategory]);

  return (
    <>
      {/* Hero image */}
      <div className="mb-6 overflow-hidden rounded-2xl">
        <div className="relative h-72 w-full sm:h-[420px]">
          <Image
            src={heroImage}
            alt={`${name} exterior`}
            fill
            className="object-cover"
            priority
            unoptimized
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          <span
            className="absolute bottom-4 left-4 rounded-full px-3 py-1 text-xs font-semibold text-white"
            style={{ backgroundColor: 'rgba(26,43,74,0.7)' }}
          >
            {name}
          </span>
        </div>
      </div>

      {/* Category buttons */}
      <div className="mb-10">
        <h2 className="font-display mb-4 text-xl font-bold text-[#1a2b4a]">
          Photo Gallery
        </h2>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
          {categories.map((cat) => (
            <button
              key={cat.label}
              onClick={() => openCategory(cat)}
              className="group relative overflow-hidden rounded-2xl shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              style={{ aspectRatio: '4/3' }}
            >
              {/* Full-bleed thumbnail */}
              <Image
                src={cat.photos[0]}
                alt={cat.label}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                unoptimized
              />
              {/* Gradient overlay — stronger at bottom */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              {/* Count badge top-right */}
              <span className="absolute right-2 top-2 rounded-full bg-black/50 px-2 py-0.5 text-xs font-bold text-white backdrop-blur-sm">
                {cat.photos.length} photos
              </span>
              {/* Label bottom-left */}
              <div className="absolute bottom-0 left-0 right-0 px-3 pb-3">
                <p className="text-sm font-bold text-white drop-shadow">{cat.label}</p>
              </div>
              {/* Gold border on hover */}
              <div className="absolute inset-0 rounded-2xl border-2 border-transparent transition-colors duration-300 group-hover:border-[#c9a84c]" />
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox modal */}
      {activeCategory && (
        <div className="fixed inset-0 z-50 flex flex-col bg-black/95">

          {/* Header */}
          <div className="flex shrink-0 items-center justify-between px-4 py-3">
            <span className="text-sm font-semibold text-white">
              {activeCategory.icon} {activeCategory.label}&nbsp;·&nbsp;
              <span className="text-white/60">
                {lightboxIndex + 1} / {activeCategory.photos.length}
              </span>
            </span>
            <button
              onClick={close}
              className="rounded-full p-2 text-white/80 transition hover:bg-white/10 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Main photo area — clicking the dark background closes */}
          <div className="relative flex-1 cursor-pointer" onClick={close}>
            {/* The image itself — clicking it does NOT close */}
            <div
              className="absolute inset-0 flex items-center justify-center cursor-default"
              onClick={e => e.stopPropagation()}
            >
              <div className="relative h-full w-full">
                <Image
                  src={activeCategory.photos[lightboxIndex]}
                  alt={`${activeCategory.label} ${lightboxIndex + 1}`}
                  fill
                  className="object-contain"
                  unoptimized
                />
              </div>
            </div>

            {/* Prev button */}
            {activeCategory.photos.length > 1 && (
              <button
                onClick={e => { e.stopPropagation(); prev(); }}
                className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full p-3 text-white transition hover:bg-white/20"
                style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
              >
                <ChevronLeft className="h-7 w-7" />
              </button>
            )}

            {/* Next button */}
            {activeCategory.photos.length > 1 && (
              <button
                onClick={e => { e.stopPropagation(); next(); }}
                className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full p-3 text-white transition hover:bg-white/20"
                style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
              >
                <ChevronRight className="h-7 w-7" />
              </button>
            )}
          </div>

          {/* Thumbnail strip */}
          <div className="flex shrink-0 gap-2 overflow-x-auto px-4 py-3">
            {activeCategory.photos.map((src, i) => (
              <button
                key={i}
                onClick={() => setLightboxIndex(i)}
                className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition ${
                  i === lightboxIndex
                    ? 'border-[#c9a84c] opacity-100'
                    : 'border-transparent opacity-50 hover:opacity-80'
                }`}
              >
                <Image src={src} alt="" fill className="object-cover" unoptimized />
              </button>
            ))}
          </div>

        </div>
      )}
    </>
  );
}
