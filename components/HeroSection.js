"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Phone, Calendar, FlaskConical, UserRoundSearch } from "lucide-react";

const SLIDES = [
  {
    src: "/doctor-hero.jpg",
    alt: "Senior doctors at Mission 100 Hospital",
    objectPos: "object-top md:object-right-top",
    tag: "OPD & Teleconsultation",
    title: "Experienced Doctors.\nDedicated Clinical Care.",
    description:
      "Consult MBBS & MD physicians across General Medicine, Cardiology, and Preventive Health—in person or online.",
    ctaLabel: "Book an Appointment",
    ctaHref: "/doctor-appointment",
  },
  {
    src: "/cardiac-banner.png",
    alt: "Doctor reviewing diagnostic scans with a patient",
    objectPos: "object-center",
    tag: "Preventive Cardiology",
    title: "Early Cardiac Screening &\n12-Lead ECG at Home",
    description:
      "Detect cardiovascular risks early with doorstep ECG testing, physician review, and tailored heart protection plans.",
    ctaLabel: "Book Heart Checkup",
    ctaHref: "/services/heart-attack-prevention",
  },
  {
    src: "/doctor-hero-consultation.jpg",
    alt: "Specialist doctor in hospital corridor",
    objectPos: "object-top",
    tag: "Diagnostics & Pathology",
    title: "Accurate Lab Testing\nFrom Home or Clinic",
    description:
      "Full-body checkups, metabolic panels, and blood tests with home sample collection and fast digital reports.",
    ctaLabel: "Book Diagnostic Test",
    ctaHref: "/book-test",
  },
  {
    src: "/hospital-building.jpg",
    alt: "Mission 100 Hospital building",
    objectPos: "object-center",
    tag: "Mission 100 Hospital",
    title: "Preventive Healthcare\nFor Every Generation",
    description:
      "Structured annual care plans for individuals, families, and corporate teams focused on long-term health.",
    ctaLabel: "View Health Plans",
    ctaHref: "/memberships",
  },
];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [paused]);

  const prevSlide = () => setCurrent((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  const nextSlide = () => setCurrent((prev) => (prev + 1) % SLIDES.length);

  const active = SLIDES[current];

  return (
    <section
      className="relative w-full bg-white border-b border-slate-200"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Full-Width Hospital Banner Slideshow */}
      <div className="relative w-full h-[460px] sm:h-[500px] lg:h-[540px] overflow-hidden bg-slate-100 group">
        {/* Background Slides with Gradual Crossfade */}
        {SLIDES.map((slide, idx) => {
          const isActive = idx === current;
          return (
            <div
              key={slide.src}
              className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
                isActive ? "opacity-100 scale-100 z-0" : "opacity-0 scale-[1.03] -z-10"
              }`}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                priority={idx === 0}
                className={`object-cover ${slide.objectPos}`}
                sizes="100vw"
              />
            </div>
          );
        })}

        {/* Clean Clinical Scrim for Text Legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 sm:via-white/80 to-white/10 md:to-transparent z-10 pointer-events-none" />

        {/* Foreground Content */}
        <div className="relative z-20 max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center">
          <div className="max-w-xl space-y-4 sm:space-y-5">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-green-700 border-b-2 border-green-700 pb-1">
              {active.tag}
            </span>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight whitespace-pre-line">
              {active.title}
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-slate-700 leading-relaxed max-w-lg">
              {active.description}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                href={active.ctaHref}
                className="inline-flex items-center justify-center px-6 py-3 rounded bg-green-700 hover:bg-green-800 text-white font-semibold text-sm sm:text-base transition-colors"
              >
                {active.ctaLabel}
              </Link>
              <a
                href="tel:+919220620209"
                className="inline-flex items-center gap-2 px-5 py-3 rounded bg-white/90 hover:bg-white border border-slate-300 text-slate-800 font-semibold text-sm sm:text-base transition-colors"
              >
                <Phone className="w-4 h-4 text-green-700" />
                <span>+91 92206 20209</span>
              </a>
            </div>
          </div>
        </div>

        {/* Subtle Prev / Next Arrows */}
        <button
          onClick={prevSlide}
          aria-label="Previous slide"
          className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 items-center justify-center rounded-full bg-white/80 hover:bg-white text-slate-800 border border-slate-200 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={nextSlide}
          aria-label="Next slide"
          className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 items-center justify-center rounded-full bg-white/80 hover:bg-white text-slate-800 border border-slate-200 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-5 left-0 right-0 z-30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2">
            {SLIDES.map((slide, idx) => (
              <button
                key={slide.src}
                onClick={() => setCurrent(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  idx === current ? "w-8 bg-green-700" : "w-3 bg-slate-400/60 hover:bg-slate-600"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Hospital Quick-Utility Bar (Standard Hospital Website Strip) */}
      <div className="bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
          <Link
            href="/doctor-appointment"
            className="flex items-center gap-3.5 px-6 py-4 hover:bg-white transition-colors"
          >
            <Calendar className="w-5 h-5 text-green-700 shrink-0" />
            <div>
              <p className="text-sm font-bold text-slate-900">Book Appointment</p>
              <p className="text-xs text-slate-500">In-clinic &amp; video consultations</p>
            </div>
          </Link>

          <Link
            href="/book-test"
            className="flex items-center gap-3.5 px-6 py-4 hover:bg-white transition-colors"
          >
            <FlaskConical className="w-5 h-5 text-green-700 shrink-0" />
            <div>
              <p className="text-sm font-bold text-slate-900">Diagnostic Tests</p>
              <p className="text-xs text-slate-500">Home sample collection &amp; ECG</p>
            </div>
          </Link>

          <Link
            href="/find-a-test"
            className="flex items-center gap-3.5 px-6 py-4 hover:bg-white transition-colors"
          >
            <UserRoundSearch className="w-5 h-5 text-green-700 shrink-0" />
            <div>
              <p className="text-sm font-bold text-slate-900">Find a Health Package</p>
              <p className="text-xs text-slate-500">Preventive &amp; cardiac checkups</p>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
