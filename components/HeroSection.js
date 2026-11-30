"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const clinicalSlides = [
  {
    id: "doctors",
    title: "Senior Medical Specialists",
    subtitle: "MBBS, MD Clinical Physicians & Cardiologists",
    image: "/doctor-hero.jpg",
    alt: "Mission 100 Hospital Medical Specialists",
    badge: "Verified Hospital Faculty",
    stat: "30+ Specialties Available",
  },
  {
    id: "spotlight",
    title: "Doctor Spotlight: Cardiology & Care",
    subtitle: "Dedicated to Safe, Compassionate & High-Quality Healthcare",
    image: "/doctor-spotlight-banner.jpg",
    alt: "Doctor Spotlight - Cardiology & Critical Care",
    badge: "Specialist Spotlight",
    stat: "Safe & Evidence-Based",
  },
  {
    id: "consultation",
    title: "Clinical Consultation & Diagnostics",
    subtitle: "Real-time 12-Lead ECG & Diagnostic Monitoring",
    image: "/cardiac-banner.png",
    alt: "Doctor Patient Clinical Consultation and Diagnostics",
    badge: "Preventive Cardiology",
    stat: "Early Cardiac Risk Detection",
  },
  {
    id: "team",
    title: "Multi-Disciplinary Clinical Team",
    subtitle: "Comprehensive In-Person & Telemedicine Support",
    image: "/hero-slide-3.png",
    alt: "Mission 100 Hospital Medical Staff",
    badge: "Hospital Care Team",
    stat: "24/7 Clinical Support",
  },
];

