# Mesmo Barco · Provão T1 🚢⚓

> **Auditoria Forense, Engenharia Reversa e Projeção da Lotação da Turma 1 da Polícia Civil do Estado do Ceará (Edital 01/2025 - Investigador de Polícia)**

Aplicativo web independente, de alta fidelidade e com suporte dedicado para **Mobile** e **Desktop**, criado por **Lucas Galdino** para a comunidade **Mesmo Barco**.

---

## 🎯 Por que este projeto existe?

Após o término do Curso de Formação Profissional (CFP) da **Turma 1 (T1)** e a realização do Provão da AESP, os candidatos e a futura **Turma 2 (T2)** ficaram sem entender como foi calculada a classificação oficial para a convocação de escolha de lotação.

Havia dúvidas se as notas haviam sido somadas 1:1, como as cotas de Negros (20%) e PcD (5%) influenciaram as posições, e por que candidatos que somavam notas altas não ficaram nas primeiras colocações.

Como nem a banca examinadora (CEV/UECE) nem a AESP divulgaram uma memória de cálculo oficial, realizamos uma **auditoria forense completa dos dados**, cruzando:
1. Todas as notas e classificações oficiais do concurso pré-CFP.
2. Os resultados nominais do Provão 1 (Comunicado 284/2026 - 697 inscritos) e Provão 2 (Comunicado 335/2026 - 52 inscritos).
3. A lista oficial nominal da Convocação para Escolha de Vagas da COGEP (562 convocados).

---

## 🔬 Principais Descobertas Forenses ("A Regra")

### 1. A Ponderação Empírica 15:1
A nota final **não foi a soma simples (1:1)**. A administração adotou uma ponderação em que a nota do concurso responde por cerca de **93.75%** e o provão por **6.25%**:

$$\text{Score Final} = \text{Nota Concurso} + \frac{\text{Nota Provão}}{15.0}$$

- **Aderência do Modelo:** **99.64% de precisão** (557 de 559 pares de classificação estritamente consistentes).
- **Desempate Absoluto:** Para todos os candidatos com a mesma nota no concurso, a nota do provão foi o critério decisivo de desempate em 100% dos casos.

### 2. O Mosaico das Cotas e Alternância Legal
A lista final não é uma lista corrida única. Ela segue um mosaico estrito de intercalação:
- **Cota Negro (20%):** Ocupa rigorosamente os slots $5k + 3$ (posições terminadas em **3** e **8**: 3º, 8º, 13º, 18º, 23º, 28º...).
- **Cota PcD (5%):** Ocupa os slots $20k + 5$ (posições terminadas em **5** a cada ciclo de 20: 5º, 25º, 65º, 85º, 105º...).
- **Ampla Concorrência:** Ocupa os demais slots livres.

### 3. Compromisso de Honestidade Intelectual ("Sem Mentir")
Ressaltamos expressamente no aplicativo que essa é uma **fórmula empírica reconstruída por engenharia reversa estatística**. É plausível que a AESP tenha adotado notas complementares internas (ex.: tiro policial, defesa pessoal, conceito de turma) com pesos que resultaram em efeito estatisticamente idêntico a essa ponderação.

---

## 📱 Experiência Multiplataforma Nativa (Mobile & Desktop)

Seguindo as diretrizes de design de `@emil-design-eng`, `@apple-design` e `@antigravity-design-expert`:
- **Versão Mobile (Mobile-First):**
  - Barra de navegação inferior estilo iOS (`MobileNavigation`) com pílula de seleção elástica (*spring physics*).
  - Cards táteis otimizados (`MobileCandidateCard`) com badges e deltas de movimento.
  - Apple Bottom Sheet interativo (`MobileCandidateSheet`) para diagnóstico detalhado do candidato.
- **Versão Desktop:**
  - Barra superior flutuante em *glassmorphism* com atalho de teclado global (`/`) para busca.
  - Tabela dinâmica e ordenável (`DesktopDataGrid`) com visualização de métricas comparativas.
  - Gaveta lateral dividida (`DesktopSideDrawer`) navegável por teclado (`↑` candidato anterior, `↓` próximo candidato, `Esc` fechar).

---

## 🛠️ Funcionalidades

1. **Ordem de Lotação Oficial (562 Convocados):**
   - Busca instantânea e tolerante a falhas (via Fuse.js) por nome ou número de inscrição.
   - Filtros instantâneos: *Todos*, *Ampla*, *Cota Negro*, *Cota PcD*, *Subiram (+)*, *Desceram (-)*.
   - Diagnóstico pericial individual para cada um dos 562 convocados.
2. **Simulador T2:**
   - Permite que qualquer um dos **1.477 candidatos da Turma 2** pesquise seu nome ou digite sua nota para simular sua posição na escolha de lotação com base na sua nota prevista no provão.
   - Comparativo com a média da T1 (92.4 pts) e notas de corte.
3. **Funil e Vagas:**
   - Mapeamento completo das 4 etapas: 815 matriculados $\to$ 92 evasões (11.29%) $\to$ 697 no Provão 1 $\to$ 567 aprovados $\to$ 562 chamados.
   - Quadro de distribuição das 562 vagas por delegacias regionais (Sobral, DRCO, DHPP, Maracanaú, Caucaia, etc.).
4. **A Regra Explicada:**
   - Explicação transparente e interativa da matemática pericial e do algoritmo de cotas.

---

## 🚀 Como Executar Localmente

### Pré-requisitos
- Node.js 18+ (testado em Node 24)
- npm

### Instalação
```bash
git clone https://github.com/lucas-gno/provao-t1.git
cd provao-t1
npm install
```

### Desenvolvimento
```bash
npm run dev
```

### Build de Produção
```bash
npm run build
npm run preview
```

---

## ⚓ Mesmo Barco
Desenvolvido por **Lucas Galdino** para a família **Mesmo Barco** (T1 & T2).
*Nenhum de nós fica para trás.*
