import React, { useState } from 'react'
import { GraduationCap, Award, CheckCircle2, Globe2, Stethoscope } from 'lucide-react'
import { DR_ALEX_PROFILE, Lang } from '../data/clinicData'

interface PhysioSectionProps {
  lang: Lang
}

export const PhysioSection: React.FC<PhysioSectionProps> = ({ lang }) => {
  const [credTab, setCredTab] = useState<'qualifications' | 'certificates'>('qualifications')

  return (
    <section id="physio" className="py-20 sm:py-28 bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Real Clinical Action Photography */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-3xl overflow-hidden bg-white p-2 shadow-lg border border-slate-200/80">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden">
                <img
                  src="images/physio/dr-alex-2.jpeg"
                  alt={
                    lang === 'en'
                      ? 'Dr. Alex Chan performing diagnostic knee ultrasound and reviewing scan with patient'
                      : '陳博士進行膝關節超聲波造影檢查並向患者講解'
                  }
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="px-3 pt-3 pb-2 flex items-center justify-between gap-2">
                <div>
                  <div className="text-sm font-bold text-slate-900">
                    {DR_ALEX_PROFILE.name[lang]}
                  </div>
                  <div className="text-xs text-[#0B4F5C] font-medium">
                    {DR_ALEX_PROFILE.honorific[lang]}
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#E7F4F6] text-[#0B4F5C] px-2.5 py-1 text-[11px] font-bold">
                  <Stethoscope className="w-3 h-3" />
                  DPT · MSc
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl overflow-hidden border border-slate-200/80 bg-white shadow-sm aspect-[4/3]">
                <img
                  src="images/physio/dr-alex-1.jpeg"
                  alt={
                    lang === 'en'
                      ? 'Dr. Alex Chan explaining live musculoskeletal ultrasound monitor'
                      : '陳博士解釋超聲波影像'
                  }
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-2xl overflow-hidden border border-slate-200/80 bg-white shadow-sm aspect-[4/3]">
                <img
                  src="images/physio/dr-alex-3.jpeg"
                  alt={
                    lang === 'en'
                      ? 'Ultrasound-guided clinical assessment in Central clinic'
                      : '中環診所超聲波臨床檢查'
                  }
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            {/* International Footprint Highlight */}
            <div className="rounded-2xl bg-[#F3EFE8] border border-[#B08D57]/25 p-5 flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-white text-[#9A743E] flex items-center justify-center shrink-0 shadow-2xs">
                <Globe2 className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">
                  {lang === 'en'
                    ? 'Global Specialist Training'
                    : '跨國專科深造及臨床認證'}
                </h4>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  {lang === 'en'
                    ? 'Trained across the USA, Australia, Italy, Amsterdam, Korea, Taiwan & Hong Kong in manipulative therapy, interventional pain medicine, and musculoskeletal ultrasound.'
                    : '於美國、澳洲、意大利、荷蘭阿姆斯特丹、韓國、台灣及香港深造手法物理治療、介入性鎮痛醫學及肌骼超聲波造影。'}
                </p>
              </div>
            </div>
          </div>

          {/* Right: Bio + Interactive Structured Credentials */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#0B4F5C]">
                {lang === 'en' ? 'Meet Our Consultant Physiotherapist' : '認識我們的物理治療師'}
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                {DR_ALEX_PROFILE.name[lang]}
              </h2>
              <p className="text-base font-semibold text-[#9A743E]">
                {DR_ALEX_PROFILE.honorific[lang]}
              </p>
              <p className="text-[15.5px] leading-relaxed text-slate-600 pt-1">
                {DR_ALEX_PROFILE.bio[lang]}
              </p>
            </div>

            {/* Credential Switcher */}
            <div className="rounded-3xl bg-white border border-slate-200/80 shadow-sm overflow-hidden">
              <div className="flex border-b border-slate-200 bg-slate-50/80 p-1.5 gap-1.5">
                <button
                  type="button"
                  onClick={() => setCredTab('qualifications')}
                  className={`flex-1 inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-2xl py-3 px-2.5 sm:px-4 text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                    credTab === 'qualifications'
                      ? 'bg-[#0B4F5C] text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white'
                  }`}
                >
                  <GraduationCap className="w-4 h-4 shrink-0" />
                  <span className="sm:hidden">
                    {lang === 'en'
                      ? `Qualifications (${DR_ALEX_PROFILE.quotableQualifications.length})`
                      : `專業學歷 (${DR_ALEX_PROFILE.quotableQualifications.length})`}
                  </span>
                  <span className="hidden sm:inline">
                    {lang === 'en'
                      ? `Quotable Qualifications (${DR_ALEX_PROFILE.quotableQualifications.length})`
                      : `專業學歷及註冊資格 (${DR_ALEX_PROFILE.quotableQualifications.length})`}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setCredTab('certificates')}
                  className={`flex-1 inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-2xl py-3 px-2.5 sm:px-4 text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                    credTab === 'certificates'
                      ? 'bg-[#0B4F5C] text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white'
                  }`}
                >
                  <Award className="w-4 h-4 shrink-0" />
                  <span className="sm:hidden">
                    {lang === 'en'
                      ? `Certificates (${DR_ALEX_PROFILE.certificates.length})`
                      : `超聲波證書 (${DR_ALEX_PROFILE.certificates.length})`}
                  </span>
                  <span className="hidden sm:inline">
                    {lang === 'en'
                      ? `Ultrasound & Dry Needling (${DR_ALEX_PROFILE.certificates.length})`
                      : `國際超聲波及乾針證書 (${DR_ALEX_PROFILE.certificates.length})`}
                  </span>
                </button>
              </div>

              <div className="p-6 sm:p-7">
                {credTab === 'qualifications' ? (
                  <ul className="space-y-3.5">
                    {DR_ALEX_PROFILE.quotableQualifications.map((q) => (
                      <li
                        key={q.en}
                        className="flex items-start gap-3.5 pb-3.5 border-b border-slate-100 last:border-0 last:pb-0"
                      >
                        <CheckCircle2 className="w-5 h-5 text-[#0B4F5C] shrink-0 mt-0.5" />
                        <div>
                          <div className="text-sm sm:text-[15px] font-semibold text-slate-900">
                            {q[lang]}
                          </div>
                          <div className="text-xs text-slate-500 mt-0.5">
                            {lang === 'en' ? q.zh : q.en}
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <ul className="grid sm:grid-cols-1 gap-3">
                    {DR_ALEX_PROFILE.certificates.map((c) => (
                      <li
                        key={c.en}
                        className="flex items-start gap-3 rounded-xl bg-[#FAF9F6] border border-slate-200/70 px-4 py-3"
                      >
                        <Award className="w-4.5 h-4.5 text-[#9A743E] shrink-0 mt-0.5" />
                        <div>
                          <div className="text-sm font-semibold text-slate-800">{c[lang]}</div>
                          <div className="text-xs text-slate-500 mt-0.5">
                            {lang === 'en' ? c.zh : c.en}
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
