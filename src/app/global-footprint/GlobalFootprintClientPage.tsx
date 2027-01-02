"use client";

import React from "react";
import Link from "next/link";
import Navbar from "@/components/navigation/Navbar";
import { useTranslation } from "@/i18n/LanguageContext";
import { MapPin, Mail, Phone } from "lucide-react";

export default function GlobalFootprintClientPage() {
  const { languageConfig, dir } = useTranslation();

  const offices = [
    {
      city: "Coimbatore",
      entity: "Avinyates India Pvt Ltd",
      lines: [
        "No. 65, 6th Street, Tatabad,",
        "Coimbatore South, Coimbatore,",
        "Tamil Nadu 641012, India",
      ],
      email: "Vineeth@avinyates.com",
      phone: "+91 9961947458",
      tel: "+919961947458",
    },
    {
      city: "Palakkad",
      entity: "Avinyates India",
      lines: ["Kongad, Palakkad,", "Kerala, India"],
      email: "Vineeth@avinyates.com",
      phone: "+91 9961947458",
      tel: "+919961947458",
    },
    {
      city: "United Arab Emirates",
      entity: "Avinyates Global Ventures FZ-LLC",
      lines: [
        "VUNE3303",
        "Compass building - Al Hulaila,",
        "Al Hulaila Industrial Zone-FZ,",
        "Ras Al Khaimah, United Arab Emirates",
      ],
      email: "Vineeth@avinyates.com",
      phone: "+971 509761458",
      tel: "+971509761458",
    },
  ];

  return (
    <div
      dir={dir}
      className="relative min-h-screen bg-black text-white selection:bg-cyan-500/30 selection:text-white select-none flex flex-col justify-between overflow-x-hidden"
      style={languageConfig.fontFamily ? { fontFamily: languageConfig.fontFamily } : undefined}
    >
      {/* 4K Rotating Earth Background */}
      <div className="fixed inset-0 w-full h-full pointer-events-none z-0 overflow-hidden">
        <video
          src="/rotating_earth.mp4"
          autoPlay
          loop
          muted
          playsInline
          controls={false}
          preload="auto"
          disablePictureInPicture
          disableRemotePlayback
          className="w-full h-full object-cover object-right md:object-center pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/40" />
      </div>

      {/* Global Navigation Bar */}
      <Navbar currentPath="/global-footprint" />

      {/* Main Content */}
      <main className="relative z-10 flex-1 flex flex-col justify-between pt-32 sm:pt-40 md:pt-44 pb-14 px-6 sm:px-10 md:px-14 lg:px-20 xl:px-24 max-w-[1580px] mx-auto w-full">
        {/* Hero Section */}
        <div className="max-w-xl my-auto py-8 sm:py-12">
          <div className="flex items-center gap-2.5 mb-5 sm:mb-6">
            <span className="w-6 h-[2px] bg-[#38bdf8] rounded-full shadow-[0_0_12px_#38bdf8]" />
            <span
              className="text-xs sm:text-sm tracking-[0.32em] text-neutral-200 uppercase font-medium"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              AVINYATES GLOBAL
            </span>
          </div>

          <h1
            className="text-5xl sm:text-6xl md:text-7xl lg:text-[78px] font-light leading-[1.04] tracking-tight drop-shadow-[0_2px_20px_rgba(0,0,0,0.95)]"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            <span className="text-white block">Global</span>
            <span className="text-[#38bdf8] font-normal block drop-shadow-[0_0_35px_rgba(56,189,248,0.5)]">
              Footprint
            </span>
          </h1>

          <p className="mt-6 text-base sm:text-lg md:text-xl text-neutral-200 font-light leading-relaxed max-w-md drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
            With three offices in India and the UAE, we&apos;re expanding into new markets worldwide.
          </p>
        </div>

        {/* OUR OFFICES Section */}
        <section className="pt-10 sm:pt-14">
          <div className="flex items-center gap-2.5 mb-5">
            <span className="w-5 h-[2px] bg-[#00BFFF] rounded-full shadow-[0_0_10px_#00BFFF]" />
            <span
              className="text-xs sm:text-sm tracking-[0.28em] text-neutral-200 uppercase font-medium"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              OUR OFFICES
            </span>
          </div>

          <div className="border-t border-white/20 pt-8 sm:pt-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-0">
              {offices.map((office, idx) => (
                <div
                  key={office.city}
                  className={`flex items-start gap-3.5 ${
                    idx === 0
                      ? "md:pr-8"
                      : idx === 1
                      ? "md:px-8 md:border-l md:border-white/15"
                      : "md:pl-8 md:border-l md:border-white/15"
                  }`}
                >
                  <MapPin className="w-5 h-5 text-[#00BFFF] shrink-0 mt-1.5" />
                  <div className="flex flex-col">
                    <h2
                      className="text-2xl sm:text-[26px] font-medium text-white mb-1 tracking-tight"
                      style={{ fontFamily: "'Montserrat', sans-serif" }}
                    >
                      {office.city}
                    </h2>
                    <p className="text-sm font-medium text-[#00BFFF] mb-2">
                      {office.entity}
                    </p>
                    <p className="text-xs sm:text-sm text-neutral-300 font-light leading-relaxed mb-4">
                      {office.lines.map((line, lIdx) => (
                        <React.Fragment key={lIdx}>
                          {line}
                          {lIdx < office.lines.length - 1 && <br />}
                        </React.Fragment>
                      ))}
                    </p>

                    <div className="space-y-2 text-xs sm:text-sm">
                      <a
                        href={`mailto:${office.email}`}
                        className="flex items-center gap-2.5 text-neutral-200 hover:text-[#00BFFF] transition-colors font-light"
                      >
                        <Mail className="w-4 h-4 text-[#00BFFF] shrink-0" />
                        <span>{office.email}</span>
                      </a>
                      <a
                        href={`tel:${office.tel}`}
                        className="flex items-center gap-2.5 text-neutral-200 hover:text-[#00BFFF] transition-colors font-light"
                      >
                        <Phone className="w-4 h-4 text-[#00BFFF] shrink-0" />
                        <span>{office.phone}</span>
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
