import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Calendar, Stethoscope, ShieldCheck, Clock, ArrowRight, FlaskConical } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative w-full bg-gradient-to-b from-[#f3f8f6] to-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Clear Clinical Copy & Direct Actions */}
          <div className="lg:col-span-6 flex flex-col items-start text-left space-y-5">
            <p className="text-xs sm:text-sm font-bold uppercase tracking-wider text-green-700">
              Mission 100 Hospital • Delhi NCR &amp; Online OPD
            </p>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
              Trusted Clinical Care &amp; Preventive Medicine for a{" "}
              <span className="text-green-700">Healthier Century.</span>
            </h1>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-xl">
              Consult experienced MBBS &amp; MD physicians, schedule at-home 12-lead ECG and diagnostic screenings, and get evidence-based care for heart, metabolic, and long-term health.
            </p>

            {/* Primary Hospital CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto pt-2">
              <Link
                href="/doctor-appointment"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-green-700 hover:bg-green-800 text-white font-semibold text-sm sm:text-base shadow-sm transition-colors"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Doctor Appointment</span>
              </Link>

              <Link
                href="/book-test"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-white hover:bg-slate-50 border border-slate-300 hover:border-green-700 text-slate-800 font-semibold text-sm sm:text-base transition-colors"
              >
                <FlaskConical className="w-4 h-4 text-green-700" />
                <span>Book Diagnostic Test</span>
              </Link>
            </div>

            {/* Secondary text link */}
            <div className="pt-1">
              <Link
                href="/memberships"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-green-700 hover:text-green-800 hover:underline"
              >
                <span>View Annual Health &amp; Preventive Membership Plans</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Clean Clinical Trust Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-5 mt-2 border-t border-slate-200 w-full">
              <div className="flex items-center gap-2.5 text-slate-700">
                <Stethoscope className="w-5 h-5 text-green-700 shrink-0" />
                <span className="text-xs sm:text-sm font-medium">Verified Specialists</span>
              </div>
              <div className="flex items-center gap-2.5 text-slate-700">
                <Clock className="w-5 h-5 text-green-700 shrink-0" />
                <span className="text-xs sm:text-sm font-medium">Same-Day OPD &amp; Video</span>
              </div>
              <div className="flex items-center gap-2.5 text-slate-700">
                <ShieldCheck className="w-5 h-5 text-green-700 shrink-0" />
                <span className="text-xs sm:text-sm font-medium">At-Home Lab &amp; ECG</span>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Hospital Consultation Photo */}
          <div className="lg:col-span-6">
            <div className="relative w-full aspect-[4/3] sm:aspect-[5/4] lg:aspect-[4/3] rounded-2xl overflow-hidden border border-slate-200 shadow-md bg-slate-100">
              <Image
                src="/cardiac-banner.png"
                alt="Doctor reviewing diagnostic scans with a patient at Mission 100 Hospital"
                fill
                priority
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 600px"
              />
            </div>
            <div className="mt-3 flex items-center justify-between text-xs text-slate-500 px-1">
              <span>Comprehensive Cardiac, Diagnostic &amp; Primary Care</span>
              <Link href="/about" className="font-semibold text-green-700 hover:underline">
                About our hospital &rarr;
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
