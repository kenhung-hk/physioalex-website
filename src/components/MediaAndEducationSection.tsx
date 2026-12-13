import React, { useState, useEffect } from 'react'
import { Play, Tv, BookOpen, X, Camera, ChevronLeft, ChevronRight } from 'lucide-react'
import {
  TV_APPEARANCES,
  LECTURE_HIGHLIGHTS,
  GALLERY_PHOTOS,
  TvAppearance,
  Lang,
} from '../data/clinicData'

interface MediaAndEducationSectionProps {
  lang: Lang
}

export const MediaAndEducationSection: React.FC<MediaAndEducationSectionProps> = ({ lang }) => {
  const [activeVideo, setActiveVideo] = useState<TvAppearance | null>(null)
  const [galleryIndex, setGalleryIndex] = useState<number | null>(null)

  useEffect(() => {
    if (!activeVideo && galleryIndex === null) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveVideo(null)
        setGalleryIndex(null)
      }
      if (galleryIndex !== null) {
        if (e.key === 'ArrowRight') setGalleryIndex((i) => (i === null ? null : (i + 1) % GALLERY_PHOTOS.length))
        if (e.key === 'ArrowLeft')
          setGalleryIndex((i) => (i === null ? null : (i - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length))
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeVideo, galleryIndex])

  return (
    <section id="media" className="py-20 sm:py-28 bg-white border-y border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Part 1: TV Sharing (9 Real RTHK & TVB Broadcasts) */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="space-y-2.5 max-w-2xl">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#0B4F5C]">
                <Tv className="w-3.5 h-3.5 text-[#B08D57]" />
                {lang === 'en' ? 'Media & Public Health Education' : '電視健康節目分享'}
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                {lang === 'en' ? 'TV Sharing (RTHK & TVB)' : '電視節目專訪 (港台 & TVB)'}
              </h2>
              <p className="text-[15px] text-slate-600">
                {lang === 'en'
                  ? 'Dr. Alex Chan regularly shares evidence-based physiotherapy guidance on Hong Kong television. Click any episode to watch directly.'
                  : '陳博士多次獲邀擔任香港電台及無綫電視健康節目嘉賓，深入淺出講解常見都市痛症。點擊以下任何一集即可即時播放。'}
              </p>
            </div>
            <div className="text-xs font-semibold text-slate-500 bg-[#FAF9F6] border border-slate-200 rounded-full px-4 py-2 self-start md:self-auto">
              {lang === 'en' ? '9 Featured TV Broadcasts' : '精選 9 集電視節目重溫'}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {TV_APPEARANCES.map((ep) => (
              <button
                key={ep.id}
                type="button"
                onClick={() => setActiveVideo(ep)}
                className="group text-left rounded-2xl bg-[#FAF9F6] hover:bg-[#083B45] border border-slate-200/80 hover:border-[#083B45] p-5 transition-all duration-300 flex flex-col justify-between gap-5 cursor-pointer shadow-2xs hover:shadow-xl"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-full bg-[#E7F4F6] group-hover:bg-white/15 text-[#0B4F5C] group-hover:text-[#7CE3F0] px-3 py-1 text-[11px] font-bold transition-colors">
                      {ep.channel}
                    </span>
                    <span className="text-xs font-mono text-slate-400 group-hover:text-white/70 transition-colors">
                      {ep.date}
                    </span>
                  </div>

                  <div>
                    <p className="text-xs font-medium text-slate-500 group-hover:text-white/70 transition-colors">
                      {ep.program[lang]}
                    </p>
                    <h3 className="text-base sm:text-[17px] font-bold text-slate-900 group-hover:text-white mt-1 leading-snug transition-colors">
                      {ep.topic[lang]}
                    </h3>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-200/70 group-hover:border-white/15 transition-colors">
                  <span className="text-xs font-semibold text-[#0B4F5C] group-hover:text-[#7CE3F0] transition-colors">
                    {lang === 'en' ? 'Watch Episode' : '觀看節目片段'}
                  </span>
                  <span className="w-9 h-9 rounded-full bg-white group-hover:bg-[#148499] text-[#0B4F5C] group-hover:text-white shadow-xs flex items-center justify-center transition-all">
                    <Play className="w-4 h-4 fill-current ml-0.5" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Part 2: Academic Lectures & International Teaching */}
        <div className="rounded-3xl bg-[#FAF9F6] border border-slate-200/80 p-6 sm:p-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
            <div className="space-y-2 max-w-2xl">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#9A743E]">
                <BookOpen className="w-3.5 h-3.5" />
                {lang === 'en' ? 'Clinical Leadership & Teaching' : '大學客席教學及醫學會培訓'}
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-slate-900">
                {lang === 'en'
                  ? '60+ University Lectures & International Workshops'
                  : '逾 60 場海內外醫學講座及超聲波培訓'}
              </h3>
              <p className="text-sm sm:text-[15px] text-slate-600">
                {lang === 'en'
                  ? 'Trusted to train fellow physiotherapists, orthopaedic surgeons, and pain specialists across Hong Kong, Korea, Taiwan, Mainland China, and Southeast Asia.'
                  : '長期獲香港骨科醫學院、香港中文大學、韓國高麗大學及多個亞洲醫學組織邀請擔任導師及講者，推動肌骼超聲波臨床應用。'}
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {LECTURE_HIGHLIGHTS.map((item) => (
              <div
                key={item.title.en}
                className="rounded-2xl bg-white border border-slate-200/75 p-5 hover:border-[#0B4F5C]/30 transition-colors"
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-bold text-[#0B4F5C]">{item.org}</span>
                  <span className="text-[11px] font-semibold text-[#9A743E] bg-[#F3EFE8] px-2.5 py-0.5 rounded-full">
                    {item.tag[lang]}
                  </span>
                </div>
                <p className="text-sm font-medium text-slate-800 leading-relaxed">
                  {item.title[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Part 3: Full-Resolution Workshop & Clinic Gallery (Replacing blurry 300x300 carousel) */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#0B4F5C]">
                <Camera className="w-3.5 h-3.5 text-[#B08D57]" />
                {lang === 'en' ? 'Clinical & Workshop Gallery' : '專業培訓及診所實況'}
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-slate-900">
                {lang === 'en' ? 'Moments in Practice & Education' : '臨床實踐與教學花絮'}
              </h3>
            </div>
            <p className="text-xs text-slate-500">
              {lang === 'en' ? 'Click any photo to view full resolution' : '點擊相片放大瀏覽原圖'}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-4">
            {GALLERY_PHOTOS.map((photo, idx) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => setGalleryIndex(idx)}
                className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/80 cursor-pointer text-left"
              >
                <img
                  src={photo.src}
                  alt={photo.label[lang]}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
                  <span className="text-xs font-medium text-white">{photo.label[lang]}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Vimeo Episode Modal Player */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/88 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-slate-900 rounded-3xl overflow-hidden border border-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-white/10">
              <div>
                <p className="text-xs font-semibold text-[#7CE3F0]">
                  {activeVideo.program[lang]} · {activeVideo.date}
                </p>
                <h4 className="text-sm sm:text-base font-bold text-white mt-0.5">
                  {activeVideo.topic[lang]}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer shrink-0"
                aria-label="Close video"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="aspect-video bg-black">
              <iframe
                src={`https://player.vimeo.com/video/${activeVideo.vimeoId}?autoplay=1&title=0&byline=0&portrait=0`}
                title={activeVideo.topic[lang]}
                className="w-full h-full"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}

      {/* Gallery Lightbox */}
      {galleryIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setGalleryIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-slate-900 rounded-2xl overflow-hidden border border-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setGalleryIndex(null)}
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center cursor-pointer"
              aria-label="Close photo"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={GALLERY_PHOTOS[galleryIndex].src}
              alt={GALLERY_PHOTOS[galleryIndex].label[lang]}
              className="w-full max-h-[78vh] object-contain bg-slate-950"
            />
            <div className="px-5 py-3.5 bg-slate-900 flex items-center justify-between gap-4">
              <span className="text-sm font-medium text-white">
                {GALLERY_PHOTOS[galleryIndex].label[lang]}
              </span>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setGalleryIndex((galleryIndex - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length)
                  }
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                  aria-label="Previous photo"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-xs text-white/70 font-mono">
                  {galleryIndex + 1}/{GALLERY_PHOTOS.length}
                </span>
                <button
                  type="button"
                  onClick={() => setGalleryIndex((galleryIndex + 1) % GALLERY_PHOTOS.length)}
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                  aria-label="Next photo"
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
