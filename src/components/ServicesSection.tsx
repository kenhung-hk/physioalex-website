import React from 'react'
import { Activity, Bone, Presentation, Check, ArrowUpRight } from 'lucide-react'
import { SERVICE_PILLARS, CLINIC_INFO, Lang } from '../data/clinicData'

interface ServicesSectionProps {
  lang: Lang
}

const ICONS = [Activity, Bone, Presentation]

export const ServicesSection: React.FC<ServicesSectionProps> = ({ lang }) => {
  return (
    <section id="services" className="py-20 sm:py-28 bg-white border-y border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-7 space-y-3">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#0B4F5C]">
              {lang === 'en' ? 'Clinical Specialties' : '專科物理治療服務'}
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              {lang === 'en' ? 'Our Services' : '我們的服務範疇'}
            </h2>
            <p className="text-[15.5px] text-slate-600 leading-relaxed max-w-2xl">
              {lang === 'en'
                ? 'We provide specialized, evidence-based physiotherapy to a wide range of patients—from acute sports trauma and complex spinal or nerve pain to university and medical education.'
                : '我們為不同專科需要的人士提供全面及實證為本的物理治療服務，涵蓋運動創傷、複雜脊椎與神經痛症，以至公眾健康講座及醫療專業培訓。'}
            </p>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <a
              href={CLINIC_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#0B4F5C] hover:text-[#083B45] group"
            >
              <span>
                {lang === 'en'
                  ? 'Not sure if we treat your condition? Ask us on WhatsApp'
                  : '不確定您的痛症是否適合？歡迎透過 WhatsApp 查詢'}
              </span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>
        </div>

        {/* 3 Service Pillar Cards */}
        <div className="grid lg:grid-cols-3 gap-6">
          {SERVICE_PILLARS.map((pillar, idx) => {
            const Icon = ICONS[idx]
            return (
              <div
                key={pillar.id}
                className="flex flex-col rounded-3xl bg-[#FAF9F6] border border-slate-200/80 hover:border-[#0B4F5C]/35 hover:shadow-lg transition-all duration-300 p-7"
              >
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-[#0B4F5C] text-white flex items-center justify-center shadow-sm">
                    <Icon className="w-6 h-6 text-[#7CE3F0]" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#9A743E] bg-[#F3EFE8] px-3 py-1 rounded-full">
                    {pillar.badge[lang]}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-slate-900">{pillar.title[lang]}</h3>
                <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
                  {pillar.summary[lang]}
                </p>

                <ul className="mt-6 pt-5 border-t border-slate-200/80 space-y-2.5 flex-1">
                  {pillar.conditions.map((c) => (
                    <li key={c.en} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <span className="w-5 h-5 rounded-full bg-[#E7F4F6] text-[#0B4F5C] flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </span>
                      <span>{c[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>

        {/* Action Collage Feature Strip (using clinic's real service-diagram.png) */}
        <div className="mt-12 rounded-3xl bg-gradient-to-r from-[#F3EFE8] via-[#FAF9F6] to-[#E7F4F6]/60 border border-slate-200/80 p-6 sm:p-8 lg:p-10 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden bg-white p-2 shadow-md border border-slate-200/80">
              <img
                src="images/clinic/service-diagram.png"
                alt={
                  lang === 'en'
                    ? 'Dr. Alex Chan providing on-field sports physiotherapy at Spartan Race, delivering clinical lectures, and performing lower-limb anatomical assessment'
                    : '陳博士於斯巴達障礙賽現場物理治療、舉行腰背痛講座及進行下肢解剖評估'
                }
                className="w-full h-auto rounded-xl"
              />
            </div>
          </div>
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#9A743E]">
              {lang === 'en' ? 'From Fieldside to Clinic to Lecture Hall' : '由賽事場邊 · 臨床診所 · 到醫學講堂'}
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-900">
              {lang === 'en'
                ? 'Active sports medicine combined with rigorous anatomical precision'
                : '結合前線運動醫學經驗與嚴謹解剖學實證'}
            </h3>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              {lang === 'en'
                ? 'Whether treating endurance athletes trackside at events like Spartan Race, mapping surface anatomy for complex nerve entrapments, or teaching clinicians across Hong Kong and Asia, Dr Cure bridges hands-on sports rehabilitation with modern musculoskeletal diagnostics.'
                : '無論是於大型運動賽事（如 Spartan Race）現場支援運動員、為複雜神經卡壓進行體表解剖定位，或是教授亞洲各地物理治療師及醫護人員，醫理博士始終將前線實戰與現代肌骼診斷緊密結合。'}
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href="#media"
                className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-slate-50 border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors"
              >
                <span>
                  {lang === 'en' ? 'View 60+ Lectures & TV Features' : '瀏覽逾 60 場講座及電視專訪'}
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#0B4F5C]" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
