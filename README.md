<br />
<div align="center">
  <a href="https://github.com/lucas-gno/provao-t1">
    <img src="public/logo-t1.png" alt="Mesmo Barco · Provão T1" width="180">
  </a>

<h3 align="center">Mesmo Barco · Provão T1</h3>

  <p align="center">
    Auditoria forense da classificação final e simulação preditiva de lotação para a Polícia Civil do Estado do Ceará (Edital 01/2025)
    <br />
    <a href="https://lucas-gno.github.io/provao-t1/"><strong>Acessar o aplicativo em produção</strong></a>
    <br />
    <br />
  </p>
</div>

## Sobre o projeto

O **Mesmo Barco · Provão T1** é uma plataforma analítica desenvolvida para auditar a ordem de convocação para escolha de lotação da Turma 1 (T1) e simular cenários de lotação para a Turma 2 (T2) do concurso de Oficial Investigador de Polícia da PC-CE (Edital 01/2025).

Após a conclusão do Curso de Formação Profissional (CFP) da Turma 1 na Academia Estadual de Segurança Pública (AESP), a publicação dos atos de convocação para escolha de vagas pela COGEP/SSPDS gerou incertezas entre os candidatos devido à ausência de memória de cálculo detalhada. Questões sobre o peso do Provão frente à nota do concurso e o funcionamento da alternância legal de vagas reservadas (cotas raciais e PcD) motivaram a construção de uma base de auditoria independente.

Este repositório consolida o cruzamento integral dos editais oficiais pré-CFP, os resultados nominais dos exames da AESP (Comunicados 284/2026 e 335/2026) e a lista oficial de convocação para as 562 vagas da T1. A partir desses dados, a solução valida a aderência da regra de ponderação (aproximação empírica de 15:1) e o algoritmo legal de intercalação de cotas, oferecendo ainda aos 1.430 candidatos remanescentes da Turma 2 um simulador preditivo de escolha de vagas.

