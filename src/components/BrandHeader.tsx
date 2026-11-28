export function BrandHeader() {
  return (
    <header className="relative flex flex-col items-center text-center px-4 pt-6 pb-4 sm:pt-10 sm:pb-6">
      <div className="relative group mb-3">
        <div className="absolute -inset-1 bg-gradient-to-r from-sea/30 to-emerald-400/30 rounded-3xl blur-md opacity-75 group-hover:opacity-100 transition duration-300"></div>
        <img
          src="./logo-t1.jpg"
          alt="CFP T1 Mesmo Barco"
          className="relative h-28 w-auto sm:h-36 rounded-2xl object-cover shadow-lg border border-white/60"
        />
      </div>

      <div className="space-y-1 max-w-xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sea/10 border border-sea/20 text-sea text-xs font-bold tracking-wide uppercase">
          <span className="w-2 h-2 rounded-full bg-sea animate-pulse"></span>
          Auditoria Oficial da T1 · PC/CE
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-ink tracking-tight">
          Mesmo Barco <span className="text-sea font-black">Provão T1</span>
        </h1>
        <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
          Entenda a classificação final, a ponderação real do curso e a ordem de escolha de lotação dos 562 investigadores empossados.
        </p>
      </div>
    </header>
  )
}
