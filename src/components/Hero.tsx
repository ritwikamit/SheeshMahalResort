import React, { useRef, useEffect, useState } from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { WeddingDeskCircleBadge } from './WeddingDeskCircleBadge.tsx';
import { WhatsAppIcon } from './WhatsAppIcon.tsx';
import { RESORT_CONTACT } from '../data/resortData.ts';

interface HeroProps {
  onExploreClick: () => void;
  onOpenInquiry: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreClick, onOpenInquiry }) => {
  const heroSectionRef = useRef<HTMLElement>(null);
  const bgVideoRef = useRef<HTMLVideoElement>(null);
  const [loadDeferredVideo, setLoadDeferredVideo] = useState(false);

  const [enquiry, setEnquiry] = useState({
    name: '',
    phone: '',
    eventDate: '2026-12-10',
    guestCount: '500 - 800 Guests',
    eventType: 'Grand Royal Wedding & Reception',
  });

  // Defer video payload until after initial LCP paint
  useEffect(() => {
    const startVideo = () => setLoadDeferredVideo(true);
    if ('requestIdleCallback' in window) {
      const id = (window as any).requestIdleCallback(startVideo, { timeout: 1200 });
      return () => (window as any).cancelIdleCallback(id);
    }
    const timer = setTimeout(startVideo, 800);
    return () => clearTimeout(timer);
  }, []);

  // Play background video only when hero section is in viewport
  useEffect(() => {
    if (!loadDeferredVideo) return;
    const bg = bgVideoRef.current;
    if (!bg) return;

    const playSafe = () => {
      bg.playsInline = true;
      if (bg.paused) bg.play().catch(() => {});
    };
    const pauseSafe = () => {
      if (!bg.paused) bg.pause();
    };

    if (heroSectionRef.current && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) playSafe();
            else pauseSafe();
          });
        },
        { threshold: 0.1 }
      );
      observer.observe(heroSectionRef.current);
      return () => observer.disconnect();
    }
    playSafe();
  }, [loadDeferredVideo]);

  const handleHeroWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      '*WEDDING DATE ENQUIRY — SHEESH MAHAL RESORT*',
      `• *Name:* ${enquiry.name.trim() || 'Guest'}`,
      `• *Phone:* ${enquiry.phone.trim() || 'Not provided'}`,
      `• *Event Date:* ${enquiry.eventDate}`,
      `• *Event Type:* ${enquiry.eventType}`,
      `• *Estimated Guests:* ${enquiry.guestCount}`,
    ].join('\n');

    const url = `https://wa.me/${RESORT_CONTACT.whatsappNumber}?text=${encodeURIComponent(lines)}`;
    try {
      const win = window.open(url, '_blank', 'noopener,noreferrer');
      if (!win || win.closed || typeof win.closed === 'undefined') {
        window.location.href = url;
      }
    } catch {
      window.location.href = url;
    }
  };

  return (
    <>
      <section
        ref={heroSectionRef}
        id="top"
        className="relative min-h-[100dvh] lg:min-h-[100dvh] w-full pt-[84px] sm:pt-[92px] pb-8 bg-transparent text-white flex flex-col justify-center overflow-hidden border-b border-[#26532B]/20"
      >
        {/* Background Full-Bleed Poster + Deferred Instagram Reel Video (starts below fixed header, top-aligned) */}
        <div className="absolute top-[78px] sm:top-[84px] inset-x-0 bottom-0 overflow-hidden pointer-events-none z-0">
          <img
            src="/images/reels_posters/DgMrZjGzn_o.webp"
            alt="Sheesh Mahal Resort Patna wedding venue showcase"
            width={1920}
            height={1080}
            fetchPriority="high"
            className="w-full h-full object-cover object-top"
          />
          {loadDeferredVideo && (
            <video
              ref={bgVideoRef}
              loop
              muted
              playsInline
              preload="none"
              poster="/images/reels_posters/DgMrZjGzn_o.webp"
              className="absolute inset-0 w-full h-full object-cover object-top"
            >
              <source src="/videos/reels/DgMrZjGzn_o.mp4" type="video/mp4" />
            </video>
          )}
          <div className="absolute inset-0 bg-black/60 pointer-events-none" />
        </div>

        {/* Main Hero Content */}
        <div className="max-w-[1600px] w-full mx-auto px-4 sm:px-6 lg:px-12 pt-2 sm:pt-4 pb-2 sm:pb-4 relative z-10 my-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
            {/* Left Column: High-intent storytelling */}
            <div className="lg:col-span-6 flex flex-col justify-center relative z-20">
              <div className="mb-1.5 flex items-center gap-2 sm:gap-3">
                <span className="font-cursive text-base sm:text-xl lg:text-2xl text-[#E88A1A] drop-shadow-md">
                  Where Sacred Vows Meet Royal Grandeur
                </span>
                <span className="w-6 sm:w-8 h-[1px] bg-[#E88A1A]/60"></span>
              </div>

              <h1 className="text-[clamp(2.3rem,5.3vw,5.2rem)] font-black tracking-tight leading-[0.9] uppercase text-white mb-3 select-none drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)]">
                ROYAL
                <span className="block font-cursive text-[2.5rem] sm:text-5xl lg:text-7xl text-[#E88A1A] capitalize tracking-normal font-normal leading-[0.85] my-0.5 drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)]">
                  weddings
                </span>
                <span className="text-white">SANCTUARY</span>
              </h1>

              <div className="flex items-center gap-2 text-[11px] sm:text-xs font-semibold text-white/90 mb-4 drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
                <MapPin size={14} className="text-[#E88A1A] shrink-0" />
                <span>Opposite St. Xavier's College Gate, Ashiana–Digha Road, Patna • 100 to 2,000 Guests</span>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onExploreClick}
                  className="clay-btn-gold px-5 py-2.5 sm:px-6 sm:py-3 text-xs sm:text-sm font-black tracking-widest uppercase text-[#1D261E] transition-all cursor-pointer shadow-lg flex items-center gap-2 hover:scale-105"
                >
                  <span>EXPLORE VENUES</span>
                  <ArrowRight size={15} className="text-[#1D261E]" />
                </button>
                <button
                  type="button"
                  onClick={onOpenInquiry}
                  className="px-5 py-2.5 sm:px-6 sm:py-3 bg-black/60 hover:bg-black/80 backdrop-blur-md border border-white/30 text-white text-xs sm:text-sm font-black tracking-wider uppercase rounded-xl transition-all cursor-pointer shadow-md"
                >
                  <span>FULL BOOKING FORM</span>
                </button>
              </div>
              <p className="text-[11px] text-white/80 mt-2.5 font-medium flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E88A1A]" />
                <span>Transparent starting packages • Instant WhatsApp date estimates</span>
              </p>

              <div className="mt-4 sm:mt-6 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/65 backdrop-blur-md border border-[#E88A1A]/50 text-[#FAF6EE] text-[11px] sm:text-xs font-bold shadow-md">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E88A1A] animate-pulse" />
                  <span className="font-extrabold text-[#E88A1A]">4.9</span>
                  <span className="text-white/90">• Google Verified</span>
                  <span className="text-[#E88A1A]">• Raj Resort Group</span>
                </span>
                <span className="text-[10px] sm:text-[11px] font-black tracking-wider uppercase text-[#1D261E] bg-[#E88A1A] px-2.5 py-1 rounded-sm shadow-md">
                  ALL FAITHS WELCOME
                </span>
              </div>
            </div>

            {/* Right Column: Transparent Glassmorphic WhatsApp Enquiry Dialog Box */}
            <div className="lg:col-span-6 relative mt-2 lg:mt-0 z-10 flex flex-col items-center">
              <div className="relative w-full max-w-lg rounded-[20px] sm:rounded-[24px] p-5 sm:p-7 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.7)] border border-white/30 bg-black/45 backdrop-blur-md">
                <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-white/15">
                  <div>
                    <p className="font-cursive text-xl sm:text-2xl text-[#E88A1A] leading-none">
                      Check Auspicious Dates
                    </p>
                    <h2 className="text-sm sm:text-base font-black uppercase tracking-wider text-white mt-1">
                      INSTANT WHATSAPP ENQUIRY
                    </h2>
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-wider bg-[#25D366]/20 text-[#25D366] border border-[#25D366]/40 px-2.5 py-1 rounded-full shrink-0">
                    24/7 DESK
                  </span>
                </div>

                <form onSubmit={handleHeroWhatsAppSubmit} className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="hero-name" className="block text-[10px] font-black uppercase tracking-wider text-white/85 mb-1">
                        Your Name *
                      </label>
                      <input
                        id="hero-name"
                        type="text"
                        required
                        value={enquiry.name}
                        onChange={(e) => setEnquiry({ ...enquiry, name: e.target.value })}
                        placeholder="e.g. Amit Kumar"
                        className="w-full min-h-[42px] px-3 py-2 rounded-xl bg-white/15 border border-white/25 text-white placeholder:text-white/55 text-xs sm:text-sm focus:outline-none focus:border-[#E88A1A]"
                      />
                    </div>
                    <div>
                      <label htmlFor="hero-phone" className="block text-[10px] font-black uppercase tracking-wider text-white/85 mb-1">
                        WhatsApp / Phone *
                      </label>
                      <input
                        id="hero-phone"
                        type="tel"
                        required
                        value={enquiry.phone}
                        onChange={(e) => setEnquiry({ ...enquiry, phone: e.target.value })}
                        placeholder="+91 98XXXXXXXX"
                        className="w-full min-h-[42px] px-3 py-2 rounded-xl bg-white/15 border border-white/25 text-white placeholder:text-white/55 text-xs sm:text-sm focus:outline-none focus:border-[#E88A1A]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="hero-date" className="block text-[10px] font-black uppercase tracking-wider text-white/85 mb-1">
                        Preferred Date *
                      </label>
                      <input
                        id="hero-date"
                        type="date"
                        required
                        value={enquiry.eventDate}
                        onChange={(e) => setEnquiry({ ...enquiry, eventDate: e.target.value })}
                        className="w-full min-h-[42px] px-3 py-2 rounded-xl bg-white/15 border border-white/25 text-white text-xs sm:text-sm focus:outline-none focus:border-[#E88A1A] [color-scheme:dark]"
                      />
                    </div>
                    <div>
                      <label htmlFor="hero-guests" className="block text-[10px] font-black uppercase tracking-wider text-white/85 mb-1">
                        Estimated Guests
                      </label>
                      <select
                        id="hero-guests"
                        value={enquiry.guestCount}
                        onChange={(e) => setEnquiry({ ...enquiry, guestCount: e.target.value })}
                        className="w-full min-h-[42px] px-3 py-2 rounded-xl bg-[#1D261E]/85 border border-white/25 text-white text-xs sm:text-sm focus:outline-none focus:border-[#E88A1A]"
                      >
                        <option value="200 - 500 Guests">200 – 500 Guests</option>
                        <option value="500 - 800 Guests">500 – 800 Guests</option>
                        <option value="800 - 1,200 Guests">800 – 1,200 Guests</option>
                        <option value="1,200 - 2,000+ Guests">1,200 – 2,000+ Guests</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="hero-event" className="block text-[10px] font-black uppercase tracking-wider text-white/85 mb-1">
                      Celebration Type
                    </label>
                    <select
                      id="hero-event"
                      value={enquiry.eventType}
                      onChange={(e) => setEnquiry({ ...enquiry, eventType: e.target.value })}
                      className="w-full min-h-[42px] px-3 py-2 rounded-xl bg-[#1D261E]/85 border border-white/25 text-white text-xs sm:text-sm focus:outline-none focus:border-[#E88A1A]"
                    >
                      <option value="Grand Royal Wedding & Reception">Grand Royal Wedding &amp; Reception</option>
                      <option value="Engagement / Ring Ceremony">Engagement / Ring Ceremony</option>
                      <option value="Haldi / Mehndi / Sangeet">Haldi / Mehndi / Sangeet</option>
                      <option value="Shahi Reception Banquet">Shahi Reception Banquet</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full min-h-[46px] clay-btn-gold py-3 px-4 text-xs sm:text-sm font-black tracking-widest uppercase text-[#1D261E] flex items-center justify-center gap-2 cursor-pointer shadow-lg hover:scale-[1.01] transition-transform mt-1"
                  >
                    <WhatsAppIcon className="w-4 h-4 fill-current text-[#1D261E]" />
                    <span>SEND ENQUIRY ON WHATSAPP</span>
                  </button>
                </form>
              </div>

              {/* Badge anchored below dialog on tablet/desktop */}
              <div className="hidden sm:block absolute -bottom-6 left-2 xl:left-8 z-30">
                <WeddingDeskCircleBadge
                  id="badge-section-1"
                  badgeNumber="24h"
                  title="WEDDING DESK"
                  subtitle="Dates Active"
                  statusText="OPEN 24 HOURS"
                  onClick={onOpenInquiry}
                  bounceDelay="0s"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Moving Marquee Ticker at the bottom edge of hero page */}
      <div className="w-full clay-ticker-orange py-2.5 sm:py-3 relative z-20 text-white overflow-hidden select-none border-t border-b border-white/30">
        <div className="animate-marquee flex items-center gap-6 sm:gap-8 whitespace-nowrap text-[10px] sm:text-xs font-black tracking-[0.22em] uppercase text-white">
          <div className="flex items-center gap-8 sm:gap-12 shrink-0">
            <span className="flex items-center gap-2.5 font-black">CUSTOM MANDAP DECOR</span>
            <span className="text-white/80 text-xs">•</span>
            <span className="flex items-center gap-2.5 font-black">BARAAT WELCOME CORRIDOR</span>
            <span className="text-white/80 text-xs">•</span>
            <span className="flex items-center gap-2.5 font-black">100% POWER BACKUP</span>
            <span className="text-white/80 text-xs">•</span>
            <span className="flex items-center gap-2.5 font-black">LUXURY BRIDAL SUITES</span>
            <span className="text-white/80 text-xs">•</span>
            <span className="flex items-center gap-2.5 font-black">AIR-CONDITIONED BANQUET</span>
            <span className="text-white/80 text-xs">•</span>
            <span className="flex items-center gap-2.5 font-black">SPRAWLING STARLIT LAWNS</span>
            <span className="text-white/80 text-xs">•</span>
          </div>

          <div className="flex items-center gap-8 sm:gap-12 shrink-0" aria-hidden="true">
            <span className="flex items-center gap-2.5 font-black">CUSTOM MANDAP DECOR</span>
            <span className="text-white/80 text-xs">•</span>
            <span className="flex items-center gap-2.5 font-black">BARAAT WELCOME CORRIDOR</span>
            <span className="text-white/80 text-xs">•</span>
            <span className="flex items-center gap-2.5 font-black">100% POWER BACKUP</span>
            <span className="text-white/80 text-xs">•</span>
            <span className="flex items-center gap-2.5 font-black">LUXURY BRIDAL SUITES</span>
            <span className="text-white/80 text-xs">•</span>
            <span className="flex items-center gap-2.5 font-black">AIR-CONDITIONED BANQUET</span>
            <span className="text-white/80 text-xs">•</span>
            <span className="flex items-center gap-2.5 font-black">SPRAWLING STARLIT LAWNS</span>
            <span className="text-white/80 text-xs">•</span>
          </div>
        </div>
      </div>
    </>
  );
};
