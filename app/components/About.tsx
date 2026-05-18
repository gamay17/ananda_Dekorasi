import Image from "next/image";

export default function About() {
  return (
    <section
      id="tentang"
      className="bg-[#0a0a0a] px-6 py-24 text-white"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">

        {/* IMAGE */}
        <div className="overflow-hidden rounded-[32px] border border-[#D4AF37]/20">
          <div className="relative h-[420px] w-full">
            <Image
              src="/about.jpg"
              alt="Tentang Ananda Dekorasi"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* CONTENT */}
        <div>
          
          {/* LABEL */}
          <div className="mb-5 inline-flex rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-5 py-2 text-sm font-medium tracking-wide text-[#D4AF37]">
            Tentang Kami
          </div>

          {/* TITLE */}
          <h2 className="mb-6 text-4xl font-bold leading-tight text-white md:text-5xl">
            Dekorasi Elegan
            <span className="block text-[#D4AF37]">
              Untuk Momen Terbaik Anda
            </span>
          </h2>

          {/* DESCRIPTION */}
          <p className="mb-6 text-lg leading-relaxed text-gray-400">
            Ananda Dekorasi hadir sebagai solusi profesional
            dalam layanan dekorasi, tenda, kursi, meja,
            pelaminan, dan berbagai kebutuhan acara lainnya.
          </p>

          <p className="text-lg leading-relaxed text-gray-400">
            Dengan konsep modern dan pelayanan terbaik,
            kami berkomitmen menghadirkan suasana acara
            yang elegan, nyaman, dan berkesan untuk setiap
            momen spesial Anda.
          </p>
        </div>
      </div>
    </section>
  );
}   