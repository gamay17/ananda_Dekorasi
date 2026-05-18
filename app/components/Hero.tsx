import Link from "next/link";

export default function Hero() {
  return (
    <section
      id="beranda"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black px-6 pt-32"
      style={{
        backgroundImage: "url('/hero-bg.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* OVERLAY */}
      <div className="absolute inset-0 bg-black/70" />

      {/* CONTENT */}
      <div className="relative z-10 mx-auto max-w-4xl text-center">

        {/* BADGE */}
        <div className="mb-6 inline-flex items-center rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-5 py-2 text-sm font-medium tracking-wide text-[#D4AF37] backdrop-blur-sm">
          ✨ Elegant Decoration Service
        </div>

        {/* TITLE */}
        <h1 className="mb-6 text-5xl font-bold leading-tight text-white md:text-7xl">
          Ananda{" "}
          <span className="text-[#D4AF37]">
            Dekorasi
          </span>
        </h1>

        {/* SUBTITLE */}
        <p className="mx-auto max-w-2xl text-lg leading-relaxed text-gray-300 md:text-xl">
          Penyedia jasa dekorasi, tenda, kursi, meja,
          pelaminan, dan perlengkapan acara dengan
          konsep modern, elegan, dan profesional.
        </p>

        {/* BUTTON */}
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">

          {/* CONTACT BUTTON */}
          <Link
            href="#kontak"
            className="rounded-full bg-[#D4AF37] px-8 py-4 font-semibold text-black transition duration-300 hover:scale-105 hover:bg-[#c9a227]"
          >
            Hubungi Kami
          </Link>

          {/* CATALOG BUTTON */}
          <Link
            href="#katalog"
            className="rounded-full border border-[#D4AF37] px-8 py-4 font-semibold text-[#D4AF37] transition duration-300 hover:bg-[#D4AF37] hover:text-black"
          >
            Lihat Katalog
          </Link>
        </div>
      </div>
    </section>
  );
}   