A aplicação web interativa está disponível em [lucas-gno.github.io/provao-t1](https://lucas-gno.github.io/provao-t1/).

## Arquitetura e design técnico

A solução opera como uma Single Page Application (SPA) estática de alta performance, construída com React 19, TypeScript e Tailwind CSS, hospedada via CDN no GitHub Pages.

O pipeline de dados parte da extração e higienização dos atos publicados em Diário Oficial do Estado (DOE) e comunicados da AESP, gerando modelos tabulares indexados em JSON. O motor de domínio client-side executa os algoritmos de ponderação, desempate e intercalação de cotas em milissegundos, com busca tolerante a falhas via Fuse.js.

```mermaid
flowchart LR
  subgraph sources [Fontes Oficiais]
    CEV[Classificação Concurso]
    AESP[Provão AESP T1]
    COGEP[Convocação Lotação]
  end
  subgraph etl [Pipeline & Dados]
    Python[ETL & Normalização]
    JSON[Datasets JSON Otimizados]
  end
  subgraph engine [Motor de Auditoria & Projeção]
    Ponderacao[Ponderação Empírica 15:1]
    Mosaico[Mosaico Legal de Cotas]
    Simulador[Simulador Preditivo T2]
  end
  subgraph app [Aplicação SPA]
    Lotacao[Auditoria de Lotação]
    SimuladorUI[Simulador da Fila T2]
    Funil[Funil & Vagas Regionais]
    Regras[Memorial da Regra]
  end
  CEV --> Python
  AESP --> Python
  COGEP --> Python
  Python --> JSON
  JSON --> Ponderacao
  JSON --> Mosaico
  JSON --> Simulador
  Ponderacao --> Lotacao
  Mosaico --> Lotacao
  Mosaico --> SimuladorUI
  Simulador --> SimuladorUI
  JSON --> Funil
  Ponderacao --> Regras
```

### Modelagem Analítica

1. **Pilar da Ponderação Empírica (15:1):**
   A classificação final oficial não utilizou soma direta (1:1). As análises estatísticas demonstram aderência de **99,64%** (557 de 559 pares estritamente consistentes) à relação empírica onde a nota do concurso responde por ~93,75% e o provão por ~6,25%:
   $$\text{Score Estimado} = \text{Nota Concurso} + \frac{\text{Nota Provão}}{15.0}$$
   *Ressalva de integridade técnica:* Como os órgãos oficiais (AESP/COGEP) não publicaram a fórmula administrativa interna (que pode incluir conceitos ou pesos de disciplinas práticas), a equação acima constitui uma aproximação estatística reversa para preencher essa lacuna informativa.

2. **Mosaico das Cotas e Alternância Legal:**
   A distribuição das vagas obedece à intercalação estrita de ações afirmativas:
   * **Cota Negro (20%):** Ocupa os slots com terminação em 3 e 8 ($s \pmod 5 \in \{3, 8\}$).
   * **Cota PcD (5%):** Ocupa os slots $s \pmod{20} = 5$ até a vaga 205, e $(s - 4) \pmod{20} = 0$ a partir da vaga 224.
   * **Ampla Concorrência:** Ocupa os demais slots livres.

3. **Simulador Preditivo da Fila da Turma 2:**
   O motor isola os 1.430 candidatos regulares da T2 em seus segmentos competitivos, permitindo calibrar o tamanho da turma (500 a 1.000 vagas) e projetar a nota do provão contra a média real histórica da T1 (**91,6 pts**). Variações de nota recalculam o slot de escolha de vagas mantendo estritamente intacta a reserva legal de cotistas.

### Estrutura da solução

```plaintext
src/
├── components/          Componentes de interface (Desktop e Mobile)
│   ├── desktop/         DataGrid ordenável e SideDrawer com navegação por teclado
│   ├── mobile/          Navegação por abas com física de molas e BottomSheet
│   └── ui/              Badges semânticos, botões e elementos de glassmorphism
├── views/               Módulos e telas de negócio
│   ├── LotacaoView.tsx  Auditoria nominal dos 562 convocados com filtros e busca
│   ├── SimuladorView.tsx Fila dinâmica da T2 com sliders e recalibração de slots
│   ├── FunilView.tsx    Estatísticas dos 840 convocados, 91 evasões e vagas regionais
│   └── RegraView.tsx    Memorial explicativo dos cálculos e algoritmo de lotação
├── lib/                 Núcleo de domínio e utilitários
│   ├── simulator.ts     Engine de simulação de lotação e intercalação de cotas
│   ├── data.tsx         Context provider e carregamento dos dados JSON
│   ├── platform.ts      Detecção responsiva de viewport (Mobile / Desktop)
│   └── search.ts        Indexação e busca tolerante a falhas com Fuse.js
public/
├── data/                Datasets normalizados (JSON) da T1 e universo da T2
└── logo-t1.png          Identidade visual do Mesmo Barco
.github/workflows/       Automação de CI/CD para deploy no GitHub Pages
```

### Built With

* [![React][react-shield]][react-url]
* [![TypeScript][typescript-shield]][typescript-url]
* [![Vite][vite-shield]][vite-url]
* [![Tailwind CSS][tailwind-shield]][tailwind-url]
* [![Python][python-shield]][python-url]
* [![GitHub Actions][gha-shield]][gha-url]
* [![GitHub Pages][pages-shield]][pages-url]

## Como começar

### Pré-requisitos

* **Node.js 20+**
* **npm**

### Instalação

1. Clone o repositório:
   ```sh
   git clone https://github.com/lucas-gno/provao-t1.git
   cd provao-t1
   ```

2. Instale as dependências:
   ```sh
   npm install
   ```

3. Inicie o servidor de desenvolvimento:
   ```sh
   npm run dev
   ```

4. Para gerar o build de produção:
   ```sh
   npm run build
   npm run preview
   ```

## Roadmap

- [x] Extração e conciliação dos 840 convocados efetivos, 91 evasões e 749 inscritos nos provões
- [x] Modelagem do algoritmo de mosaico de cotas (Ampla, Negro e PcD)
- [x] Auditoria forense dos 562 convocados com diagnóstico de oscilação individual
- [x] Simulador preditivo da Turma 2 com benchmark calibrado na média real da T1 (91.6 pts)
- [x] Renderização adaptativa especializada para Mobile (Bottom Sheet) e Desktop (Data Grid + Drawer)
- [x] Pipeline de CI/CD automatizado via GitHub Actions e GitHub Pages

## Contato

Lucas Silva - [LinkedIn](https://www.linkedin.com/in/-lucassva/) - lucas.sva@outlook.com

<p align="right">(<a href="#top">voltar ao topo</a>)</p>

[react-shield]: https://img.shields.io/badge/React%2019-20232A?style=for-the-badge&logo=react&logoColor=61DAFB
[typescript-shield]: https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white
[vite-shield]: https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white
[tailwind-shield]: https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white
[python-shield]: https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white
[gha-shield]: https://img.shields.io/badge/GitHub%20Actions-2088FF?style=for-the-badge&logo=githubactions&logoColor=white
[pages-shield]: https://img.shields.io/badge/GitHub%20Pages-222222?style=for-the-badge&logo=githubpages&logoColor=white

[react-url]: https://react.dev/
[typescript-url]: https://www.typescriptlang.org/
[vite-url]: https://vitejs.dev/
[tailwind-url]: https://tailwindcss.com/
[python-url]: https://www.python.org/
[gha-url]: https://github.com/features/actions
[pages-url]: https://pages.github.com/
