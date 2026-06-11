import Hero from './components/Hero'
import EventCarousel from './components/EventCarousel'
import HowToJoin from './components/HowToJoin'
import TrustSection from './components/TrustSection'
import StickyCTA from './components/StickyCTA'
import LanguageSwitcher from './components/LanguageSwitcher'
import { useLang } from './context/LanguageContext'

export default function App() {
  const { t } = useLang()
  return (
    <div className="bg-ink overflow-x-hidden">
      <LanguageSwitcher />
      <Hero />
      <EventCarousel />
      <HowToJoin />
      <TrustSection />
      <p className="text-center font-body text-ice/20 text-xs px-6 py-6 leading-relaxed pb-24">
        {t.footer}
      </p>
      <StickyCTA />
    </div>
  )
}
