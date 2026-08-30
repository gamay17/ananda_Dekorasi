
import Link from "next/link";

import {
  MapPin,
  Clock3,
  MessageCircle,
  ExternalLink,
  ShoppingBag,
} from "lucide-react";

import {
  FaInstagram,
  FaTiktok,
} from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="kontak"
      className="relative overflow-hidden bg-black px-6 py-24 text-white"
    >
      {/* BACKGROUND GLOW */}
      <div className="absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[400px] w-[400px] -translate-x-1/2 rounded-full bg-[#D4AF37]/10 blur-3xl" />

        <div className="absolute bottom-0 left-0 h-[300px] w-[300px] rounded-full bg-[#D4AF37]/5 blur-3xl" />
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
            Hubungi Ananda Dekorasi untuk konsultasi dan pemesanan
            dekorasi terbaik untuk acara spesial Anda.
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
              <br />
              Kecamatan Beber,
              <br />
              Kabupaten Cirebon,
              <br />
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


        {/* SOCIAL MEDIA */}
        <div className="mt-20">

          {/* SOCIAL MEDIA HEADER */}
          <div className="mb-10 text-center">

            <p className="mb-3 text-sm font-medium uppercase tracking-[0.25em] text-[#D4AF37]">
              Temukan Kami
            </p>

            <h3 className="text-3xl font-bold md:text-4xl">
              Ikuti & Kunjungi
              <span className="text-[#D4AF37]">
                {" "}Media Kami
              </span>
            </h3>

            <p className="mx-auto mt-4 max-w-xl text-gray-400">
              Lihat berbagai hasil dekorasi, inspirasi acara,
              dan informasi terbaru dari Ananda Dekorasi.
            </p>

          </div>


          {/* SOCIAL CARDS */}
          <div className="grid gap-6 md:grid-cols-3">


            {/* INSTAGRAM */}
            <Link
              href="https://www.instagram.com/anandaadekorasi?igsi=YXUzeGJwaWQxeXU0/"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative overflow-hidden rounded-[28px] border border-[#D4AF37]/10 bg-gradient-to-b from-[#181818] to-[#101010] p-8 transition duration-500 hover:-translate-y-2 hover:border-[#D4AF37]/40"
            >

              <div className="flex items-center justify-between">

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D4AF37]/10 text-[#D4AF37] transition duration-500 group-hover:bg-[#D4AF37] group-hover:text-black">
                  <FaInstagram size={28} />
                </div>

                <ExternalLink
                  size={20}
                  className="text-gray-600 transition duration-300 group-hover:text-[#D4AF37]"
                />

              </div>

              <h4 className="mt-6 text-2xl font-semibold">
                Instagram
              </h4>

              <p className="mt-2 text-gray-400">
                Lihat koleksi dekorasi dan inspirasi acara kami.
              </p>

              <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#D4AF37]">
                Kunjungi Instagram

                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </div>

            </Link>


            {/* TIKTOK */}
            <Link
              href="https://www.tiktok.com/@anandadekorasi?_r=1&_t=ZS-99JgPrWtMqz/"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative overflow-hidden rounded-[28px] border border-[#D4AF37]/10 bg-gradient-to-b from-[#181818] to-[#101010] p-8 transition duration-500 hover:-translate-y-2 hover:border-[#D4AF37]/40"
            >

              <div className="flex items-center justify-between">

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D4AF37]/10 text-[#D4AF37] transition duration-500 group-hover:bg-[#D4AF37] group-hover:text-black">
                  <FaTiktok size={28} />
                </div>

                <ExternalLink
                  size={20}
                  className="text-gray-600 transition duration-300 group-hover:text-[#D4AF37]"
                />

              </div>

              <h4 className="mt-6 text-2xl font-semibold">
                TikTok
              </h4>

              <p className="mt-2 text-gray-400">
                Saksikan video dekorasi dan aktivitas terbaru kami.
              </p>

              <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#D4AF37]">
                Kunjungi TikTok

                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </div>

            </Link>


            {/* SHOPEE */}
            <Link
              href="https://shopee.co.id/anandadekorasi"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative overflow-hidden rounded-[28px] border border-[#D4AF37]/10 bg-gradient-to-b from-[#181818] to-[#101010] p-8 transition duration-500 hover:-translate-y-2 hover:border-[#D4AF37]/40"
            >

              <div className="flex items-center justify-between">

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D4AF37]/10 text-[#D4AF37] transition duration-500 group-hover:bg-[#D4AF37] group-hover:text-black">
                  <ShoppingBag size={28} />
                </div>

                <ExternalLink
                  size={20}
                  className="text-gray-600 transition duration-300 group-hover:text-[#D4AF37]"
                />

              </div>

              <h4 className="mt-6 text-2xl font-semibold">
                Shopee
              </h4>

              <p className="mt-2 text-gray-400">
                Temukan produk dan kebutuhan acara kami di Shopee.
              </p>

              <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#D4AF37]">
                Kunjungi Shopee

                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </div>

            </Link>

          </div>

        </div>


        {/* BOTTOM CTA */}
        <div className="mt-16 text-center">

          <p className="text-gray-500">
            Punya pertanyaan atau ingin konsultasi langsung?
          </p>

          <Link
            href="https://wa.me/628981324107"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 text-[#D4AF37] transition duration-300 hover:text-[#e6c45a]"
          >
            Hubungi kami melalui WhatsApp

            <span className="transition-transform duration-300 hover:translate-x-1">
              →
            </span>

          </Link>

        </div>

      </div>
    </section>
  );
}

