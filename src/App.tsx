import { useState } from 'react'
import { usePlatform } from './lib/platform'
import type { TabId } from './components/mobile/MobileNavigation'
import { MobileNavigation } from './components/mobile/MobileNavigation'
import { DesktopNavbar } from './components/desktop/DesktopNavbar'
import { BrandHeader } from './components/BrandHeader'
import { DisclaimerBanner } from './components/DisclaimerBanner'
import { LotacaoView } from './views/LotacaoView'
import { SimuladorView } from './views/SimuladorView'
import { FunilView } from './views/FunilView'
import { RegraView } from './views/RegraView'
import { Heart, Shield } from 'lucide-react'

export function App() {
  const [currentTab, setCurrentTab] = useState<TabId>('lotacao')
  const { isMobile, isDesktop } = usePlatform()

  const handleFocusSearch = () => {
    setCurrentTab('lotacao')
    setTimeout(() => {
      const searchInput = document.querySelector<HTMLInputElement>(
        'input[type="text"]'
      )
      if (searchInput) {
        searchInput.focus()
      }
    }, 100)
  }

  return (
    <div className="min-h-screen bg-paper text-ink flex flex-col font-sans">
      {/* Top Navigation for Desktop */}
      {isDesktop && (
        <DesktopNavbar
          currentTab={currentTab}
          onSelectTab={setCurrentTab}
          onFocusSearch={handleFocusSearch}
        />
      )}

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-4 sm:py-6 space-y-6">
        {/* On Mobile: Render prominent brand header */}
        {isMobile && <BrandHeader />}

        {/* Forensic Methodology & Disclaimer Banner */}
        <DisclaimerBanner />

        {/* View Switcher */}
        {currentTab === 'lotacao' && <LotacaoView />}
        {currentTab === 'simulador' && <SimuladorView />}
        {currentTab === 'funil' && <FunilView />}
        {currentTab === 'regra' && <RegraView />}
      </main>

      {/* Bottom Navigation for Mobile */}
      {isMobile && (
        <MobileNavigation currentTab={currentTab} onSelectTab={setCurrentTab} />
      )}

      {/* Footer */}
      <footer className="w-full border-t border-slate-200/80 bg-white/60 py-6 px-4 text-center text-xs text-slate-500 mb-16 md:mb-0">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-sea" />
            <span className="font-bold text-ink">Mesmo Barco · Provão T1</span>
            <span className="text-slate-400">|</span>
            <span>Edital 01/2025 · Investigador de Polícia PC/CE</span>
          </div>

          <div className="flex items-center gap-1.5 text-slate-500">
            <span>Desenvolvido com</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline" />
            <span>para a família Mesmo Barco (T1 e T2)</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
