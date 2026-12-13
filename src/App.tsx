import { useState } from 'react'
import { Lang } from './data/clinicData'
import { Navbar } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { ClinicPhilosophySection } from './components/ClinicPhilosophySection'
import { PhysioSection } from './components/PhysioSection'
import { ServicesSection } from './components/ServicesSection'
import { TreatmentsSection } from './components/TreatmentsSection'
import { MediaAndEducationSection } from './components/MediaAndEducationSection'
import { ContactSection } from './components/ContactSection'
import { Footer } from './components/Footer'

export default function App() {
  const [lang, setLang] = useState<Lang>('en')

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-slate-900 overflow-x-clip">
      <Navbar lang={lang} setLang={setLang} />
      <main className="flex-1">
        <HeroSection lang={lang} />
        <ClinicPhilosophySection lang={lang} />
        <PhysioSection lang={lang} />
        <ServicesSection lang={lang} />
        <TreatmentsSection lang={lang} />
        <MediaAndEducationSection lang={lang} />
        <ContactSection lang={lang} />
      </main>
      <Footer lang={lang} />
    </div>
  )
}
