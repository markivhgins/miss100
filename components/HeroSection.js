"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Calendar, FlaskConical, ShieldCheck, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

const SLIDES = [
  {
    src: "/hero/slide-2.jpg",
    alt: "Senior physician consulting with a patient at Mission 100 Hospital",
    objectPos: "object-center md:object-[70%_25%]",
    caption: "In-Clinic Physician Consultations",
  },
  {
    src: "/hero/slide-4.jpg",
    alt: "Doctor performing a clinical heart and chest examination with a stethoscope",
    objectPos: "object-center",
    caption: "Preventive Cardiology & 12-Lead ECG",
  },
  {
    src: "/hero/slide-3.jpg",
    alt: "Specialist doctor conducting an online video consultation",
    objectPos: "object-center md:object-[60%_20%]",
    caption: "Online OPD & Teleconsultation",
  },
  {
    src: "/hospital-building.jpg",
    alt: "Mission 100 Hospital facility",
    objectPos: "object-center",
    caption: "Mission 100 Multi-Specialty Hospital",
  },
];

const SLIDE_DURATION = 5500;

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, SLIDE_DURATION);
    return () => clearInterval(timer);
  }, [paused]);

  const prevSlide = () => setCurrent((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  const nextSlide = () => setCurrent((prev) => (prev + 1) % SLIDES.length);

  return (
    <section
      className="relative w-full bg-white border-b border-slate-200"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Full-Width Clinical Photography Slideshow */}
      <div className="relative w-full h-[500px] sm:h-[540px] lg:h-[580px] overflow-hidden bg-slate-900 group">
        {SLIDES.map((slide, idx) => {
          const isActive = idx === current;
          return (
            <div
              key={slide.src}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-[1500ms] ease-in-out ${
                isActive ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                priority={idx === 0}
                className={`object-cover ${slide.objectPos} transition-transform duration-[7000ms] ease-out ${
                  isActive ? "scale-100" : "scale-105"
                }`}
                sizes="100vw"
              />
            </div>
          );
        })}

        {/* Directional Scrim for Crisp Text Readability Without Washing Out the Photo */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/60 sm:via-slate-950/50 to-slate-950/15 z-10 pointer-events-none" />

        {/* Editorial Hospital Copy */}
        <div className="relative z-20 max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center">
          <div className="max-w-xl space-y-5">
            <div className="flex items-center gap-3">
              <span className="w-8 h-[2px] bg-emerald-400" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">
                Mission 100 Hospital • Delhi NCR
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-bold text-white tracking-tight leading-[1.1]">
              Preventive Medicine &amp; Specialist Care, Built for a Longer Life.
            </h1>

            <p className="text-slate-200 text-sm sm:text-base lg:text-lg leading-relaxed max-w-lg font-normal">
              Consult experienced MBBS &amp; MD physicians, book doorstep 12-lead ECG and blood diagnostics, and protect your long-term heart and metabolic health.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <Link
                href="/doctor-appointment"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm sm:text-base transition-colors shadow-sm"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Appointment</span>
              </Link>

              <Link
                href="/book-test"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white font-semibold text-sm sm:text-base transition-colors"
              >
                <FlaskConical className="w-4 h-4 text-emerald-300" />
                <span>Book Lab Test / ECG</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Subtle Prev / Next Controls on Hover */}
        <button
          onClick={prevSlide}
          aria-label="Previous slide"
          className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 items-center justify-center rounded-full bg-slate-950/50 hover:bg-slate-950/80 text-white border border-white/20 opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={nextSlide}
          aria-label="Next slide"
          className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 items-center justify-center rounded-full bg-slate-950/50 hover:bg-slate-950/80 text-white border border-white/20 opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Bottom Slide Caption & Minimalist Indicators */}
        <div className="absolute bottom-5 left-0 right-0 z-30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
            <p className="text-xs font-medium text-slate-300 tracking-wide">
              <span className="text-emerald-400 font-semibold mr-2">
                0{current + 1} / 0{SLIDES.length}
              </span>
              {SLIDES[current].caption}
            </p>

            <div className="flex items-center gap-2">
              {SLIDES.map((slide, idx) => (
                <button
                  key={slide.src}
                  onClick={() => setCurrent(idx)}
                  aria-label={`Show ${slide.caption}`}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    idx === current ? "w-8 bg-emerald-400" : "w-2.5 bg-white/40 hover:bg-white/70"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Grounded Hospital Quick-Access Bar */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200">
          <Link
            href="/doctor-appointment"
            className="flex items-center justify-between px-6 py-4 hover:bg-slate-50 transition-colors group"
          >
            <div className="flex items-center gap-3.5">
              <Calendar className="w-5 h-5 text-green-700 shrink-0" />
              <div>
                <p className="text-sm font-bold text-slate-900">Consult a Doctor</p>
                <p className="text-xs text-slate-500">In-clinic OPD &amp; video appointments</p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-green-700 group-hover:translate-x-0.5 transition-all" />
          </Link>

          <Link
            href="/book-test"
            className="flex items-center justify-between px-6 py-4 hover:bg-slate-50 transition-colors group"
          >
            <div className="flex items-center gap-3.5">
              <FlaskConical className="w-5 h-5 text-green-700 shrink-0" />
              <div>
                <p className="text-sm font-bold text-slate-900">Diagnostics &amp; ECG</p>
                <p className="text-xs text-slate-500">Home blood collection &amp; cardiac screening</p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-green-700 group-hover:translate-x-0.5 transition-all" />
          </Link>

          <Link
            href="/memberships"
            className="flex items-center justify-between px-6 py-4 hover:bg-slate-50 transition-colors group"
          >
            <div className="flex items-center gap-3.5">
              <ShieldCheck className="w-5 h-5 text-green-700 shrink-0" />
              <div>
                <p className="text-sm font-bold text-slate-900">Annual Health Plans</p>
                <p className="text-xs text-slate-500">Preventive care for individuals &amp; families</p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-green-700 group-hover:translate-x-0.5 transition-all" />
          </Link>
        </div>
      </div>
    </section>
  );
}
