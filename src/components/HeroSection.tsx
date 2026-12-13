import React from 'react'
import {
  MessageCircle,
  ArrowRight,
  MapPin,
  ShieldCheck,
  Award,
  Activity,
  UserCheck,
  Phone,
} from 'lucide-react'
import { CLINIC_INFO, Lang } from '../data/clinicData'

interface HeroSectionProps {
  lang: Lang
}

export const HeroSection: React.FC<HeroSectionProps> = ({ lang }) => {
  const credentials = [
    {
      icon: Award,
      label: lang === 'en' ? 'Doctor & Master Qualified' : '博士及碩士專科資格',
      sub: lang === 'en' ? 'DPT (USA) · MSc (PolyU)' : '物理治療博士 · 手法碩士',
    },
    {
      icon: ShieldCheck,
      label: lang === 'en' ? 'HK & AU Registered' : '香港及澳洲雙重註冊',
      sub: lang === 'en' ? 'International Clinical Standards' : '具備澳洲執業臨床經驗',
    },
    {
      icon: Activity,
      label: lang === 'en' ? 'Diagnostic Ultrasound' : '即時肌骼超聲波造影',
      sub: lang === 'en' ? 'Precision Root-Cause Imaging' : '精準定位受損組織根源',
    },
    {
      icon: UserCheck,
      label: lang === 'en' ? '1-to-1 Physio Sessions' : '一對一專屬物理治療',
      sub: lang === 'en' ? 'One-Stop Central Clinic' : '中環一站式先進設備',
    },
  ]

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-[#F4F8F8] via-[#FAF9F6] to-[#FAF9F6] pt-10 pb-16 sm:pt-14 sm:pb-24"
    >
      {/* Subtle architectural clinic texture */}
      <div className="absolute inset-0 bg-clinic-slats opacity-60 pointer-events-none" />
      <div className="absolute -top-24 right-0 w-[520px] h-[520px] rounded-full bg-[#148499]/8 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-white border border-[#0B4F5C]/15 px-3.5 py-1.5 shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-[#148499]" />
              <span className="text-xs font-semibold tracking-wide text-[#0B4F5C]">
                {lang === 'en'
                  ? 'Central, Hong Kong · 2 mins from Sheung Wan MTR Exit E3'
                  : '香港中環專科診所 · 港鐵上環站 E3 出口步行約 2 分鐘'}
              </span>
            </div>

            <div className="space-y-3">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#9A743E]">
                {lang === 'en'
                  ? '醫理醫您 · 全心為您'
                  : 'WE CARE, WE CURE · PRECISION PHYSIOTHERAPY'}
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-tight text-slate-900 leading-[1.08]">
                {lang === 'en' ? (
                  <>
                    We Care, <span className="text-[#0B4F5C]">We Cure.</span>
                  </>
                ) : (
                  <>
                    醫理醫您，<span className="text-[#0B4F5C]">全心為您。</span>
                  </>
                )}
              </h1>
              <p className="text-lg sm:text-xl font-medium text-[#0B4F5C]/90">
                {lang === 'en'
                  ? 'Precision Musculoskeletal Pain & Sports Injury Physiotherapy'
                  : '精準診斷 · 精心治療 · 精華效果 — 肌骼痛症及運動創傷專科'}
              </p>
            </div>

            <p className="text-[15.5px] sm:text-base leading-relaxed text-slate-600 max-w-xl">
              {lang === 'en'
                ? 'We look forward to providing you with accurate diagnosis, focused and effective treatment, and high-quality 1-to-1 care. Led by Doctor and Master qualified physiotherapists with advanced diagnostic ultrasound and one-stop rehabilitation facilities, we target the root cause to truly cure your injuries.'
                : '我們期望為到診的您提供精準的診斷、對焦的有效治療和優質服務。我們注重專業培訓，物理治療師擁有博士和碩士專科學位，配以齊全且先進的肌骼超聲波及治療設備，務求為您提供一站式有效治療，徹底根治傷患。'}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 pt-1">
              <a
                href={CLINIC_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0B4F5C] hover:bg-[#083C46] text-white px-5 sm:px-7 py-3.5 text-[13.5px] sm:text-[15px] font-semibold shadow-md shadow-[#0B4F5C]/15 hover:shadow-lg transition-all whitespace-nowrap"
              >
                <MessageCircle className="w-4.5 h-4.5 text-[#7CE3F0] shrink-0" />
                <span>
                  {lang === 'en' ? 'Book via WhatsApp' : '立即 WhatsApp 預約診症'}
                </span>
              </a>

              <a
                href="#treatments"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-slate-50 text-slate-800 border border-slate-300/90 px-5 sm:px-6 py-3.5 text-[13.5px] sm:text-[15px] font-semibold transition-all whitespace-nowrap"
              >
                <span>{lang === 'en' ? 'Explore Treatments' : '瀏覽治療及儀器'}</span>
                <ArrowRight className="w-4 h-4 text-[#0B4F5C]" />
              </a>
            </div>

            {/* Direct Phone & Appointment Note */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs sm:text-sm text-slate-500">
              <a
                href="tel:+85296395826"
                className="inline-flex items-center gap-1.5 text-slate-700 font-medium hover:text-[#0B4F5C]"
              >
                <Phone className="w-4 h-4 text-[#0B4F5C]" />
                <span>{CLINIC_INFO.phoneDisplay}</span>
              </a>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#9A743E]" />
                <span>{CLINIC_INFO.mtrNote[lang]}</span>
              </span>
            </div>
          </div>

          {/* Right Real Clinic & Live Ultrasound Visual Showcase */}
          <div className="lg:col-span-6">
            <div className="relative space-y-4">
              {/* Primary Live Ultrasound Card */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-slate-900/10 border border-white/80 bg-white">
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src="images/physio/dr-alex-1.jpeg"
                    alt={
                      lang === 'en'
                        ? 'Dr. Alex Chan performing real-time musculoskeletal ultrasound assessment in Central, Hong Kong'
                        : '陳博士於中環診所進行即時肌骼超聲波造影檢查並講解影像'
                    }
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="bg-white/95 backdrop-blur-sm px-5 py-4 border-t border-slate-100 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#0B4F5C]">
                      {lang === 'en' ? 'Precision Imaging-Guided Care' : '超聲波造影精準導向'}
                    </p>
                    <p className="text-sm text-slate-600 mt-0.5">
                      {lang === 'en'
                        ? 'GE LOGIQ musculoskeletal ultrasound for real-time root-cause diagnosis'
                        : '高解像 GE LOGIQ 肌骼超聲波，即時透視傷患根源'}
                    </p>
                  </div>
                  <div className="hidden sm:flex shrink-0 items-center justify-center w-11 h-11 rounded-2xl bg-[#E7F4F6] text-[#0B4F5C]">
                    <Activity className="w-5 h-5" />
                  </div>
                </div>
              </div>

              {/* Clean Non-Overlapping Secondary Strip: Clinic Reception + Authority Metric */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch">
                <div className="sm:col-span-7 rounded-2xl bg-white p-2.5 shadow-md border border-slate-200/80 flex items-center gap-3.5">
                  <div className="w-24 aspect-[4/3] rounded-xl overflow-hidden shrink-0">
                    <img
                      src="images/clinic/reception.jpeg"
                      alt={
                        lang === 'en'
                          ? 'Dr Cure Physiotherapy Centre reception at China Insurance Group Building, Central'
                          : '醫理博士物理治療中心中環接待處'
                      }
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 pr-1">
                    <p className="text-xs font-bold text-[#083B45]">
                      {lang === 'en' ? 'Central Specialist Suite' : '中環專科治療中心'}
                    </p>
                    <p className="text-[11.5px] text-slate-500 mt-0.5 leading-snug">
                      {lang === 'en'
                        ? 'Rm 509, China Insurance Group Bldg, 141 Des Voeux Rd Central'
                        : '中環德輔道中141號中保集團大廈5樓509室'}
                    </p>
                  </div>
                </div>

                <div className="sm:col-span-5 rounded-2xl bg-[#083B45] text-white px-5 py-4 shadow-md border border-white/10 flex items-center gap-3.5">
                  <div className="text-3xl font-bold text-[#7CE3F0] leading-none shrink-0">60+</div>
                  <div className="text-xs leading-snug text-white/85">
                    <div className="font-semibold text-white">
                      {lang === 'en' ? 'Medical & University' : '大學及醫學會'}
                    </div>
                    <div>{lang === 'en' ? 'Workshops & TV Features' : '專業講座及電視專訪'}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Trust Credential Strip */}
        <div className="mt-14 sm:mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {credentials.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.label}
                className="flex items-start gap-3.5 rounded-2xl bg-white/90 border border-slate-200/75 px-5 py-4 shadow-2xs hover:border-[#0B4F5C]/30 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-[#E7F4F6] text-[#0B4F5C] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-slate-900">{item.label}</h2>
                  <p className="text-xs text-slate-500 mt-0.5">{item.sub}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
