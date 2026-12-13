import React, { useState } from 'react'
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  ExternalLink,
  Instagram,
  Train,
  Send,
  CheckCircle2,
  Copy,
} from 'lucide-react'
import { CLINIC_INFO, Lang } from '../data/clinicData'

interface ContactSectionProps {
  lang: Lang
}

const SERVICE_OPTIONS = [
  { value: 'MSK Ultrasound & Root-Cause Assessment', en: 'MSK Ultrasound & Root-Cause Assessment', zh: '肌骼超聲波及痛症評估' },
  { value: 'Neck / Back / Sciatica / Spine Pain', en: 'Neck / Back / Sciatica / Spine Pain', zh: '頸背痛 / 坐骨神經痛 / 脊椎問題' },
  { value: 'Sports Injury & Rehabilitation', en: 'Sports Injury & Rehabilitation', zh: '運動創傷及復健治療' },
  { value: 'Shoulder / Elbow / Wrist / Knee / Ankle Pain', en: 'Shoulder / Elbow / Wrist / Knee / Ankle Pain', zh: '肩膊 / 手肘 / 手腕 / 膝頭 / 腳踝痛症' },
  { value: 'Shockwave / Laser / RF Fascia / Dry Needling', en: 'Shockwave / Laser / RF Fascia / Dry Needling', zh: '衝擊波 / 激光 / 射頻筋膜 / 乾針治療' },
  { value: 'General Inquiry / Public Talk', en: 'General Inquiry / Public Talk', zh: '一般查詢 / 講座合作' },
]

