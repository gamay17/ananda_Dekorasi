import Link from "next/link";
import {
  MapPin,
  Clock3,
  MessageCircle,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-[#D4AF37]/10 bg-[#050505] px-6 py-14 text-white">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-3">

        {/* BRAND */}
        <div>
          <h2 className="mb-4 text-3xl font-bold text-[#D4AF37]">
            Ananda Dekorasi
          </h2>

          <p className="leading-relaxed text-gray-400">
            Penyedia jasa dekorasi, tenda,
            kursi, meja, dan perlengkapan
            acara dengan konsep elegan,
            modern, dan profesional.
          </p>
        </div>

        {/* INFORMATION */}
        <div>
          <h3 className="mb-5 text-2xl font-semibold text-white">
            Informasi
          </h3>

          <div className="space-y-5">

            {/* LOCATION */}
            <div className="flex items-start gap-4">
              <div className="mt-1 text-[#D4AF37]">
                <MapPin size={20} />
              </div>

              <p className="text-gray-400">
                Desa Wanayasa,
                Kecamatan Beber,
                Kabupaten Cirebon,
                Jawa Barat
              </p>
            </div>

            {/* HOURS */}
            <div className="flex items-start gap-4">
              <div className="mt-1 text-[#D4AF37]">
                <Clock3 size={20} />
              </div>

              <p className="text-gray-400">
                Senin - Minggu
                <br />
                08.00 - 21.00 WIB
              </p>
            </div>
          </div>
        </div>

        {/* CONTACT */}
        <div>
          <h3 className="mb-5 text-2xl font-semibold text-white">
            Hubungi Kami
          </h3>

          <p className="mb-6 text-gray-400">
            Konsultasikan kebutuhan dekorasi
            acara Anda bersama tim kami.
          </p>

          <Link
            href="https://wa.me/628981324107"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-full bg-[#D4AF37] px-6 py-3 font-semibold text-black transition duration-300 hover:scale-105 hover:bg-[#c9a227]"
          >
            <MessageCircle size={20} />
            Chat WhatsApp
          </Link>
        </div>
      </div>

      {/* BOTTOM */}
      <div className="mx-auto mt-14 border-t border-[#D4AF37]/10 pt-6 text-center">
        <p className="text-sm text-gray-500">
          © 2026 Ananda Dekorasi. All rights reserved.
        </p>
      </div>
    </footer>
  );
}