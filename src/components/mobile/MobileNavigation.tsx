import { motion } from 'motion/react'
import { ListOrdered, Calculator, PieChart, BookOpen } from 'lucide-react'

export type TabId = 'lotacao' | 'simulador' | 'funil' | 'regra'

interface MobileNavigationProps {
  currentTab: TabId
  onSelectTab: (tab: TabId) => void
}

export function MobileNavigation({ currentTab, onSelectTab }: MobileNavigationProps) {
  const tabs: Array<{ id: TabId; label: string; icon: typeof ListOrdered }> = [
    { id: 'lotacao', label: 'Lotação', icon: ListOrdered },
    { id: 'simulador', label: 'Simular T2', icon: Calculator },
    { id: 'funil', label: 'Funil T1', icon: PieChart },
    { id: 'regra', label: 'A Regra', icon: BookOpen },
  ]

  return (
    <nav
      aria-label="Navegação Principal"
      className="fixed bottom-0 left-0 right-0 z-40 bg-white/90 backdrop-blur-2xl border-t border-slate-200/80 px-2 py-1.5 pb-safe shadow-lg"
    >
      <div className="flex items-center justify-around max-w-md mx-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon
          const isActive = currentTab === tab.id

          return (
            <button
              key={tab.id}
              onClick={() => onSelectTab(tab.id)}
              className={`relative flex flex-col items-center justify-center py-1.5 px-3 rounded-2xl transition-all duration-150 tap-active ${
                isActive ? 'text-sea font-bold' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <div className="relative">
                <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5]' : 'stroke-[1.75]'}`} />
                {isActive && (
                  <motion.div
                    layoutId="mobileTabPill"
                    className="absolute -inset-1.5 bg-sea/10 rounded-xl -z-10"
                    transition={{ type: 'spring', damping: 25, stiffness: 350 }}
                  />
                )}
              </div>
              <span className="text-[10px] mt-1 tracking-tight">{tab.label}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
