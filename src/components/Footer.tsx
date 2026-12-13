import React from 'react'
import { MapPin, Phone, Mail, Clock, MessageCircle, Instagram, ExternalLink } from 'lucide-react'
import { CLINIC_INFO, Lang } from '../data/clinicData'
import { BrandMark } from './BrandMark'

interface FooterProps {
  lang: Lang
}

export const Footer: React.FC<FooterProps> = ({ lang }) => {
  const quickLinks = [
    { href: '#home', label: { en: 'Home', zh: '主頁' } },
    { href: '#philosophy', label: { en: 'Care Philosophy', zh: '治療理念' } },
    { href: '#physio', label: { en: 'Our Physio — Dr. Alex Chan', zh: '治療師簡介 — 陳博士' } },
    { href: '#services', label: { en: 'Our Services', zh: '服務範疇' } },
    { href: '#treatments', label: { en: 'Treatments & Equipment', zh: '治療項目及儀器' } },
    { href: '#media', label: { en: 'TV Sharing & Lectures', zh: '電視專訪及講座' } },
    { href: '#contact', label: { en: 'Contact & Booking', zh: '聯絡及預約' } },
  ]

  return (
    <>
      <footer className="bg-[#062C34] text-white/80 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-24 sm:py-16">
          <div className="grid md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            {/* Brand Column */}
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-3">
                <BrandMark className="w-11 h-11 shrink-0" />
                <div>
                  <div className="text-base font-bold text-white leading-tight">
                    {CLINIC_INFO.shortName[lang]}
                  </div>
                  <div className="text-xs text-[#7CE3F0] mt-0.5">
                    {CLINIC_INFO.tagline[lang]}
                  </div>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-white/70 leading-relaxed max-w-md">
                {CLINIC_INFO.fullName.en}
                <br />
                {CLINIC_INFO.fullName.zh}
              </p>
              <div className="flex items-center gap-3 pt-1">
                <a
                  href={CLINIC_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 px-3.5 py-2 text-xs font-semibold text-white transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#7CE3F0]" />
                  WhatsApp
                </a>
                <a
                  href={CLINIC_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 px-3.5 py-2 text-xs font-semibold text-white transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5 text-[#7CE3F0]" />
                  Instagram
                </a>
                <a
                  href={CLINIC_INFO.aadumUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/20 px-3.5 py-2 text-xs font-semibold text-white transition-colors"
                >
                  AADUM
                  <ExternalLink className="w-3 h-3 text-[#7CE3F0]" />
                </a>
              </div>
            </div>

            {/* Quick Navigation */}
            <div className="md:col-span-3 space-y-3.5">
              <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-[#7CE3F0]">
                {lang === 'en' ? 'Quick Links' : '網站導覽'}
              </h4>
              <ul className="space-y-2 text-sm">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-white/75 hover:text-white transition-colors"
                    >
                      {link.label[lang]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Summary */}
            <div className="md:col-span-4 space-y-3.5">
              <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-[#7CE3F0]">
                {lang === 'en' ? 'Clinic Information' : '診所資訊'}
              </h4>
              <ul className="space-y-3 text-sm text-white/75">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#7CE3F0] shrink-0 mt-0.5" />
                  <span>
                    {CLINIC_INFO.addressFull[lang]}
                    <span className="block text-xs text-[#7CE3F0]/90 mt-0.5">
                      {CLINIC_INFO.mtrNote[lang]}
                    </span>
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#7CE3F0] shrink-0 mt-0.5" />
                  <span>
                    {CLINIC_INFO.hours[lang]}
                    <span className="block text-xs text-white/55 mt-0.5">
                      {CLINIC_INFO.hoursNote[lang]}
                    </span>
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#7CE3F0] shrink-0" />
                  <a href="tel:+85296395826" className="hover:text-white">
                    {CLINIC_INFO.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#7CE3F0] shrink-0" />
                  <a href={`mailto:${CLINIC_INFO.email}`} className="hover:text-white">
                    {CLINIC_INFO.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/50">
            <p>
              © {new Date().getFullYear()} {CLINIC_INFO.fullName.en}.{' '}
              {lang === 'en' ? 'All rights reserved.' : '版權所有。'}
            </p>
            <p>{CLINIC_INFO.precisionMotto[lang]}</p>
          </div>
        </div>
      </footer>

      {/* Subtle Floating WhatsApp Quick-Book Button */}
      <a
        href={CLINIC_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={lang === 'en' ? 'Book via WhatsApp' : '經 WhatsApp 預約'}
        title={lang === 'en' ? 'WhatsApp Appointment (+852 9639 5826)' : 'WhatsApp 預約 (+852 9639 5826)'}
        className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 inline-flex items-center justify-center w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-emerald-600/95 hover:bg-emerald-700 text-white shadow-xl shadow-emerald-950/25 hover:scale-105 transition-all"
      >
        <MessageCircle className="w-5.5 h-5.5 sm:w-6 sm:h-6" />
      </a>
    </>
  )
}
