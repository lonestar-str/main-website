import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center bg-white px-4 py-24 text-center">
      <span className="font-display text-8xl font-bold text-[#c9a84c] sm:text-9xl">404</span>
      <h1 className="mt-4 font-display text-3xl font-bold text-[#1a2b4a] sm:text-4xl">
        Page Not Found
      </h1>
      <p className="mx-auto mt-4 max-w-sm text-base text-gray-600">
        The page you are looking for does not exist.
      </p>
      <div className="mt-10 flex flex-col gap-4 sm:flex-row">
        <Link
          href="/"
          className="rounded-md bg-[#1a2b4a] px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#243660]"
        >
          Back to Homepage
        </Link>
        <Link
          href="/properties"
          className="rounded-md border-2 border-[#1a2b4a] px-8 py-3 text-sm font-semibold text-[#1a2b4a] transition-colors hover:bg-[#1a2b4a] hover:text-white"
        >
          Browse Properties
        </Link>
      </div>

      {/* Navy accent bar */}
      <div className="mt-16 h-1 w-24 rounded-full bg-[#1a2b4a]" />
    </section>
  );
}
