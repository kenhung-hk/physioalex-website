import React, { useState, useEffect } from 'react'
import { CheckCircle2, Sparkles, Images, X, ChevronLeft, ChevronRight } from 'lucide-react'
import {
  CLINIC_INFO,
  WHY_CHOOSE_US,
  CARE_PATHWAY,
  PHILOSOPHY_CARDS,
  Lang,
} from '../data/clinicData'

interface ClinicPhilosophySectionProps {
  lang: Lang
}

export const ClinicPhilosophySection: React.FC<ClinicPhilosophySectionProps> = ({ lang }) => {
  const [activeStep, setActiveStep] = useState(0)
  const [showOriginalCards, setShowOriginalCards] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  useEffect(() => {
    if (lightboxIndex === null) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null)
      if (e.key === 'ArrowRight') setLightboxIndex((i) => (i === null ? null : (i + 1) % PHILOSOPHY_CARDS.length))
      if (e.key === 'ArrowLeft')
        setLightboxIndex((i) => (i === null ? null : (i - 1 + PHILOSOPHY_CARDS.length) % PHILOSOPHY_CARDS.length))
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [lightboxIndex])

  const currentStep = CARE_PATHWAY[activeStep]

  return (
    <section id="philosophy" className="py-20 sm:py-28 bg-white border-y border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Part 1: Why Choose Us + Real Clinic Showcase */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#0B4F5C]">
              <Sparkles className="w-3.5 h-3.5 text-[#B08D57]" />
              {lang === 'en' ? 'Why Choose Dr Cure' : '為何選擇醫理博士'}
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 leading-tight">
              {lang === 'en'
                ? 'Farewell to guesswork. Embrace precision care.'
                : '告別盲目揣測，體驗精準對焦的物理治療。'}
            </h2>
            <p className="text-slate-600 leading-relaxed text-[15.5px]">
              {lang === 'en'
                ? 'Experience the power of precision musculoskeletal care: accurate diagnosis leading to targeted treatment and optimal recovery outcomes in a calm, modern Central clinic.'
                : '「精準診斷 · 精心治療 · 精華效果」——我們結合高解像超聲波造影檢查、臨床骨科思維及一站式先進儀器，讓每一位患者清楚了解痛症根源，安全高效地重拾活動能力。'}
            </p>

            {/* Real Clinic Interior Pair */}
            <div className="grid grid-cols-2 gap-3.5 pt-2">
              <figure className="rounded-2xl overflow-hidden border border-slate-200/80 bg-[#FAF9F6] group">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src="images/clinic/reception.jpeg"
                    alt={lang === 'en' ? 'Dr Cure Physiotherapy Centre Reception' : '醫理博士診所接待處'}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <figcaption className="px-3 py-2 text-xs font-medium text-slate-600">
                  {lang === 'en' ? 'Warm, Private Reception' : '舒適雅致接待大堂'}
                </figcaption>
              </figure>
              <figure className="rounded-2xl overflow-hidden border border-slate-200/80 bg-[#FAF9F6] group">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src="images/clinic/treatment-room.jpeg"
                    alt={lang === 'en' ? 'Treatment Room and Advanced Equipment' : '配備先進儀器的獨立治療室'}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <figcaption className="px-3 py-2 text-xs font-medium text-slate-600">
                  {lang === 'en' ? 'One-Stop Equipment Suite' : '一站式先進儀器治療室'}
                </figcaption>
              </figure>
            </div>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-1 gap-4">
            {WHY_CHOOSE_US.map((item) => (
              <div
                key={item.number}
                className="group rounded-2xl bg-[#FAF9F6] hover:bg-[#F1F8F9] border border-slate-200/80 hover:border-[#0B4F5C]/30 p-6 transition-all duration-300 flex flex-col sm:flex-row gap-5"
              >
                <div className="font-editorial text-4xl font-semibold text-[#B08D57] leading-none shrink-0 sm:w-14">
                  {item.number}
                </div>
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                      {item.title[lang]}
                    </h3>
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#0B4F5C]">
                      {item.subtitle[lang]}
                    </span>
                  </div>
                  <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                    {item.description[lang]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Part 2: Interactive 3-Step Clinical Pathway ("What to Expect in Our Session") */}
        <div className="mt-20 sm:mt-24 rounded-3xl bg-[#083B45] text-white p-6 sm:p-10 lg:p-12 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#2CA6B8]/15 blur-3xl rounded-full pointer-events-none" />

          <div className="relative flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/15">
            <div className="space-y-2.5 max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#7CE3F0]">
                {CLINIC_INFO.precisionMotto[lang]}
              </p>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">
                {lang === 'en' ? (
                  <>
                    What to Expect in Your <span className="whitespace-nowrap">1-to-1</span> Session
                  </>
                ) : (
                  '物理治療診症及治療流程'
                )}
              </h3>
              <p className="text-sm sm:text-[15px] text-white/75">
                {lang === 'en'
                  ? 'Every appointment follows a transparent 3-stage clinical pathway so you know exactly what is causing your pain and how we will resolve it.'
                  : '每次一對一診症均嚴格遵循三大臨床步驟，讓您透徹明白痛症根源及每一步治療原理。'}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowOriginalCards((v) => !v)}
              className="inline-flex items-center gap-2 self-start lg:self-auto rounded-full bg-white/10 hover:bg-white/20 border border-white/20 px-4 py-2 text-xs font-semibold text-white transition-colors cursor-pointer"
            >
              <Images className="w-4 h-4 text-[#7CE3F0]" />
              <span>
                {showOriginalCards
                  ? lang === 'en'
                    ? 'Hide Clinic Graphic Guide'
                    : '收起原版理念圖解'
                  : lang === 'en'
                    ? 'View Clinic Graphic Guide (8 Cards)'
                    : '瀏覽診所理念圖解（8 張）'}
              </span>
            </button>
          </div>

          {/* Step Tabs */}
          <div className="relative mt-8 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-3">
              {CARE_PATHWAY.map((item, idx) => {
                const isActive = idx === activeStep
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    className={`w-full text-left rounded-2xl p-5 border transition-all cursor-pointer ${
                      isActive
                        ? 'bg-white text-slate-900 border-white shadow-xl'
                        : 'bg-white/5 hover:bg-white/10 text-white border-white/10'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span
                          className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-xs font-bold ${
                            isActive
                              ? 'bg-[#0B4F5C] text-white'
                              : 'bg-white/15 text-[#7CE3F0]'
                          }`}
                        >
                          {item.step}
                        </span>
                        <div>
                          <div className="font-bold text-base">{item.title[lang]}</div>
                          <div
                            className={`text-xs ${
                              isActive ? 'text-[#0B4F5C] font-medium' : 'text-white/65'
                            }`}
                          >
                            {item.tag[lang]}
                          </div>
                        </div>
                      </div>
                    </div>

                    {isActive && (
                      <ul className="mt-4 pt-3.5 border-t border-slate-100 space-y-2">
                        {item.points.map((pt) => (
                          <li
                            key={pt.en}
                            className="flex items-start gap-2.5 text-sm text-slate-700"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#0B4F5C] shrink-0 mt-0.5" />
                            <span>{pt[lang]}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </button>
                )
              })}
            </div>

            {/* Active Step Visual */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl overflow-hidden border border-white/15 bg-slate-900/40 shadow-2xl">
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={currentStep.image}
                    alt={currentStep.caption[lang]}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="px-5 py-3.5 bg-slate-950/60 backdrop-blur-sm flex items-center justify-between gap-4">
                  <span className="text-xs sm:text-sm text-white/90 font-medium">
                    {currentStep.caption[lang]}
                  </span>
                  <span className="text-xs font-mono text-[#7CE3F0] shrink-0">
                    {currentStep.step} / 03
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Expandable Original 8 Treatment Philosophy Cards */}
          {showOriginalCards && (
            <div className="mt-8 pt-8 border-t border-white/15">
              <p className="text-xs text-white/75 mb-4">
                {lang === 'en'
                  ? 'Click any clinic visual guide below to inspect full-size:'
                  : '點擊以下任何一張治療理念圖解以放大檢視：'}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                {PHILOSOPHY_CARDS.map((card, i) => (
                  <button
                    key={card.src}
                    type="button"
                    onClick={() => setLightboxIndex(i)}
                    className="group relative rounded-xl overflow-hidden border border-white/15 bg-slate-900 aspect-square text-left cursor-pointer"
                  >
                    <img
                      src={card.src}
                      alt={card.title[lang]}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/95 via-slate-950/65 to-transparent p-2.5">
                      <span className="text-[11px] leading-snug font-medium text-white line-clamp-2">
                        {card.title[lang]}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Lightbox for Philosophy Graphic Cards */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-w-2xl w-full bg-slate-900 rounded-2xl overflow-hidden border border-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center cursor-pointer"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={PHILOSOPHY_CARDS[lightboxIndex].src}
              alt={PHILOSOPHY_CARDS[lightboxIndex].title[lang]}
              className="w-full max-h-[78vh] object-contain bg-slate-950"
            />
            <div className="px-5 py-3.5 bg-slate-900 flex items-center justify-between gap-4">
              <span className="text-sm font-medium text-white">
                {PHILOSOPHY_CARDS[lightboxIndex].title[lang]}
              </span>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex - 1 + PHILOSOPHY_CARDS.length) % PHILOSOPHY_CARDS.length)
                  }
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                  aria-label="Previous"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-xs text-white/70 font-mono">
                  {lightboxIndex + 1}/{PHILOSOPHY_CARDS.length}
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxIndex((lightboxIndex + 1) % PHILOSOPHY_CARDS.length)}
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                  aria-label="Next"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
