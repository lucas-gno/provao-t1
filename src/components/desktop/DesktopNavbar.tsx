import { motion } from 'motion/react'
import type { TabId } from '../mobile/MobileNavigation'
import { ListOrdered, Calculator, PieChart, BookOpen, Search } from 'lucide-react'

interface DesktopNavbarProps {
  currentTab: TabId
  onSelectTab: (tab: TabId) => void
  onFocusSearch?: () => void
}

export function DesktopNavbar({
  currentTab,
  onSelectTab,
  onFocusSearch,
}: DesktopNavbarProps) {
  const tabs: Array<{ id: TabId; label: string; icon: typeof ListOrdered }> = [
    { id: 'lotacao', label: 'Ordem de Lotação', icon: ListOrdered },
    { id: 'simulador', label: 'Simulador T2', icon: Calculator },
    { id: 'funil', label: 'Funil e Vagas', icon: PieChart },
    { id: 'regra', label: 'A Regra Explicada', icon: BookOpen },
  ]

  return (
    <header className="sticky top-0 z-40 w-full glass-header">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
        {/* Brand identity */}
        <div className="flex items-center gap-3 shrink-0">
          <img
            src="./logo-t1.jpg"
            alt="Logo Provão T1"
            className="w-10 h-10 rounded-xl object-cover border border-slate-200/80 shadow-xs"
          />
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-base text-ink tracking-tight">
                Mesmo Barco
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-sea text-white uppercase tracking-wider">
                Provão T1
              </span>
            </div>
            <p className="text-[11px] text-slate-500 font-medium">
              Auditoria de Lotação · Investigador PC/CE
            </p>
          </div>
        </div>

        {/* Desktop Tab links with spring indicator */}
        <nav aria-label="Navegação Desktop" className="flex items-center gap-1.5 bg-slate-100/80 p-1.5 rounded-2xl border border-slate-200/60 shadow-xs">
          {tabs.map((tab) => {
            const Icon = tab.icon
            const isActive = currentTab === tab.id

            return (
              <button
                key={tab.id}
                onClick={() => onSelectTab(tab.id)}
                className={`relative flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-150 ${
                  isActive ? 'text-sea' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="desktopTabActive"
                    className="absolute inset-0 bg-white rounded-xl shadow-xs border border-slate-200/80 -z-10"
                    transition={{ type: 'spring', damping: 25, stiffness: 350 }}
                  />
                )}
                <Icon className={`w-4 h-4 ${isActive ? 'text-sea' : 'text-slate-400'}`} />
                <span>{tab.label}</span>
              </button>
            )
          })}
        </nav>

        {/* Quick Search Shortcut */}
        {onFocusSearch && (
          <button
            onClick={onFocusSearch}
            className="hidden lg:flex items-center gap-2 px-3.5 py-1.5 rounded-xl border border-slate-200 bg-white text-xs text-slate-500 hover:border-sea/30 hover:text-slate-800 transition-colors shadow-2xs"
          >
            <Search className="w-3.5 h-3.5" />
            <span>Buscar candidato...</span>
            <kbd className="px-1.5 py-0.5 rounded bg-slate-100 text-[10px] font-mono font-semibold text-slate-400 border border-slate-200">
              /
            </kbd>
          </button>
        )}
      </div>
    </header>
  )
}
