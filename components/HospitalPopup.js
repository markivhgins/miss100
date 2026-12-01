'use client'; // Required in Next.js App Router for state and useEffect

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { event } from '@/app/lib/gtag';

export default function HospitalPopup() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Check window property so it only shows once per client session, resetting on reload
    const hasSeenPopup = window.hasSeenPopupInThisTab;
    
    if (!hasSeenPopup) {
      setIsOpen(true);
    }
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        closePopup();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const closePopup = () => {
    setIsOpen(false);
    window.hasSeenPopupInThisTab = true;
    window.dispatchEvent(new Event('hospital_popup_closed'));
  };

  const handleCtaClick = () => {
    event('hospital_popup_click', { target_destination: '/test/heart-checkup-at-home' });
    closePopup();
  };

  if (!isOpen) return null;

  return (  
    <div
      onClick={closePopup}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl max-h-[90vh] transform transition-all flex flex-col gap-3"
      >
        {/* Top Right Close 'X' Button - always visible inside viewport */}
        <button 
          onClick={closePopup}
          className="absolute top-3 right-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-gray-700 hover:bg-gray-200 hover:text-gray-900 text-2xl font-bold shadow-lg transition-colors"
          aria-label="Close popup"
        >
          &times;
        </button>

        {/* Image Container */}
        <div className="w-full bg-white rounded-xl overflow-hidden shadow-2xl">
          {/* DESKTOP / LAPTOP IMAGE */}
          <img 
            src="/popup-image/popup11.png" 
            alt="Mission 100 Hospital Free Health Checkup" 
            className="hidden md:block w-full max-h-[70vh] object-contain mx-auto"
          />

          {/* MOBILE / TABLET IMAGE */}
          <img 
            src="/popup-image/popup22.png" 
            alt="Mission 100 Hospital Free Health Checkup - Mobile" 
            className="block md:hidden w-full max-h-[70vh] object-contain mx-auto"
          />
        </div>

        {/* CTA Button Section (Now Transparent) */}
        <div className="w-full flex justify-center">
          <Link 
            href="/test/heart-checkup-at-home"
            onClick={handleCtaClick}
            className="flex w-full md:w-3/4 items-center justify-center rounded-lg bg-green-600 py-2.5 px-4 text-center text-base sm:text-lg font-bold text-white shadow-[0_0_20px_rgba(37,99,235,0.4)] transition-all duration-200 hover:bg-green-700 hover:scale-[1.02] active:scale-95 uppercase tracking-wide border-2 border-green-700"
          >
            Book Heart Prevention Test
          </Link>
        </div>
        
      </div>
    </div>
  );
}