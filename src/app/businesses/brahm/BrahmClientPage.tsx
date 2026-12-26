"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/navigation/Navbar";
import { useTranslation } from "@/i18n/LanguageContext";
import {
  Rocket,
  Shield,
  Orbit,
  Atom,
  Zap,
  Droplets,
  ArrowRight,
  ArrowDownRight,
  Volume2,
  VolumeX,
  ExternalLink,
} from "lucide-react";

export default function BrahmClientPage() {
  const { t, languageConfig, dir } = useTranslation();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);

  const toggleAudio = () => {
    if (!videoRef.current) return;
    const nextMuted = !isMuted;
    videoRef.current.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted && videoRef.current.paused) {
      videoRef.current.play().catch(() => {});
    }
  };

  const aerospaceIcons = [
    <Orbit key="uav" className="w-6 h-6 stroke-[1.5] text-[#38bdf8]" />,
    <Shield key="defence" className="w-6 h-6 stroke-[1.5] text-[#38bdf8]" />,
    <Rocket key="propulsion" className="w-6 h-6 stroke-[1.5] text-[#38bdf8]" />,
  ];

  const energyIcons = [
    <Droplets key="hydrogen" className="w-6 h-6 stroke-[1.5] text-[#38bdf8]" />,
    <Atom key="thorium" className="w-6 h-6 stroke-[1.5] text-[#38bdf8]" />,
    <Zap key="fuelcell" className="w-6 h-6 stroke-[1.5] text-[#38bdf8]" />,
  ];

  return (
    <div
      dir={dir}
      className="relative min-h-screen bg-black text-white selection:bg-cyan-500/30 selection:text-white select-none"
      style={languageConfig.fontFamily ? { fontFamily: languageConfig.fontFamily } : undefined}
    >
      {/* Fixed Diagonal Milky Way Starfield Background */}
      <div className="fixed inset-0 w-full h-full pointer-events-none z-0 overflow-hidden">
        <Image
          src="/starfield.png"
          alt="Diagonal Milky Way Starfield"
          fill
          priority
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/45 to-black/80" />
      </div>

      {/* Global Navigation Bar */}
      <Navbar currentPath="/businesses/brahm" />

      <main className="relative z-10 pt-32 sm:pt-40 md:pt-44 pb-16 px-6 sm:px-10 md:px-14 lg:px-20 xl:px-24 max-w-[1580px] mx-auto w-full">
        {/* ========================================================================= */}
        {/* HERO SECTION: BRAHM BRAND LOCKUP & UNIFIED MISSION                        */}
        {/* ========================================================================= */}
        <section className="pb-20 sm:pb-28 border-b border-white/10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Logo, Headline, Description & Anchor Pills */}
            <div className="lg:col-span-5">
              {/* Eyebrow */}
              <div className="flex items-center gap-2.5 mb-6 sm:mb-8">
                <span className="w-6 h-[2px] bg-[#38bdf8] rounded-full shadow-[0_0_12px_#38bdf8]" />
                <span
                  className="text-[11px] sm:text-xs md:text-sm tracking-[0.32em] text-[#38bdf8] uppercase font-semibold"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  {t.brahm.eyebrow}
                </span>
              </div>

              {/* Official BRAHMANTIC® Chrome Logo Lockup */}
              <div className="relative w-full max-w-[340px] sm:max-w-[480px] md:max-w-[580px] aspect-[1830/399] mb-8 sm:mb-10">
                <div className="absolute -inset-4 bg-[#00BFFF]/10 rounded-full blur-3xl pointer-events-none" />
                <Image
                  src="/brands/brahm/brahmantic_logo.png"
                  alt="BRAHMANTIC® — Explore Better"
                  fill
                  priority
                  sizes="(max-width: 640px) 340px, (max-width: 1024px) 480px, 580px"
                  className="object-contain object-left drop-shadow-[0_10px_35px_rgba(0,191,255,0.22)]"
                />
              </div>

              {/* Unified Headline */}
              <h1
                className="text-3xl sm:text-4xl md:text-5xl lg:text-[52px] xl:text-6xl text-white font-light leading-[1.12] tracking-tight drop-shadow-[0_2px_20px_rgba(0,0,0,0.9)]"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {t.brahm.heroTitle}
              </h1>

              {/* Unified Description */}
              <p className="mt-5 sm:mt-6 text-base sm:text-lg md:text-xl text-neutral-300 font-light max-w-2xl leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
                {t.brahm.heroDesc}
              </p>

              {/* Quick Wing Anchor Pills */}
              <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-3.5 sm:gap-4">
                <a
                  href="https://www.brahmantic.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full border border-[#38bdf8] bg-[#38bdf8]/15 hover:bg-[#38bdf8]/25 text-xs sm:text-sm text-white font-medium tracking-wide transition-all duration-300 group shadow-[0_0_20px_rgba(56,189,248,0.25)]"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  <span>Visit brahmantic.com</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#38bdf8] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <a
                  href="#aerospace-defence"
                  className="inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full border border-[#38bdf8]/60 hover:border-[#38bdf8] bg-black/40 hover:bg-[#38bdf8]/10 text-xs sm:text-sm text-white font-light tracking-wide transition-all duration-300 group shadow-lg shadow-black/70"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  <span>{t.brahm.exploreAerospace}</span>
                  <ArrowDownRight className="w-3.5 h-3.5 text-[#38bdf8] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </a>

                <a
                  href="#clean-energy"
                  className="inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full border border-white/25 hover:border-[#38bdf8] bg-black/40 hover:bg-[#38bdf8]/10 text-xs sm:text-sm text-neutral-200 hover:text-white font-light tracking-wide transition-all duration-300 group shadow-lg shadow-black/70"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  <span>{t.brahm.exploreEnergy}</span>
                  <ArrowDownRight className="w-3.5 h-3.5 text-[#38bdf8] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </a>
              </div>
            </div>

            {/* Right Column: BRAHM Hero Video (Larger + Audio Toggle) */}
            <div className="lg:col-span-7 relative flex items-center justify-center">
              <div className="relative w-full aspect-video rounded-3xl overflow-hidden border border-[#38bdf8]/30 bg-black/60 shadow-[0_20px_70px_rgba(0,0,0,0.95)]">
                <div className="absolute -inset-6 bg-[#00BFFF]/10 rounded-full blur-3xl pointer-events-none" />
                <video
                  ref={videoRef}
                  src="/brands/brahm/brahm_hero.mp4"
                  autoPlay
                  loop
                  muted={isMuted}
                  playsInline
                  controls={false}
                  preload="auto"
                  disablePictureInPicture
                  disableRemotePlayback
                  onClick={toggleAudio}
                  className="w-full h-full object-cover cursor-pointer"
                />
                <button
                  type="button"
                  onClick={toggleAudio}
                  aria-label={isMuted ? "Unmute video" : "Mute video"}
                  className="absolute bottom-4 right-4 z-20 inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-black/70 hover:bg-black/90 border border-white/20 hover:border-[#38bdf8]/70 text-xs text-white backdrop-blur-md transition-all cursor-pointer shadow-lg"
                >
                  {isMuted ? (
                    <>
                      <VolumeX className="w-4 h-4 text-[#38bdf8]" />
                      <span>Sound Off</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-4 h-4 text-[#38bdf8]" />
                      <span>Sound On</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* WING 01: AEROSPACE, SPACE & DEFENCE                                       */}
        {/* ========================================================================= */}
        <section
          id="aerospace-defence"
          className="py-20 sm:py-28 border-b border-white/10 scroll-mt-24"
        >
          <div className="max-w-4xl mb-14 sm:mb-18">
            <div className="flex items-center gap-2.5 mb-4">
              <span className="w-5 h-[2px] bg-[#38bdf8] rounded-full shadow-[0_0_10px_#38bdf8]" />
              <span
                className="text-xs sm:text-sm tracking-[0.3em] text-[#38bdf8] uppercase font-mono"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {t.brahm.aerospaceSectionBadge}
              </span>
            </div>

            <h2
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white font-light leading-[1.1] tracking-tight drop-shadow-[0_2px_20px_rgba(0,0,0,0.9)]"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              {t.aerospace.title}
            </h2>

            <p className="mt-5 text-base sm:text-lg text-neutral-300 font-light max-w-2xl leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
              {t.aerospace.desc}
            </p>
          </div>

          {/* 3 Aerospace & Defence Pillars - Frameless Open Layout */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-14">
            {t.aerospace.pillars.map((pillar, idx) => (
              <div key={idx} className="flex flex-col">
                <div className="w-12 h-12 rounded-full border border-[#38bdf8]/40 flex items-center justify-center mb-5 text-[#38bdf8]">
                  {aerospaceIcons[idx % aerospaceIcons.length]}
                </div>
                <span className="text-xs font-mono tracking-[0.25em] text-[#38bdf8] uppercase mb-2.5">
                  {pillar.tag}
                </span>
                <h3
                  className="text-2xl sm:text-3xl text-white font-light tracking-tight mb-2.5 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  {pillar.title}
                </h3>
                <p className="text-sm text-neutral-400 font-light leading-relaxed drop-shadow-[0_1px_8px_rgba(0,0,0,0.9)]">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ========================================================================= */}
        {/* WING 02: NEXT-GENERATION CLEAN ENERGY                                     */}
        {/* ========================================================================= */}
        <section id="clean-energy" className="pt-20 sm:pt-28 pb-12 scroll-mt-24">
          <div className="max-w-4xl mb-14 sm:mb-18">
            <div className="flex items-center gap-2.5 mb-4">
              <span className="w-5 h-[2px] bg-[#38bdf8] rounded-full shadow-[0_0_10px_#38bdf8]" />
              <span
                className="text-xs sm:text-sm tracking-[0.3em] text-[#38bdf8] uppercase font-mono"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {t.brahm.energySectionBadge}
              </span>
            </div>

            <h2
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white font-light leading-[1.1] tracking-tight drop-shadow-[0_2px_20px_rgba(0,0,0,0.9)]"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              {t.energy.titleLine1}{" "}
              <span className="text-[#38bdf8] drop-shadow-[0_0_25px_rgba(56,189,248,0.45)]">
                {t.energy.titleLine2}
              </span>
            </h2>

            <p
              className="mt-3.5 text-base sm:text-lg md:text-xl text-[#38bdf8] font-normal tracking-wide drop-shadow-[0_0_20px_rgba(56,189,248,0.35)]"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              {t.energy.subtitle}
            </p>

            <p className="mt-5 text-base sm:text-lg text-neutral-300 font-light max-w-2xl leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
              {t.energy.desc}
            </p>
          </div>

          {/* 3 Clean Energy Pillars - Frameless Open Layout */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-14">
            {t.energy.pillars.map((pillar, idx) => (
              <div key={idx} className="flex flex-col">
                <div className="w-12 h-12 rounded-full border border-[#38bdf8]/40 flex items-center justify-center mb-5 text-[#38bdf8]">
                  {energyIcons[idx % energyIcons.length]}
                </div>
                <span className="text-xs font-mono tracking-[0.25em] text-[#38bdf8] uppercase mb-2.5">
                  {pillar.tag}
                </span>
                <h3
                  className="text-2xl sm:text-3xl text-white font-light tracking-tight mb-2.5 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  {pillar.title}
                </h3>
                <p className="text-sm text-neutral-400 font-light leading-relaxed drop-shadow-[0_1px_8px_rgba(0,0,0,0.9)]">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Research Vision & Collaboration CTA */}
          <div className="mt-20 pt-10 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <span
              className="text-xs sm:text-sm tracking-[0.35em] text-[#38bdf8] uppercase font-medium drop-shadow-[0_0_12px_rgba(56,189,248,0.5)]"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              {t.energy.visionTag}
            </span>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full border border-[#38bdf8]/60 hover:border-[#38bdf8] bg-black/40 hover:bg-[#38bdf8]/10 text-xs sm:text-sm text-white font-light tracking-wide transition-all duration-300 group"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              <span>{t.common.getInTouch}</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#38bdf8] transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </section>
      </main>

      {/* Footer - Minimalist Boxless */}
      <footer className="relative z-10 w-full py-12 px-6 sm:px-10 md:px-14 lg:px-20 border-t border-white/10 max-w-[1580px] mx-auto flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-500 gap-4">
        <div>{t.brahm.footerCopyright}</div>
        <div className="flex items-center flex-wrap justify-center gap-6">
          <Link href="/" className="text-neutral-400 hover:text-white transition-colors">
            {t.common.returnHome}
          </Link>
          <span className="text-neutral-700">•</span>
          <Link href="/team" className="text-neutral-400 hover:text-white transition-colors">
            {t.nav.ourTeam}
          </Link>
          <span className="text-neutral-700">•</span>
          <Link href="/businesses/fmcg" className="text-neutral-400 hover:text-white transition-colors">
            {t.nav.fmcg}
          </Link>
          <span className="text-neutral-700">•</span>
          <Link href="/contact" className="text-neutral-400 hover:text-white transition-colors">
            {t.common.getInTouch}
          </Link>
        </div>
      </footer>
    </div>
  );
}