export default function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const currentSlide = clinicalSlides[activeSlide];

  return (
    <section className="relative w-full bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-white overflow-hidden border-b border-slate-800">
      {/* Decorative Hospital Ambient Glow & Grid Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Main Container */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* LEFT COLUMN: Hospital Authority, Headline & Medical CTAs (7 cols) */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6">
            
            {/* Top Clinical Authority Badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm font-semibold shadow-inner">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
              <span>Multi-Specialty Hospital & Preventive Healthcare</span>
              <span className="hidden sm:inline text-slate-500">|</span>
              <span className="hidden sm:inline text-emerald-400/90 font-medium">OPD & Telemedicine Active</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-2">
              <p className="text-xs sm:text-sm md:text-base font-bold uppercase tracking-[0.25em] text-emerald-400">
                Live 100 Years • Live 100% Better
              </p>
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.08] text-white">
                World-Class Clinical Care &{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400">
                  Preventive Medicine
                </span>
              </h1>
            </div>

            {/* Subtitle / Value Proposition */}
            <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed font-normal">
              Transitioning healthcare from reactive sick-care to proactive longevity. 
              Consult top verified medical specialists, access early 12-lead ECG cardiac screening, 
              at-home diagnostic tests, and evidence-based clinical protocols designed to protect your vital organs.
            </p>

            {/* High-Impact Clinical Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto pt-2">
              <Link
                href="/doctor-appointment"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-bold text-base shadow-lg shadow-emerald-500/25 transition-all duration-200 active:scale-95 group"
              >
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span>Book Doctor Consultation</span>
                <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                </svg>
              </Link>

              <Link
                href="/book-test"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-slate-800/90 hover:bg-slate-800 border border-slate-700 text-slate-100 font-bold text-base shadow-sm hover:border-emerald-500/50 transition-all duration-200 active:scale-95"
              >
                <svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
                <span>Book Diagnostic Tests</span>
              </Link>

              <Link
                href="/memberships"
                className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl text-emerald-300 hover:text-white font-semibold text-sm hover:bg-slate-800/50 transition-colors"
              >
                <span>Explore Memberships</span>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
            </div>

            {/* Clinical Trust Stats Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-slate-800/80 w-full">
              <div className="text-left">
                <p className="text-xl sm:text-2xl font-black text-white">500+</p>
                <p className="text-xs text-slate-400 font-medium">Verified Doctors</p>
              </div>
              <div className="text-left">
                <p className="text-xl sm:text-2xl font-black text-emerald-400">30+</p>
                <p className="text-xs text-slate-400 font-medium">Medical Specialties</p>
              </div>
              <div className="text-left">
                <p className="text-xl sm:text-2xl font-black text-white">24/7</p>
                <p className="text-xs text-slate-400 font-medium">OPD & Teleconsult</p>
              </div>
              <div className="text-left">
                <p className="text-xl sm:text-2xl font-black text-teal-400">10k+</p>
                <p className="text-xs text-slate-400 font-medium">Patients Cared For</p>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: Interactive Doctor & Medical Showcase (5 cols) */}
          <div className="lg:col-span-5 flex flex-col items-center">
            
            {/* The Main Medical Frame */}
            <div className="relative w-full max-w-md lg:max-w-none bg-gradient-to-b from-slate-800 to-slate-900 border border-slate-700/80 rounded-3xl p-3 sm:p-4 shadow-2xl shadow-emerald-950/40">
              
              {/* Doctor Visual Container */}
              <div className="relative w-full h-[360px] sm:h-[420px] md:h-[460px] rounded-2xl overflow-hidden bg-slate-950">
                <Image
                  src={currentSlide.image}
                  alt={currentSlide.alt}
                  fill
                  priority
                  className="object-cover object-top transition-all duration-500 hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 500px"
                />

                {/* Subtle gradient vignette to blend with dark card */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent pointer-events-none" />

                {/* Floating Badge Top-Right */}
                <div className="absolute top-3 right-3 bg-slate-900/90 backdrop-blur-md border border-emerald-500/30 text-emerald-300 text-xs px-3 py-1.5 rounded-full font-bold flex items-center gap-1.5 shadow-lg">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  {currentSlide.badge}
                </div>

                {/* Bottom Overlay: Doctor Title & Stat */}
                <div className="absolute bottom-3 left-3 right-3 bg-slate-900/95 backdrop-blur-md border border-slate-700/80 rounded-xl p-3.5 shadow-xl">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <h3 className="text-sm sm:text-base font-bold text-white line-clamp-1">
                        {currentSlide.title}
                      </h3>
                      <p className="text-xs text-emerald-400 font-medium line-clamp-1">
                        {currentSlide.subtitle}
                      </p>
                    </div>
                    <span className="hidden sm:inline-block text-[11px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-1 rounded-md shrink-0">
                      {currentSlide.stat}
                    </span>
                  </div>
                </div>
              </div>

              {/* Selector Tabs Under Image to Switch Clinical Perspectives */}
              <div className="grid grid-cols-4 gap-1.5 mt-3 pt-2 border-t border-slate-700/60">
                {clinicalSlides.map((slide, idx) => (
                  <button
                    key={slide.id}
                    onClick={() => setActiveSlide(idx)}
                    className={`text-[11px] font-semibold py-2 px-1 rounded-lg transition-all text-center truncate ${
                      activeSlide === idx
                        ? "bg-emerald-500 text-white shadow-md font-bold"
                        : "bg-slate-800/80 text-slate-400 hover:text-white hover:bg-slate-700"
                    }`}
                  >
                    {idx === 0 && "🩺 Specialists"}
                    {idx === 1 && "🌟 Spotlight"}
                    {idx === 2 && "🫀 Diagnostics"}
                    {idx === 3 && "🏥 Care Team"}
                  </button>
                ))}
              </div>

            </div>

          </div>

        </div>

        {/* ═══ FAST-ACTION CLINICAL SERVICES TRAY (Directly below hero) ═══ */}
        <div className="mt-10 pt-8 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          <Link
            href="/doctor-appointment"
            className="flex items-center gap-3.5 p-4 rounded-2xl bg-slate-800/60 hover:bg-slate-800 border border-slate-700/70 hover:border-emerald-500/50 transition-all duration-200 group"
          >
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center shrink-0 group-hover:bg-emerald-500/20 transition-colors">
              <svg className="w-6 h-6 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <div>
              <h4 className="text-sm font-bold text-white group-hover:text-emerald-300 transition-colors">
                Specialist Consultation
              </h4>
              <p className="text-xs text-slate-400">General Physicians, Cardiologists & OPD</p>
            </div>
          </Link>

          <Link
            href="/services/heart-attack-prevention"
            className="flex items-center gap-3.5 p-4 rounded-2xl bg-slate-800/60 hover:bg-slate-800 border border-slate-700/70 hover:border-emerald-500/50 transition-all duration-200 group"
          >
            <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center justify-center shrink-0 group-hover:bg-red-500/20 transition-colors">
              <svg className="w-6 h-6 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <div>
              <h4 className="text-sm font-bold text-white group-hover:text-red-300 transition-colors">
                Heart Attack Prevention
              </h4>
              <p className="text-xs text-slate-400">12-Lead ECG & Early Cardiac Risk Detection</p>
            </div>
          </Link>

          <Link
            href="/book-test"
            className="flex items-center gap-3.5 p-4 rounded-2xl bg-slate-800/60 hover:bg-slate-800 border border-slate-700/70 hover:border-emerald-500/50 transition-all duration-200 group"
          >
            <div className="w-12 h-12 rounded-xl bg-teal-500/10 border border-teal-500/30 flex items-center justify-center shrink-0 group-hover:bg-teal-500/20 transition-colors">
              <svg className="w-6 h-6 text-teal-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
              </svg>
            </div>
            <div>
              <h4 className="text-sm font-bold text-white group-hover:text-teal-300 transition-colors">
                Diagnostic Pathology
              </h4>
              <p className="text-xs text-slate-400">At-Home Sample Collection & Rapid Reports</p>
            </div>
          </Link>

          <Link
            href="/memberships"
            className="flex items-center gap-3.5 p-4 rounded-2xl bg-slate-800/60 hover:bg-slate-800 border border-slate-700/70 hover:border-emerald-500/50 transition-all duration-200 group"
          >
            <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center shrink-0 group-hover:bg-cyan-500/20 transition-colors">
              <svg className="w-6 h-6 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <div>
              <h4 className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors">
                Longevity Membership
              </h4>
              <p className="text-xs text-slate-400">Annual Preventive Health & Doctor Access</p>
            </div>
          </Link>

        </div>

      </div>
    </section>
  );
}