export const ContactSection: React.FC<ContactSectionProps> = ({ lang }) => {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [concern, setConcern] = useState(SERVICE_OPTIONS[0].value)
  const [preferredTime, setPreferredTime] = useState('')
  const [notes, setNotes] = useState('')
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)

  const buildBookingMessage = () => {
    const lines =
      lang === 'en'
        ? [
            'Hello Dr Cure Physiotherapy Centre, I would like to book an appointment:',
            name ? `• Name: ${name}` : null,
            phone ? `• Phone: ${phone}` : null,
            `• Concern / Service: ${concern}`,
            preferredTime ? `• Preferred Date & Time: ${preferredTime}` : null,
            notes ? `• Notes: ${notes}` : null,
          ]
        : [
            '您好，醫理博士物理治療中心，我想預約物理治療診症：',
            name ? `• 姓名：${name}` : null,
            phone ? `• 聯絡電話：${phone}` : null,
            `• 痛症 / 服務項目：${SERVICE_OPTIONS.find((o) => o.value === concern)?.zh ?? concern}`,
            preferredTime ? `• 期望日期及時段：${preferredTime}` : null,
            notes ? `• 備註：${notes}` : null,
          ]
    return lines.filter(Boolean).join('\n')
  }

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const msg = encodeURIComponent(buildBookingMessage())
    const url = `${CLINIC_INFO.whatsappUrl}?text=${msg}`
    setSubmittedUrl(url)
    setCopied(false)
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(buildBookingMessage())
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      // Clipboard API fallback ignored cleanly
    }
  }

  const handleEmailFallback = () => {
    const subject = encodeURIComponent(
      lang === 'en'
        ? 'Appointment Request — Dr Cure Physiotherapy Centre'
        : '預約查詢 — 醫理博士物理治療中心'
    )
    const body = encodeURIComponent(buildBookingMessage())
    window.location.href = `mailto:${CLINIC_INFO.email}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="py-20 sm:py-28 bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-2xl space-y-3 mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#0B4F5C]">
            {lang === 'en' ? 'Visit & Book an Appointment' : '診所地址及預約方式'}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            {lang === 'en' ? 'Contact Us in Central, Hong Kong' : '聯絡我們 · 中環專科診所'}
          </h2>
          <p className="text-[15.5px] text-slate-600 leading-relaxed">
            {lang === 'en'
              ? 'All consultations are 1-to-1 and by appointment only. Reach us directly via WhatsApp or phone for the fastest confirmation.'
              : '所有物理治療均為一對一專屬診症，敬請預約。歡迎直接透過 WhatsApp 或致電查詢及安排最快診症時段。'}
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Clinic Details + Clean Working Map + Related Links */}
          <div className="lg:col-span-7 space-y-6">
            {/* Contact Info Card */}
            <div className="rounded-3xl bg-white border border-slate-200/80 p-6 sm:p-8 shadow-2xs grid sm:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#E7F4F6] text-[#0B4F5C] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">
                      {lang === 'en' ? 'Clinic Address' : '診所地址'}
                    </h3>
                    <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                      {CLINIC_INFO.addressFull[lang]}
                    </p>
                    <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B4F5C] mt-2 bg-[#E7F4F6]/80 px-2.5 py-1 rounded-full">
                      <Train className="w-3.5 h-3.5" />
                      {CLINIC_INFO.mtrNote[lang]}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#E7F4F6] text-[#0B4F5C] flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">
                      {lang === 'en' ? 'Opening Hours' : '應診時間'}
                    </h3>
                    <p className="text-sm font-semibold text-slate-800 mt-1">
                      {CLINIC_INFO.hours[lang]}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">{CLINIC_INFO.hoursNote[lang]}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#E7F4F6] text-[#0B4F5C] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">
                      {lang === 'en' ? 'Phone & WhatsApp' : '電話及 WhatsApp'}
                    </h3>
                    <div className="mt-1 space-y-1">
                      <a
                        href="tel:+85296395826"
                        className="block text-sm font-semibold text-slate-800 hover:text-[#0B4F5C]"
                      >
                        (+852) 9639 5826
                      </a>
                      <a
                        href="tel:+85236902900"
                        className="block text-sm text-slate-600 hover:text-[#0B4F5C]"
                      >
                        (+852) 3690 2900
                      </a>
                    </div>
                    <a
                      href={CLINIC_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 hover:text-emerald-800 mt-2"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      {lang === 'en' ? 'Chat on WhatsApp →' : '立即 WhatsApp 對話 →'}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#E7F4F6] text-[#0B4F5C] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">
                      {lang === 'en' ? 'Email' : '電郵查詢'}
                    </h3>
                    <a
                      href={`mailto:${CLINIC_INFO.email}`}
                      className="text-sm text-slate-600 hover:text-[#0B4F5C] mt-1 block break-all"
                    >
                      {CLINIC_INFO.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Clean Interactive Map (OpenStreetMap — no broken Google API overlay) */}
            <div className="rounded-3xl bg-white border border-slate-200/80 overflow-hidden shadow-2xs">
              <div className="aspect-[16/9] sm:aspect-[16/8] w-full bg-slate-100 relative">
                <iframe
                  title="China Insurance Group Building, 141 Des Voeux Road Central, Hong Kong"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=114.1496%2C22.2838%2C114.1576%2C22.2886&layer=mapnik&marker=22.28618%2C114.15362"
                  className="w-full h-full border-0"
                  loading="lazy"
                />
              </div>
              <div className="px-5 py-3.5 bg-white border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs sm:text-sm font-medium text-slate-700">
                  {lang === 'en'
                    ? 'China Insurance Group Building (中保集團大廈), 141 Des Voeux Rd Central'
                    : '香港中環德輔道中 141 號中保集團大廈 5 樓 509 室'}
                </span>
                <a
                  href={CLINIC_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B4F5C] hover:text-[#083B45]"
                >
                  <span>{lang === 'en' ? 'Open in Google Maps' : '於 Google Maps 開啟導航'}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Related Links (Instagram & AADUM Academy) */}
            <div className="grid sm:grid-cols-2 gap-4">
              <a
                href={CLINIC_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl bg-white border border-slate-200/80 hover:border-[#0B4F5C]/35 p-4 flex items-center gap-4 shadow-2xs transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600 text-white flex items-center justify-center shrink-0">
                  <Instagram className="w-6 h-6" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-slate-400">Instagram</div>
                  <div className="text-sm font-bold text-slate-900 group-hover:text-[#0B4F5C] truncate">
                    Dr. Alex Chan ({CLINIC_INFO.instagramHandle})
                  </div>
                </div>
              </a>

              <a
                href={CLINIC_INFO.aadumUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl bg-white border border-slate-200/80 hover:border-[#0B4F5C]/35 p-4 flex items-center gap-4 shadow-2xs transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-200/80 p-1.5 flex items-center justify-center shrink-0 overflow-hidden">
                  <img
                    src="images/links/aadum-logo.png"
                    alt="The Asia Academy of Diagnostic Ultrasound & MSK Disorders"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-slate-400">
                    {lang === 'en' ? 'Academic Partner' : '亞洲超聲波造影及肌骼痛症研究中心'}
                  </div>
                  <div className="text-sm font-bold text-slate-900 group-hover:text-[#0B4F5C] line-clamp-1">
                    {lang === 'en' ? 'AADUM (aadum.co)' : 'AADUM 專業超聲波培訓'}
                  </div>
                </div>
              </a>
            </div>
          </div>

          {/* Right Column: Instant WhatsApp Appointment Builder */}
          <div className="lg:col-span-5">
            <form
              onSubmit={handleWhatsAppSubmit}
              className="rounded-3xl bg-white border border-slate-200/85 shadow-lg shadow-slate-900/5 p-6 sm:p-8 space-y-5"
            >
              <div className="space-y-1.5 pb-4 border-b border-slate-100">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0B4F5C]">
                  <MessageCircle className="w-3.5 h-3.5" />
                  {lang === 'en' ? 'Fast Appointment Request' : '快速預約申請'}
                </span>
                <h3 className="text-xl font-bold text-slate-900">
                  {lang === 'en' ? 'Book Your 1-to-1 Consultation' : '預約一對一物理治療診症'}
                </h3>
                <p className="text-xs text-slate-500">
                  {lang === 'en'
                    ? 'Fill in your details below to send a pre-filled booking message directly to our clinic WhatsApp (+852 9639 5826).'
                    : '填寫以下資料後點擊預約，系統將自動為您填妥預約內容並跳轉至診所 WhatsApp (+852 9639 5826)。'}
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label htmlFor="patient-name" className="block text-xs font-bold text-slate-700 mb-1.5">
                    {lang === 'en' ? 'Your Name' : '姓名'}
                  </label>
                  <input
                    id="patient-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={lang === 'en' ? 'e.g. Chris Wong' : '例如：陳先生 / 李小姐'}
                    className="w-full rounded-xl border border-slate-300/90 bg-[#FAF9F6] px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B4F5C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B4F5C]/15"
                  />
                </div>

                <div>
                  <label htmlFor="patient-phone" className="block text-xs font-bold text-slate-700 mb-1.5">
                    {lang === 'en' ? 'Contact Number' : '聯絡電話'}
                  </label>
                  <input
                    id="patient-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={lang === 'en' ? '+852 XXXX XXXX' : '9XXX XXXX'}
                    className="w-full rounded-xl border border-slate-300/90 bg-[#FAF9F6] px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B4F5C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B4F5C]/15"
                  />
                </div>

                <div>
                  <label htmlFor="patient-concern" className="block text-xs font-bold text-slate-700 mb-1.5">
                    {lang === 'en' ? 'Primary Concern / Service' : '痛症部位 / 查詢服務'}
                  </label>
                  <select
                    id="patient-concern"
                    value={concern}
                    onChange={(e) => setConcern(e.target.value)}
                    className="w-full rounded-xl border border-slate-300/90 bg-[#FAF9F6] px-4 py-2.5 text-sm text-slate-900 focus:border-[#0B4F5C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B4F5C]/15"
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt[lang]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="patient-time" className="block text-xs font-bold text-slate-700 mb-1.5">
                    {lang === 'en' ? 'Preferred Day & Time' : '期望預約日期及時段'}
                  </label>
                  <input
                    id="patient-time"
                    type="text"
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    placeholder={
                      lang === 'en'
                        ? 'e.g. Weekday lunch 1:00pm or Saturday morning'
                        : '例如：平日午膳時段 / 星期六上午'
                    }
                    className="w-full rounded-xl border border-slate-300/90 bg-[#FAF9F6] px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B4F5C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B4F5C]/15"
                  />
                </div>

                <div>
                  <label htmlFor="patient-notes" className="block text-xs font-bold text-slate-700 mb-1.5">
                    {lang === 'en' ? 'Brief Symptom Notes (Optional)' : '痛症簡述（選填）'}
                  </label>
                  <textarea
                    id="patient-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={
                      lang === 'en'
                        ? 'Share how long the pain has lasted or any recent scan/injury...'
                        : '簡述痛症持續時間、受傷經過或過往檢查報告...'
                    }
                    className="w-full rounded-xl border border-slate-300/90 bg-[#FAF9F6] px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B4F5C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B4F5C]/15 resize-none"
                  />
                </div>
              </div>

              <div className="space-y-2.5 pt-1">
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#0B4F5C] hover:bg-[#083C46] text-white px-5 py-3.5 text-[13.5px] sm:text-sm font-bold shadow-md shadow-[#0B4F5C]/15 transition-all cursor-pointer whitespace-nowrap"
                >
                  <MessageCircle className="w-4.5 h-4.5 text-[#7CE3F0] shrink-0" />
                  <span>
                    {lang === 'en' ? 'Book via WhatsApp' : '經 WhatsApp 發送預約'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={handleEmailFallback}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-slate-100 hover:bg-slate-200/80 text-slate-700 px-6 py-2.5 text-xs font-semibold transition-colors cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>
                    {lang === 'en' ? 'Or Send Request via Email' : '或透過電郵發送預約查詢'}
                  </span>
                </button>
              </div>

              {submittedUrl && (
                <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 space-y-2.5 text-xs">
                  <div className="flex items-start gap-2 text-emerald-900 font-semibold">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>
                      {lang === 'en'
                        ? 'Your booking message is ready for WhatsApp!'
                        : '預約訊息已準備就緒並跳轉至 WhatsApp！'}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 py-1.5 font-semibold"
                    >
                      <ExternalLink className="w-3 h-3" />
                      {lang === 'en' ? 'Open WhatsApp Directly' : '直接開啟 WhatsApp'}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex items-center gap-1.5 rounded-full bg-white border border-emerald-200 hover:bg-emerald-100/60 text-emerald-900 px-3.5 py-1.5 font-semibold cursor-pointer"
                    >
                      <Copy className="w-3 h-3" />
                      {copied
                        ? lang === 'en'
                          ? 'Copied!'
                          : '已複製！'
                        : lang === 'en'
                          ? 'Copy Message'
                          : '複製預約內容'}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
