import React, { useState } from 'react'
import { TREATMENTS, TreatmentCategory, Lang } from '../data/clinicData'

interface TreatmentsSectionProps {
  lang: Lang
}

const CATEGORIES: { key: TreatmentCategory; label: { en: string; zh: string } }[] = [
  { key: 'all', label: { en: 'All (11)', zh: '全部 (11)' } },
  { key: 'diagnostics', label: { en: 'Diagnostics', zh: '超聲波診斷' } },
  { key: 'manual', label: { en: 'Manual & Needling', zh: '手法及針灸' } },
  { key: 'modalities', label: { en: 'Advanced Modalities', zh: '先進儀器治療' } },
  { key: 'rehab', label: { en: 'Spinal & Foot Rehab', zh: '脊椎牽引及鞋墊' } },
]

export const TreatmentsSection: React.FC<TreatmentsSectionProps> = ({ lang }) => {
  const [category, setCategory] = useState<TreatmentCategory>('all')

  const filtered =
    category === 'all' ? TREATMENTS : TREATMENTS.filter((t) => t.category === category)

  return (
    <section id="treatments" className="py-20 sm:py-28 bg-[#FAF9F6] bg-clinical-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#0B4F5C]">
              {lang === 'en' ? 'One-Stop Clinical Technology' : '一站式先進治療及診斷儀器'}
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              {lang === 'en' ? 'Treatments & Equipment' : '治療項目及先進設備'}
            </h2>
            <p className="text-[15.5px] text-slate-600 leading-relaxed">
              {lang === 'en'
                ? 'Our clinic integrates diagnostic ultrasound imaging, specialist manual therapy, modern acupuncture, and hospital-grade modalities under one roof for targeted recovery.'
                : '診所匯聚肌骼超聲波造影診斷、專科手法整脊、現代針灸及多項醫療級先進儀器，按每位患者病情度身組合最有效的治療方案。'}
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => {
              const active = category === cat.key
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setCategory(cat.key)}
                  className={`whitespace-nowrap rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-[#083B45] text-white shadow-sm'
                      : 'bg-white text-slate-700 border border-slate-200 hover:border-[#0B4F5C]/40 hover:text-[#0B4F5C]'
                  }`}
                >
                  {cat.label[lang]}
                </button>
              )
            })}
          </div>
        </div>

        {/* Normalized Equipment & Treatment Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => {
            const isContain = item.imageFit === 'contain'
            return (
              <article
                key={item.id}
                className="group rounded-3xl bg-white border border-slate-200/85 overflow-hidden shadow-2xs hover:shadow-xl hover:border-[#0B4F5C]/30 transition-all duration-300 flex flex-col"
              >
                {/* Uniform Aspect Container so mixed aspect ratios look crisp & intentional */}
                <div
                  className={`relative aspect-[4/3] overflow-hidden border-b border-slate-100 ${
                    isContain ? 'bg-gradient-to-b from-slate-50 to-white p-5' : 'bg-slate-100'
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.name[lang]}
                    loading="lazy"
                    className={`w-full h-full transition-transform duration-500 group-hover:scale-105 ${
                      isContain ? 'object-contain' : 'object-cover'
                    }`}
                  />
                  <span className="absolute top-3.5 left-3.5 rounded-full bg-white/95 backdrop-blur-xs border border-slate-200/80 px-3 py-1 text-[11px] font-bold text-[#0B4F5C] shadow-2xs">
                    {item.highlight[lang]}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#0B4F5C] transition-colors">
                    {item.name[lang]}
                  </h3>
                  <p className="text-xs font-medium text-slate-400 mt-0.5">
                    {lang === 'en' ? item.name.zh : item.name.en}
                  </p>
                  <p className="text-sm text-slate-600 mt-3 leading-relaxed flex-1">
                    {item.description[lang]}
                  </p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
