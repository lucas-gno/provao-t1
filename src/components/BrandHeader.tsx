export function BrandHeader() {
  return (
    <header className="relative flex flex-col items-center text-center px-4 pt-4 pb-2">
      <div className="relative mb-2">
        <img
          src="./logo-t1.png"
          alt="Mesmo Barco Provão T1"
          className="h-36 sm:h-44 w-auto object-contain mx-auto"
        />
      </div>

      <div className="space-y-0.5 max-w-xl">
        <p className="text-xs font-bold text-sea uppercase tracking-wider">
          OIPCE · PROVÃO T1 & FILA DA 2ª TURMA
        </p>
        <p className="text-xs text-ink-muted">
          Auditoria da Classificação Final e Lotação Oficial (Edital 01/2025)
        </p>
      </div>
    </header>
  )
}
