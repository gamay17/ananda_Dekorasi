import Link from "next/link";
import {
  MapPin,
  Clock3,
  MessageCircle,
} from "lucide-react";

export default function Contact() {
  return (
    <section
      id="kontak"
      className="relative overflow-hidden bg-black px-6 py-24 text-white"
    >
      {/* BACKGROUND GLOW */}
      <div className="absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[400px] w-[400px] -translate-x-1/2 rounded-full bg-[#D4AF37]/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl">

        {/* HEADER */}
        <div className="mb-14 text-center">

          <div className="mb-5 inline-flex rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-5 py-2 text-sm font-medium tracking-wide text-[#D4AF37] backdrop-blur-sm">
            Kontak Kami
          </div>

          <h2 className="mb-6 text-4xl font-bold leading-tight md:text-6xl">
            Siap Membuat
            <span className="block text-[#D4AF37]">
              Acara Impian Anda?
            </span>
          </h2>

          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-gray-400">
            Hubungi Ananda Dekorasi untuk
            konsultasi dan pemesanan dekorasi
            terbaik untuk acara spesial Anda.
          </p>
        </div>

        {/* CONTACT CARD */}
        <div className="grid gap-6 md:grid-cols-3">

          {/* LOCATION */}
          <div className="group rounded-[28px] border border-[#D4AF37]/10 bg-gradient-to-b from-[#181818] to-[#101010] px-6 py-8 text-center transition duration-500 hover:-translate-y-2 hover:border-[#D4AF37]/40">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D4AF37]/10 text-[#D4AF37] transition duration-500 group-hover:bg-[#D4AF37] group-hover:text-black">
              <MapPin size={28} />
            </div>

            <h3 className="mb-3 text-2xl font-semibold">
              Lokasi
            </h3>

            <p className="leading-relaxed text-gray-400">
              Desa Wanayasa,
              Kecamatan Beber,
              Kabupaten Cirebon,
              Jawa Barat
            </p>
          </div>

          {/* OPEN HOURS */}
          <div className="group rounded-[28px] border border-[#D4AF37]/10 bg-gradient-to-b from-[#181818] to-[#101010] px-6 py-8 text-center transition duration-500 hover:-translate-y-2 hover:border-[#D4AF37]/40">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D4AF37]/10 text-[#D4AF37] transition duration-500 group-hover:bg-[#D4AF37] group-hover:text-black">
              <Clock3 size={28} />
            </div>

            <h3 className="mb-3 text-2xl font-semibold">
              Jam Operasional
            </h3>

            <p className="leading-relaxed text-gray-400">
              Senin - Minggu
              <br />
              08.00 - 21.00 WIB
            </p>
          </div>

          {/* WHATSAPP */}
          <div className="group rounded-[28px] border border-[#D4AF37]/10 bg-gradient-to-b from-[#181818] to-[#101010] px-6 py-8 text-center transition duration-500 hover:-translate-y-2 hover:border-[#D4AF37]/40">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D4AF37]/10 text-[#D4AF37] transition duration-500 group-hover:bg-[#D4AF37] group-hover:text-black">
              <MessageCircle size={28} />
            </div>

            <h3 className="mb-3 text-2xl font-semibold">
              WhatsApp
            </h3>

            <p className="mb-6 leading-relaxed text-gray-400">
              Konsultasikan kebutuhan dekorasi
              dan pemesanan acara Anda.
            </p>

            <Link
              href="https://wa.me/628981324107"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-full bg-[#D4AF37] px-6 py-3 font-semibold text-black transition duration-300 hover:scale-105 hover:bg-[#c9a227]"
            >
              Chat Sekarang
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}