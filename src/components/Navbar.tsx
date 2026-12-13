import React, { useState, useEffect } from 'react'
import { MapPin, Phone, Clock, MessageCircle, Menu, X, Globe } from 'lucide-react'
import { CLINIC_INFO, Lang } from '../data/clinicData'
import { BrandMark } from './BrandMark'

interface NavbarProps {
  lang: Lang
  setLang: (lang: Lang) => void
}

const NAV_ITEMS = [
  { href: '#home', label: { en: 'Home', zh: '主頁' } },
  { href: '#philosophy', label: { en: 'Philosophy', zh: '治療理念' } },
  { href: '#physio', label: { en: 'Our Physio', zh: '治療師簡介' } },
  { href: '#services', label: { en: 'Services', zh: '服務範疇' } },
  { href: '#treatments', label: { en: 'Treatments', zh: '治療及儀器' } },
  { href: '#media', label: { en: 'TV & Talks', zh: '媒體及講座' } },
  { href: '#contact', label: { en: 'Contact', zh: '聯絡預約' } },
]

export const Navbar: React.FC<NavbarProps> = ({ lang, setLang }) => {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="sticky top-0 z-50">
      {/* Top Clinical Utility Strip */}
      <div className="bg-[#083B45] text-white/90 text-xs">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-x-5 min-w-0">
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 hover:text-[#7CE3F0] transition-colors min-w-0"
            >
              <MapPin className="w-3.5 h-3.5 text-[#5CCAD8] shrink-0" />
              <span className="sm:hidden truncate text-[11.5px]">
                {lang === 'en' ? 'Central · Sheung Wan MTR E3' : '中環 · 上環站 E3 出口'}
              </span>
              <span className="hidden sm:inline truncate">
                {CLINIC_INFO.addressShort[lang]}
              </span>
            </a>
            <span className="hidden lg:inline-flex items-center gap-1.5 text-white/80 shrink-0">
              <Clock className="w-3.5 h-3.5 text-[#5CCAD8] shrink-0" />
              {CLINIC_INFO.hours[lang]}
            </span>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <a
              href="tel:+85296395826"
              className="hidden md:inline-flex items-center gap-1.5 font-medium hover:text-[#7CE3F0] transition-colors whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-[#5CCAD8]" />
              {CLINIC_INFO.phonePrimary}
            </a>

            {/* Clean Bilingual Toggle with comfortable mobile tap targets */}
            <div
              className="inline-flex items-center rounded-full bg-white/10 p-0.5 border border-white/15 shrink-0"
              role="group"
              aria-label="Language switcher"
            >
              <Globe className="w-3 h-3 text-[#7CE3F0] ml-2 mr-1 hidden sm:block" />
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-3 py-1 sm:px-2.5 sm:py-0.5 min-h-[28px] sm:min-h-0 rounded-full text-xs sm:text-[11px] font-semibold transition-all cursor-pointer ${
                  lang === 'en'
                    ? 'bg-white text-[#083B45] shadow-xs'
                    : 'text-white/85 hover:text-white'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang('zh')}
                className={`px-3 py-1 sm:px-2.5 sm:py-0.5 min-h-[28px] sm:min-h-0 rounded-full text-xs sm:text-[11px] font-semibold transition-all cursor-pointer ${
                  lang === 'zh'
                    ? 'bg-white text-[#083B45] shadow-xs'
                    : 'text-white/85 hover:text-white'
                }`}
              >
                繁中
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav
        className={`transition-all duration-300 border-b ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md border-slate-200/80 shadow-sm'
            : 'bg-[#FAF9F6]/92 backdrop-blur-md border-slate-200/60'
        }`}
      >
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-2 sm:gap-4">
          {/* Brand Lockup — flexible min-w-0 so it NEVER pushes buttons off-screen on mobile */}
          <a href="#home" className="flex items-center gap-2.5 sm:gap-3 group min-w-0 flex-1 lg:flex-none">
            <BrandMark className="w-9 h-9 sm:w-11 sm:h-11 shrink-0 transition-transform duration-300 group-hover:scale-105" />
            <div className="leading-tight min-w-0">
              <div className="text-[14.5px] sm:text-base font-bold tracking-tight text-[#083B45] truncate">
                {lang === 'en' ? 'Dr Cure Physiotherapy' : '醫理博士物理治療中心'}
              </div>
              <div className="text-[10.5px] sm:text-[11px] text-slate-500 font-medium tracking-wide truncate">
                {lang === 'en'
                  ? '醫理博士物理治療中心'
                  : 'Dr Cure Physiotherapy Centre'}
              </div>
            </div>
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-0.5 shrink-0">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap px-2.5 xl:px-3 py-2 rounded-lg text-[13px] xl:text-[13.5px] font-medium text-slate-700 hover:text-[#0B4F5C] hover:bg-[#E7F4F6]/65 transition-colors"
              >
                {item.label[lang]}
              </a>
            ))}
          </div>

          {/* Right CTA + Mobile Trigger */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <a
              href={CLINIC_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-[#0B4F5C] hover:bg-[#083C46] text-white px-3 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-[13.5px] font-semibold shadow-sm hover:shadow transition-all"
            >
              <MessageCircle className="w-4 h-4 text-[#7CE3F0] shrink-0" />
              <span className="sm:hidden">{lang === 'en' ? 'Book' : '預約'}</span>
              <span className="hidden sm:inline">
                {lang === 'en' ? 'WhatsApp Book' : 'WhatsApp 預約'}
              </span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-slate-200 bg-white text-slate-700 hover:text-[#0B4F5C] hover:border-[#0B4F5C]/40 transition-colors cursor-pointer shrink-0"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-5 shadow-lg">
            <div className="flex flex-col space-y-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-[#E7F4F6] hover:text-[#0B4F5C] transition-colors"
                >
                  {item.label[lang]}
                </a>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-slate-100 space-y-3">
              <a
                href={CLINIC_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#0B4F5C] text-white px-5 py-3 text-sm font-semibold"
              >
                <MessageCircle className="w-4 h-4 text-[#7CE3F0]" />
                <span>{lang === 'en' ? 'Book via WhatsApp (+852 9639 5826)' : '經 WhatsApp 預約 (+852 9639 5826)'}</span>
              </a>
              <div className="flex flex-col gap-1.5 text-xs text-slate-600 px-1">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#0B4F5C] shrink-0" />
                  <span>{CLINIC_INFO.hours[lang]}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#0B4F5C] shrink-0" />
                  <a href="tel:+85296395826" className="font-medium text-slate-800">
                    {CLINIC_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
