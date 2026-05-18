"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const menus = [
    { name: "Beranda", href: "#beranda" },
    { name: "Tentang", href: "#tentang" },
    { name: "Katalog", href: "#katalog" },
    { name: "Kontak", href: "#kontak" },
  ];

  return (
    <header className="fixed top-0 z-50 w-full border-b border-[#2a2a2a] bg-black/90 backdrop-blur-md">
      <div className="mx-auto flex h-24 max-w-7xl items-center justify-between px-6">

        {/* LOGO */}
        <Link
          href="#beranda"
          className="flex items-center gap-3"
        >
          <Image
            src="/logoananda.png"
            alt="Ananda Dekorasi"
            width={56}
            height={56}
            priority
            className="h-14 w-14 object-contain"
          />

          <div>
            <h1 className="text-lg font-bold tracking-wide text-[#D4AF37]">
              Ananda Dekorasi
            </h1>

            <p className="text-sm text-gray-400">
              Elegant Event Decoration
            </p>
          </div>
        </Link>

        {/* DESKTOP MENU */}
        <nav className="hidden items-center gap-10 md:flex">
          {menus.map((menu) => (
            <Link
              key={menu.name}
              href={menu.href}
              className="text-sm font-medium tracking-wide text-gray-300 transition duration-300 hover:text-[#D4AF37]"
            >
              {menu.name}
            </Link>
          ))}
        </nav>

        {/* DESKTOP BUTTON */}
        <div className="hidden md:block">
          <Link
            href="#kontak"
            className="rounded-full border border-[#D4AF37] bg-[#D4AF37] px-6 py-3 text-sm font-semibold text-black transition duration-300 hover:bg-transparent hover:text-[#D4AF37]"
          >
            Hubungi Kami
          </Link>
        </div>

        {/* MOBILE BUTTON */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-white md:hidden"
          aria-label="Toggle Menu"
        >
          {isOpen ? (
            <X className="h-7 w-7" />
          ) : (
            <Menu className="h-7 w-7" />
          )}
        </button>
      </div>

      {/* MOBILE MENU */}
      {isOpen && (
        <div className="border-t border-[#2a2a2a] bg-black md:hidden">
          <nav className="flex flex-col gap-5 px-6 py-6">

            {menus.map((menu) => (
              <Link
                key={menu.name}
                href={menu.href}
                onClick={() => setIsOpen(false)}
                className="text-gray-300 transition duration-300 hover:text-[#D4AF37]"
              >
                {menu.name}
              </Link>
            ))}

            <Link
              href="#kontak"
              onClick={() => setIsOpen(false)}
              className="mt-2 rounded-full border border-[#D4AF37] bg-[#D4AF37] px-6 py-3 text-center font-semibold text-black transition duration-300 hover:bg-transparent hover:text-[#D4AF37]"
            >
              Hubungi Kami
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}