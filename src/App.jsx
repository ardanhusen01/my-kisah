import { MotionConfig } from 'framer-motion'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import SectionShells from './components/SectionShells.jsx'
import { AudioProvider } from './context/AudioContext.jsx'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AudioProvider>
        <div className="flex min-h-dvh flex-col bg-canvas text-ink">
          <a
            href="#top"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-sm focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
          >
            Loncat ke konten utama
          </a>

          <Header />

          <main id="top" className="flex-1 scroll-mt-16 overflow-x-clip">
            <Hero />
            <SectionShells />
          </main>

          <Footer />
        </div>
      </AudioProvider>
    </MotionConfig>
  )
}
