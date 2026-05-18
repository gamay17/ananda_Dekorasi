"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

const catalogs = [
  {
    title: "Sarung Kursi",
    images: [
      "/catalog/kursi-1.jpeg",
      "/catalog/kursi-2.jpeg",
      "/catalog/kursi-3.jpeg",
      "/catalog/kursi-4.jpeg",
    ],
  },

  {
    title: "Cover Meja",
    images: [
      "/catalog/meja-1.jpeg",
      "/catalog/meja-2.jpeg",
      "/catalog/meja-3.jpeg",
      "/catalog/meja-4.jpeg",
    ],
  },

  {
    title: "Skirting Meja",
    images: [
      "/catalog/skriting-1.jpeg",
    ],
  },

  {
    title: "Background",
    images: [
      "/catalog/background-1.jpeg",
      "/catalog/background-2.jpeg",
    ],
  },

  {
    title: "Rumbai",
    images: [
      "/catalog/rumbai-1.jpeg",
      "/catalog/rumbai-2.jpeg",
    ],
  },

  {
    title: "Plafon",
    images: [
      "/catalog/plafon-1.jpeg",
      "/catalog/plafon-2.jpeg",
      "/catalog/plafon-3.jpeg",
    ],
  },

  {
    title: "Rangka Tenda",
    images: [
      "/catalog/rangka-1.jpeg",
    ],
  },
];

export default function Catalog() {
  const [currentIndexes, setCurrentIndexes] = useState(
    catalogs.map(() => 0)
  );

  const nextSlide = (catalogIndex: number) => {
    setCurrentIndexes((prev) => {
      const updated = [...prev];

      updated[catalogIndex] =
        updated[catalogIndex] ===
        catalogs[catalogIndex].images.length - 1
          ? 0
          : updated[catalogIndex] + 1;

      return updated;
    });
  };

  const prevSlide = (catalogIndex: number) => {
    setCurrentIndexes((prev) => {
      const updated = [...prev];

      updated[catalogIndex] =
        updated[catalogIndex] === 0
          ? catalogs[catalogIndex].images.length - 1
          : updated[catalogIndex] - 1;

      return updated;
    });
  };

  return (
    <section
      id="katalog"
      className="bg-black px-6 py-24 text-white"
    >
      <div className="mx-auto max-w-7xl">

        {/* HEADER */}
        <div className="mb-16 text-center">

          <div className="mb-5 inline-flex rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-5 py-2 text-sm font-medium tracking-wide text-[#D4AF37]">
            Katalog Produk
          </div>

          <h2 className="mb-5 text-4xl font-bold md:text-5xl">
            Pilihan Dekorasi
            <span className="block text-[#D4AF37]">
              Elegan & Premium
            </span>
          </h2>

          <p className="mx-auto max-w-2xl text-lg text-gray-400">
            Berbagai pilihan dekorasi berkualitas
            untuk menciptakan suasana acara yang
            mewah dan berkesan.
          </p>
        </div>

        {/* GRID */}
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {catalogs.map((catalog, catalogIndex) => (
            <div
              key={catalog.title}
              className="overflow-hidden rounded-[30px] border border-[#D4AF37]/20 bg-[#111111]"
            >

              {/* IMAGE */}
              <div className="relative h-[420px] w-full">

                <Image
                  src={
                    catalog.images[currentIndexes[catalogIndex]]
                  }
                  alt={catalog.title}
                  fill
                  priority={catalogIndex === 0}
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  className="object-cover transition-all duration-500"
                />

                {/* OVERLAY */}
                <div className="absolute inset-0 bg-black/20" />

                {/* BUTTON LEFT */}
                {catalog.images.length > 1 && (
                  <button
                    onClick={() => prevSlide(catalogIndex)}
                    aria-label="Previous Image"
                    className="absolute left-4 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm transition duration-300 hover:bg-[#D4AF37] hover:text-black"
                  >
                    <ChevronLeft size={22} />
                  </button>
                )}

                {/* BUTTON RIGHT */}
                {catalog.images.length > 1 && (
                  <button
                    onClick={() => nextSlide(catalogIndex)}
                    aria-label="Next Image"
                    className="absolute right-4 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm transition duration-300 hover:bg-[#D4AF37] hover:text-black"
                  >
                    <ChevronRight size={22} />
                  </button>
                )}
              </div>

              {/* CONTENT */}
              <div className="p-6">

                <div className="mb-3 flex items-center justify-between">

                  <h3 className="text-2xl font-semibold text-white">
                    {catalog.title}
                  </h3>

                  <span className="text-sm text-[#D4AF37]">
                    {catalog.images.length} Model
                  </span>
                </div>

                {/* INDICATOR */}
                <div className="flex gap-2">
                  {catalog.images.map((_, index) => (
                    <div
                      key={index}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        currentIndexes[catalogIndex] === index
                          ? "w-8 bg-[#D4AF37]"
                          : "w-2 bg-gray-600"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}