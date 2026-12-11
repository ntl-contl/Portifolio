# ROADMAP — Melhoria do Portfólio Pessoal

**Status do planejamento:** `APPROVED` (aprovado pelo autor em 2026-12-11)
**Data:** 2026-12-11
**Skill:** `/dev-planning`

> **Nota de execução (2026-12-11):** por solicitação explícita do autor, a implementação começou pelo STEP-003, antes do STEP-001 (que aguarda PEND-01). O STEP-003 não depende tecnicamente do STEP-001; a dependência era só de ordenação. Para cumprir o critério "0 erros no html-validate", o STEP-003 também adicionou `aria-label` aos links que só têm ícone (`wcag/h30`). Esse item estava previsto no STEP-006 e lá já pode ser considerado atendido.

---

## 1. Identificação do projeto

| Item | Valor |
|---|---|
| Repositório | `Portifolio` (remote `origin`: `ntl-contl/Portifolio`) |
| Branch principal | `main` |
| Tipo | Site estático (HTML + CSS + JS), sem build, sem backend |
| Origem | Template **iPortfolio v3.9.1** (BootstrapMade), adaptado manualmente |
| Última alteração | 2023-05-05 (`Create README.md`); conteúdo de `index.html` de 2022-12-22 |

## 2. Contexto e objetivo

O portfólio é a vitrine profissional do autor. Hoje ele está desatualizado desde 2022, possui erros que afetam diretamente o objetivo do site (e-mail de contato quebrado), restos do template original (páginas "Alex Smith", lorem ipsum, bibliotecas sem uso) e nenhuma prática de SEO, acessibilidade ou verificação automatizada.

**Objetivo:** tornar o portfólio correto, profissional, rápido, acessível e fácil de manter, sem trocar a stack (site estático) e sem introduzir complexidade desnecessária.

## 3. Escopo funcional

- Correção de defeitos de conteúdo e de HTML.
- Remoção de resíduos do template e de dependências não utilizadas.
- SEO básico, metadados de compartilhamento e favicon.
- Acessibilidade (WCAG 2.1 AA como referência).
- Otimização de performance (fontes, imagens, scripts).
- Reestruturação da seção Portfólio em cards de projetos.
- Revisão de privacidade dos dados pessoais expostos.
- Validação automatizada (HTML, links, acessibilidade, Lighthouse) via GitHub Actions.
- README e documentação de manutenção/deploy.

## 4. Fora de escopo

- Migração para framework (React, Next.js, Astro etc.) — ver ADR-001.
- Backend próprio ou formulário de contato com servidor PHP.
- Redesign visual completo (nova identidade visual).
- Blog, CMS ou internacionalização (versão em inglês) — podem virar um roadmap futuro.
- Escrita do conteúdo profissional em si (experiências, descrições de projetos): depende do autor; o plano prevê a estrutura e os pontos de inserção.

## 5. Requisitos funcionais

| ID | Requisito | Prioridade |
|---|---|---|
| REQ-001 | Todos os canais de contato exibidos devem estar corretos e funcionais (e-mail `mailto:` válido, links sociais corretos e consistentes). | Crítica |
| REQ-002 | O HTML de todas as páginas publicadas deve ser válido (sem IDs duplicados, sem `<a>` filho direto de `<ul>`, tags balanceadas). | Alta |
| REQ-003 | O conteúdo textual deve estar livre de erros ortográficos e em um único idioma (pt-BR), incluindo `lang="pt-BR"`. | Alta |
| REQ-004 | Informações que mudam com o tempo (idade, tempo de experiência, ano do copyright) não podem ficar desatualizadas silenciosamente. | Média |
| REQ-005 | A seção Portfólio deve apresentar cada projeto como card com título, descrição curta, tecnologias e links (repositório e, quando houver, demo). | Alta |
| REQ-006 | Páginas e arquivos do template sem uso (`inner-page.html`, `portfolio-details.html`, bibliotecas JS/CSS não utilizadas, source maps, RTL, `bootstrap-icons/index.html`) devem ser removidos. | Alta |
| REQ-007 | A página deve ter `<title>` descritivo, `meta description`, Open Graph/Twitter Card, favicon e URL canônica. | Média |
| REQ-008 | Imagens com `alt` significativo; links só com ícone com nome acessível; botão de menu mobile operável por teclado; foco visível. | Alta |
| REQ-009 | A exposição de dados pessoais (telefone, data de nascimento, CEP) deve seguir a decisão explícita do autor (ver ADR-005). | Alta |
| REQ-010 | Seções de habilidades e experiência devem refletir o perfil atual do autor (estrutura preparada; conteúdo fornecido pelo autor). | Média |
| REQ-011 | O uso do template deve estar em conformidade com a licença da BootstrapMade (ver ADR-006). | Alta |
| REQ-012 | O README deve descrever o projeto, como rodar localmente, como validar e como publicar. | Baixa |

## 6. Requisitos não funcionais

| ID | Requisito | Meta verificável |
|---|---|---|
| REQ-013 | Performance | Lighthouse mobile Performance ≥ 90; nenhum script de template carregado sem uso. |
| REQ-014 | Acessibilidade | Lighthouse Accessibility ≥ 95; 0 violações `serious`/`critical` no axe. |
| REQ-015 | SEO / boas práticas | Lighthouse SEO ≥ 95 e Best Practices ≥ 90. |
| REQ-016 | Manutenibilidade | Repositório sem código morto do template; vendor reduzido ao que é usado. |
| REQ-017 | Qualidade contínua | Workflow de CI executa validação de HTML, links e acessibilidade em todo push/PR para `main`. |
| REQ-018 | Compatibilidade | Layout funcional em 360 px, 768 px e ≥ 1200 px nos navegadores evergreen. |

## 7. Suposições e pendências

### Confirmadas (evidência no repositório)

- Site 100% estático; não há build, `package.json`, testes ou CI.
- `index.html` é a única página com conteúdo real; `inner-page.html` e `portfolio-details.html` são do template ("Alex Smith", lorem ipsum, imagens inexistentes).
- O e-mail na seção Contatos está com domínio errado: `juniornatan986@gmai.com` (linhas do `mailto:` e do texto).
- Há 4 `<ul id="portfolio-flters">` (ID duplicado) com `<a>` como filho direto de `<ul>`, e a `div.container` da seção Portfólio não é fechada (4 `<div` vs 3 `</div>`).
- Dois perfis do LinkedIn diferentes são referenciados (`natanael-junior-8975651b2` nos ícones e `natanael-junior-rocha-de-souza` no badge).
- `main.js` inicializa Isotope, GLightbox, Swiper (2x), Waypoints, PureCounter e Typed; apenas Typed, AOS, Bootstrap e o menu são efetivamente usados em `index.html`. `validate.js` (formulário PHP) é carregado sem existir formulário.
- `assets/vendor` ocupa ~12 MB (Bootstrap com RTL e source maps, Boxicons em 5 formatos de fonte, etc.).
- A seção "Areas de conhecimento" usa `.progress` sem barras (markup residual).
- O crédito da BootstrapMade no rodapé está comentado em `index.html`.
- `lang="en"` com conteúdo em português; título "Portfolio"; `meta description` vazia; sem favicon.
- Idade fixa ("20"), "1 ano de experiência" e experiências até 2022 — conteúdo desatualizado.

### Suposições (a confirmar, não bloqueiam o início)

- **SUP-01:** O site é (ou será) publicado via GitHub Pages a partir de `main`.
- **SUP-02:** O idioma alvo é apenas pt-BR.
- **SUP-03:** O autor deseja manter o visual geral (sidebar escura + cor `#149ddd`).
- **SUP-04:** O autor não tem licença paga do template.

### Pendentes de esclarecimento (bloqueiam etapas específicas)

| ID | Pergunta | Etapa afetada |
|---|---|---|
| PEND-01 | Qual é o e-mail e qual é o perfil do LinkedIn corretos? | STEP-001 |
| PEND-02 | Quais dados pessoais devem continuar públicos (telefone, data de nascimento, CEP, cidade)? | STEP-007 |
| PEND-03 | Manter o crédito da BootstrapMade no rodapé ou adquirir a licença paga? | STEP-002 |
| PEND-04 | Conteúdo atualizado: experiências, formação, habilidades e projetos (com descrições, tecnologias, demos e imagens). | STEP-008, STEP-009 |
| PEND-05 | Onde o site é hospedado e qual a URL pública (para canonical/Open Graph)? | STEP-005, STEP-010 |

## 8. Análise da arquitetura atual

```text
index.html ──► assets/css/style.css (template, 1104 linhas)
           ──► assets/js/main.js (template, inicializa 8 libs)
           ──► assets/vendor/* (11 libs, ~12 MB, maioria sem uso)
           ──► Google Fonts (3 famílias × até 14 variações, render-blocking)
           ──► LinkedIn badge (script de terceiro)
inner-page.html, portfolio-details.html ──► restos do template (quebrados)
```

**Pontos positivos**
- Stack simples, sem build, fácil de hospedar gratuitamente.
- Layout responsivo herdado do Bootstrap 5.
- Navegação por âncoras com destaque da seção ativa.

**Problemas identificados**

| ID | Categoria | Achado | Severidade |
|---|---|---|---|
| ARC-001 | Conteúdo | E-mail de contato com domínio inválido (`gmai.com`). | Crítica |
| ARC-002 | HTML | IDs duplicados, `<a>` dentro de `<ul>`, `div` não fechada na seção Portfólio. | Alta |
| ARC-003 | Manutenibilidade | Páginas, libs e CSS do template sem uso (~12 MB de vendor). | Alta |
| ARC-004 | Licença | Crédito obrigatório da versão gratuita do template comentado. | Alta |
| ARC-005 | Privacidade | Telefone, data de nascimento e CEP completos expostos publicamente. | Alta |
| ARC-006 | Acessibilidade | `alt=""` na foto, ícones-link sem nome acessível, toggle mobile é `<i>` sem foco/teclado. | Alta |
| ARC-007 | SEO | `lang` incorreto, sem description/OG/favicon, título genérico. | Média |
| ARC-008 | Performance | 9 scripts e 6 CSS de vendor carregados; fontes render-blocking; foto 930×1432 (133 KB) usada 2x sem dimensões nem `loading`. | Média |
| ARC-009 | Conteúdo | Dados desatualizados (idade fixa, experiência), erros ortográficos, mistura pt/en, classe `google-plus` no ícone do GitHub. | Média |
| ARC-010 | Processo | Sem CI, sem validação, README vazio ("asj"). | Média |

**Delegação de análises:** não foram acionados os agentes `architecture-reviewer`, `security-auditor` ou `performance-reviewer`: o projeto é um site estático de ~3 arquivos autorais, sem backend, autenticação ou dados persistidos; a análise direta cobriu os aspectos relevantes. A validação de performance/acessibilidade será feita com ferramentas (Lighthouse/axe) no STEP-011.

## 9. Solução proposta

Manter o site **estático, sem etapa de build**, evoluindo o código existente em cinco fases:

1. **Correções críticas** — contato, HTML válido, licença.
2. **Limpeza** — remover resíduos do template e enxugar vendor/JS/CSS.
3. **Qualidade técnica** — SEO, acessibilidade, performance, privacidade.
4. **Conteúdo** — seção de projetos em cards e atualização de habilidades/experiência.
5. **Automação e documentação** — CI com validações e README.

Ferramentas de verificação são executadas via `npx` no CI (sem `package.json` no repositório, ver ADR-004), preservando a simplicidade do projeto.

## 10. Decisões técnicas

Detalhadas em [`DECISIONS.md`](./DECISIONS.md):

- **ADR-001** — Manter site estático sem framework/build.
- **ADR-002** — Remover dependências e páginas não utilizadas do template.
- **ADR-003** — Contato via `mailto:` + links, sem formulário com backend.
- **ADR-004** — Validação automatizada via GitHub Actions com ferramentas `npx`.
- **ADR-005** — Minimizar dados pessoais expostos (decisão final do autor).
- **ADR-006** — Conformidade com a licença do template (decisão final do autor).
- **ADR-007** — Datas dinâmicas calculadas no cliente vs. remoção da idade.

## 11. Etapas de implementação

Ordem por dependência. Cada etapa é pequena o suficiente para um commit/PR revisável.

```text
STEP-001 ─► STEP-002 ─► STEP-003 ─► STEP-004 ─┬─► STEP-005
                                              ├─► STEP-006
                                              ├─► STEP-007
                                              └─► STEP-008 ─► STEP-009
STEP-010 (pode começar após STEP-002; obrigatório antes de STEP-011)
STEP-011 depende de STEP-005..STEP-009 e STEP-010
STEP-012 (README) ao final
```

---

### STEP-001 — Corrigir canais de contato

- **Objetivo:** garantir que recrutadores consigam contatar o autor.
- **Descrição técnica:** corrigir `mailto:` e texto do e-mail (`gmai.com` → domínio correto, remover `?` final do `mailto`); unificar o perfil LinkedIn usado nos ícones e no badge; trocar a classe `google-plus` do ícone GitHub por `github`; adicionar `target="_blank" rel="noopener noreferrer"` nos links externos.
- **Arquivos:** `index.html`, `assets/css/style.css` (se a classe `github` precisar de estilo).
- **Dependências:** PEND-01.
- **Requisitos:** REQ-001.
- **Critérios de aceitação:**
  - Nenhuma ocorrência de `gmai.com` no repositório (`grep -r "gmai\.com"` vazio).
  - Todos os links de contato e redes sociais retornam HTTP 200/redirect válido.
  - Um único perfil LinkedIn referenciado.
- **Testes:** TEST-001, TEST-002.
- **Riscos:** RISK-005 (dado incorreto informado).
- **Resultado esperado:** contato 100% funcional.

### STEP-002 — Resolver conformidade de licença do template

- **Objetivo:** eliminar risco de violação da licença da BootstrapMade.
- **Descrição técnica:** conforme decisão do autor (ADR-006): restaurar o crédito "Designed by BootstrapMade" no rodapé **ou** registrar a aquisição da licença. Manter o cabeçalho de licença em `main.js`/`style.css`.
- **Arquivos:** `index.html` (footer).
- **Dependências:** PEND-03.
- **Requisitos:** REQ-011.
- **Critérios de aceitação:** crédito visível no rodapé **ou** evidência de licença registrada em `DECISIONS.md`.
- **Testes:** TEST-003.
- **Riscos:** RISK-004.
- **Resultado esperado:** uso do template regular.

### STEP-003 — Tornar o HTML válido e consistente

- **Objetivo:** base estrutural correta para as demais etapas.
- **Descrição técnica:** substituir os 4 `<ul id="portfolio-flters">` por estrutura temporária válida (será substituída por cards no STEP-008); fechar a `div.container` da seção Portfólio; `lang="pt-BR"`; corrigir hierarquia de headings (um `h1` por página — hoje há dois: sidebar e hero); remover markup `.progress` residual da seção de habilidades, substituindo por lista semântica (`<ul>` de badges).
- **Arquivos:** `index.html`, `assets/css/style.css`.
- **Dependências:** STEP-001.
- **Requisitos:** REQ-002, REQ-003 (parcial).
- **Critérios de aceitação:** `html-validate` e W3C Nu Validator sem erros em `index.html`.
- **Testes:** TEST-004, TEST-005.
- **Riscos:** RISK-001 (regressão visual).
- **Resultado esperado:** HTML válido, mesma aparência.

### STEP-004 — Remover resíduos do template e enxugar dependências

- **Objetivo:** reduzir peso e confusão no repositório.
- **Descrição técnica:**
  - Remover `inner-page.html` e `portfolio-details.html`.
  - Remover libs não usadas: `glightbox`, `isotope-layout`, `swiper`, `waypoints`, `purecounter`, `php-email-form`, `bootstrap-icons/index.html` e `bootstrap-icons.json`.
  - Em `bootstrap/`: manter apenas `css/bootstrap.min.css` e `js/bootstrap.bundle.min.js` (avaliar se o JS do Bootstrap é necessário; o menu mobile é controlado por `main.js`).
  - Em `boxicons/`: manter apenas `css/boxicons.min.css` e `fonts/boxicons.woff2` (ajustar `@font-face` se necessário), ou migrar os 6 ícones de Boxicons para Bootstrap Icons e remover Boxicons por completo (recomendado — elimina uma lib inteira).
  - Remover source maps (`*.map`) e variantes RTL.
  - Limpar `main.js`: remover blocos de Isotope, GLightbox, Swiper, Waypoints, PureCounter.
  - Remover CSS morto de `style.css` (seções portfolio-details, testimonials, services, facts, breadcrumbs, inner-page) somente após confirmar que não são usados.
- **Arquivos:** `assets/vendor/**`, `assets/js/main.js`, `assets/css/style.css`, `index.html`.
- **Dependências:** STEP-003.
- **Requisitos:** REQ-006, REQ-016.
- **Critérios de aceitação:**
  - `assets/vendor` ≤ 1 MB.
  - Console do navegador sem erros ao carregar e navegar pela página.
  - Nenhuma requisição 404 na aba Network.
  - Comportamentos preservados: menu mobile, scroll suave, item ativo do menu, efeito Typed, animações AOS, botão "voltar ao topo".
- **Testes:** TEST-006, TEST-007, TEST-013.
- **Riscos:** RISK-001, RISK-002.
- **Resultado esperado:** repositório enxuto, comportamento idêntico.

### STEP-005 — SEO e metadados

- **Objetivo:** melhorar descoberta e aparência ao compartilhar o link.
- **Descrição técnica:** `<title>` "Natanael Junior — Desenvolvedor Web"; `meta description`; remover `meta keywords` vazio; Open Graph (`og:title`, `og:description`, `og:image`, `og:url`, `og:type`, `og:locale=pt_BR`) e Twitter Card; `link rel="canonical"`; favicon (SVG + PNG 32 e `apple-touch-icon` 180); `robots.txt` e `sitemap.xml` simples; JSON-LD `Person` (nome, cargo, `sameAs` com GitHub/LinkedIn).
- **Arquivos:** `index.html`, `assets/img/favicon.*`, `assets/img/og-image.jpg`, `robots.txt`, `sitemap.xml`.
- **Dependências:** STEP-004; PEND-05 para URL canônica.
- **Requisitos:** REQ-007, REQ-015.
- **Critérios de aceitação:** Lighthouse SEO ≥ 95; JSON-LD válido no Rich Results Test / validator.schema.org; preview correto em um validador de Open Graph.
- **Testes:** TEST-008, TEST-012.
- **Riscos:** baixo.
- **Resultado esperado:** página indexável e com preview adequado.

### STEP-006 — Acessibilidade

- **Objetivo:** site utilizável por teclado e leitores de tela.
- **Descrição técnica:** `alt` descritivo nas fotos; `aria-label` nos links só com ícone e `aria-hidden="true"` nos `<i>`; trocar `<i class="mobile-nav-toggle">` por `<button type="button" aria-label="Abrir menu" aria-expanded="false" aria-controls="navbar">` e atualizar `main.js` para alternar `aria-expanded`; link "Pular para o conteúdo"; `:focus-visible` com contraste; `aria-label` no botão voltar ao topo; respeitar `prefers-reduced-motion` (desativar AOS/Typed/scroll suave); verificar contraste do texto sobre `#149ddd` no hero.
- **Arquivos:** `index.html`, `assets/js/main.js`, `assets/css/style.css`.
- **Dependências:** STEP-004.
- **Requisitos:** REQ-008, REQ-014.
- **Critérios de aceitação:** 0 violações `serious`/`critical` no axe; Lighthouse Accessibility ≥ 95; toda a navegação possível só com teclado (Tab/Enter/Esc).
- **Testes:** TEST-009, TEST-010.
- **Riscos:** RISK-001.
- **Resultado esperado:** conformidade prática com WCAG 2.1 AA.

### STEP-007 — Privacidade dos dados pessoais

- **Objetivo:** reduzir exposição a spam/golpes mantendo o contato fácil.
- **Descrição técnica:** conforme ADR-005 e PEND-02. Recomendação: remover data de nascimento, idade e CEP; exibir apenas "Presidente Prudente, SP"; telefone substituído por link do WhatsApp/LinkedIn ou removido; e-mail mantido. Remover duplicações (dados repetidos em Sobre, Resumo e Contatos).
- **Arquivos:** `index.html`.
- **Dependências:** STEP-004, PEND-02.
- **Requisitos:** REQ-009, REQ-004 (parcial).
- **Critérios de aceitação:** apenas os dados aprovados pelo autor aparecem no HTML (verificado por `grep`).
- **Testes:** TEST-011.
- **Riscos:** RISK-006 (histórico do Git mantém dados antigos).
- **Resultado esperado:** exposição mínima e consciente.

### STEP-008 — Seção Portfólio em cards de projeto

- **Objetivo:** apresentar os projetos de forma profissional, que é o propósito central do site.
- **Descrição técnica:** substituir os links soltos por grid de cards (Bootstrap `row-cols-1 row-cols-md-2 row-cols-lg-3`) com: imagem/screenshot (`loading="lazy"`, `width`/`height`), título, descrição de 1–2 linhas, badges de tecnologias, botões "Código" e "Demo". Cards sem imagem devem ter fallback visual. Reutilizar a estética do template (`.portfolio-wrap`).
- **Arquivos:** `index.html`, `assets/css/style.css`, `assets/img/projects/*`.
- **Dependências:** STEP-004, PEND-04.
- **Requisitos:** REQ-005.
- **Critérios de aceitação:** cada projeto exibe título, descrição, tecnologias e ao menos um link válido; grid correto em 360/768/1200 px; imagens ≤ 150 KB em WebP/AVIF com fallback.
- **Testes:** TEST-002, TEST-013, TEST-014.
- **Riscos:** RISK-003 (conteúdo não fornecido).
- **Resultado esperado:** seção de projetos clara e atrativa.

### STEP-009 — Atualizar conteúdo profissional

- **Objetivo:** refletir o perfil atual do autor.
- **Descrição técnica:** revisar Sobre (texto focado em proposta de valor, não só na origem do interesse), Habilidades (agrupar por categoria: Front-end, Back-end, Banco de dados, Ferramentas), Formação (status atual da FATEC), Experiência (incluir experiências em TI; avaliar remover experiências não relacionadas), corrigir ortografia (Presitente, Infomática, Areas, "Abaixo está alguns", "Presidente Prudent") e traduzir "Professional Experience". Aplicar ADR-007 para idade/anos. Ano do copyright atualizado. Opcional: botão "Baixar currículo (PDF)".
- **Arquivos:** `index.html`, `assets/js/main.js` (se ADR-007 optar por cálculo dinâmico), `assets/docs/curriculo.pdf` (opcional).
- **Dependências:** STEP-003, STEP-007, PEND-04.
- **Requisitos:** REQ-003, REQ-004, REQ-010.
- **Critérios de aceitação:** revisão ortográfica sem erros; nenhum dado temporal fixo desatualizado; conteúdo aprovado pelo autor.
- **Testes:** TEST-015.
- **Riscos:** RISK-003.
- **Resultado esperado:** conteúdo atual e sem erros.

### STEP-010 — Performance

- **Objetivo:** carregamento rápido em mobile.
- **Descrição técnica:** reduzir Google Fonts para as variações realmente usadas, com `display=swap` e `preconnect` (ou self-host em WOFF2); converter `profile-img.jpg` para WebP/AVIF em 2 tamanhos via `<picture>`/`srcset` com `width`/`height`; `loading="lazy"` na foto da seção Sobre; `defer` nos scripts; avaliar remoção do badge do LinkedIn (script de terceiro pesado; o link já existe nos ícones) — recomendado remover.
- **Arquivos:** `index.html`, `assets/img/*`, `assets/css/style.css`.
- **Dependências:** STEP-004.
- **Requisitos:** REQ-013, REQ-018.
- **Critérios de aceitação:** Lighthouse mobile Performance ≥ 90; LCP ≤ 2,5 s; CLS ≤ 0,1; peso total transferido ≤ 500 KB na primeira visita.
- **Testes:** TEST-012, TEST-013.
- **Riscos:** RISK-002.
- **Resultado esperado:** site leve e rápido.

### STEP-011 — CI de qualidade (GitHub Actions)

- **Objetivo:** impedir regressões automaticamente.
- **Descrição técnica:** criar `.github/workflows/quality.yml` disparado em `push` e `pull_request` para `main`, com jobs:
  1. `html-validate` via `npx` em `*.html` (config `.htmlvalidate.json`) **e W3C Nu Validator (`vnu`)**, que é obrigatório: cobre o TEST-005, adiado do STEP-003 com aceite do autor em 2026-12-11.
  2. Checagem de links com `lychee` (action oficial), com cache e exclusões para domínios que bloqueiam bots (LinkedIn, Instagram, Facebook).
  3. Lighthouse CI (`@lhci/cli` via `npx`) servindo o diretório estático, com `lighthouserc.json` contendo os limites de REQ-013/014/015 como `assert`.
  4. (Opcional) `pa11y-ci` ou `@axe-core/cli` para acessibilidade.
  Fixar versões das ferramentas no workflow.
- **Arquivos:** `.github/workflows/quality.yml`, `.htmlvalidate.json`, `lighthouserc.json`, `.lycheeignore`.
- **Dependências:** STEP-003 (HTML já válido para o pipeline nascer verde); limites de Lighthouse ativados após STEP-005, 006 e 010.
- **Requisitos:** REQ-017.
- **Critérios de aceitação:** workflow executa em PR e falha quando um erro é introduzido propositalmente (teste negativo); passa no estado final.
- **Testes:** TEST-016.
- **Riscos:** RISK-007 (falso positivo de links externos).
- **Resultado esperado:** quality gate automatizado.

### STEP-012 — README e documentação de manutenção

- **Objetivo:** facilitar manutenção futura.
- **Descrição técnica:** substituir o README atual ("asj") por: descrição, link do site, tecnologias, como rodar localmente (`python3 -m http.server`), como validar (comandos `npx`), como publicar (GitHub Pages), créditos/licença do template, estrutura de pastas.
- **Arquivos:** `README.md`.
- **Dependências:** STEP-011.
- **Requisitos:** REQ-012.
- **Critérios de aceitação:** um desenvolvedor novo consegue rodar e validar o site seguindo apenas o README.
- **Testes:** TEST-017.
- **Riscos:** baixo.
- **Resultado esperado:** projeto documentado.

---

### Matriz de rastreabilidade

| Requisito | Etapas | Testes |
|---|---|---|
| REQ-001 | STEP-001 | TEST-001, TEST-002 |
| REQ-002 | STEP-003, STEP-004, STEP-011 | TEST-004, TEST-005 |
| REQ-003 | STEP-003, STEP-009 | TEST-004, TEST-015 |
| REQ-004 | STEP-007, STEP-009 | TEST-011, TEST-015 |
| REQ-005 | STEP-008 | TEST-002, TEST-014 |
| REQ-006 | STEP-004 | TEST-006, TEST-007 |
| REQ-007 | STEP-005 | TEST-008 |
| REQ-008 | STEP-006 | TEST-009, TEST-010 |
| REQ-009 | STEP-007 | TEST-011 |
| REQ-010 | STEP-009 | TEST-015 |
| REQ-011 | STEP-002 | TEST-003 |
| REQ-012 | STEP-012 | TEST-017 |
| REQ-013 | STEP-004, STEP-010 | TEST-012 |
| REQ-014 | STEP-006 | TEST-009, TEST-012 |
| REQ-015 | STEP-005 | TEST-008, TEST-012 |
| REQ-016 | STEP-004 | TEST-006 |
| REQ-017 | STEP-011 | TEST-016 |
| REQ-018 | STEP-008, STEP-010 | TEST-013 |

## 12. Estratégia de testes

Não há lógica de negócio nem backend; testes unitários/integração/API **não se aplicam** (justificativa: o JS restante é apenas comportamento de UI do template). A estratégia combina validação estática, auditorias automatizadas e roteiro manual de regressão.

| ID | Nível | Comportamento validado | Resultado esperado |
|---|---|---|---|
| TEST-001 | Regressão (estático) | `grep -rn "gmai\.com" --include=*.html .` | Nenhuma ocorrência. |
| TEST-002 | Links | `lychee` em `index.html` | Todos os links internos/externos válidos (exceto exclusões documentadas). |
| TEST-003 | Manual | Rodapé exibe crédito do template ou licença registrada. | Conforme ADR-006. |
| TEST-004 | Validação HTML | `npx html-validate index.html` | 0 erros. |
| TEST-005 | Validação HTML | W3C Nu Validator (`vnu`) | 0 erros. |
| TEST-006 | Estático | `du -sh assets/vendor`; ausência de `*.map`, `*rtl*`, páginas do template | ≤ 1 MB; nenhum arquivo removido referenciado (`grep` das libs removidas vazio). |
| TEST-007 | Funcional (manual/DevTools) | Carregar a página; abrir Console e Network | 0 erros de JS; 0 respostas 404. |
| TEST-008 | SEO | Lighthouse SEO; validator.schema.org; preview de Open Graph | SEO ≥ 95; JSON-LD sem erros; preview com título/imagem corretos. |
| TEST-009 | Acessibilidade (auto) | `npx @axe-core/cli` ou `pa11y-ci` | 0 violações `serious`/`critical`. |
| TEST-010 | Acessibilidade (manual) | Navegação só com teclado: skip link, menu mobile (abrir/fechar/Esc), links, voltar ao topo; leitor de tela (NVDA/Orca) lê nomes dos ícones | Tudo operável; foco sempre visível; nomes anunciados. |
| TEST-011 | Privacidade | `grep` por data de nascimento, CEP e telefone no HTML | Somente dados aprovados presentes. |
| TEST-012 | Performance | Lighthouse CI mobile (3 execuções, mediana) | Perf ≥ 90, A11y ≥ 95, SEO ≥ 95, BP ≥ 90. |
| TEST-013 | Regressão visual (manual) | Screenshots em 360, 768, 1200 px antes/depois de cada etapa | Sem quebras de layout; diferenças apenas intencionais. |
| TEST-014 | Funcional | Cards de projeto: links abrem em nova aba; imagens com fallback; grid responsivo | Conforme critérios do STEP-008. |
| TEST-015 | Conteúdo | Revisão ortográfica (LanguageTool/revisão manual) e aprovação do autor | 0 erros; conteúdo aprovado. |
| TEST-016 | CI | PR com erro proposital (ID duplicado e link quebrado) | Workflow falha; após correção, passa. |
| TEST-017 | Documentação | Seguir README em ambiente limpo | Site roda e validações executam. |

**Roteiro de regressão (executar ao final de cada etapa):** TEST-004, TEST-007, TEST-013 e, a partir do STEP-011, o workflow de CI.

## 13. Riscos e mitigação

| ID | Risco | Categoria | P | I | Pont. | Nível | Mitigação | Status |
|---|---|---|---|---|---|---|---|---|
| RISK-001 | Regressão visual/comportamental ao limpar CSS/JS do template | COMPATIBILITY | 3 | 3 | 9 | MEDIUM | Etapas pequenas; screenshots antes/depois (TEST-013); remover CSS só após `grep` de seletores. | IDENTIFIED |
| RISK-002 | Remover arquivo de vendor ainda referenciado (fonte de ícone, CSS) | COMPATIBILITY | 3 | 3 | 9 | MEDIUM | Verificar Network sem 404 (TEST-007); `grep` de referências antes de remover. | IDENTIFIED |
| RISK-003 | Conteúdo atualizado (projetos/experiência) não fornecido pelo autor | DELIVERY | 4 | 3 | 12 | HIGH | STEP-008/009 isolados no fim; demais etapas não dependem deles; placeholders proibidos em produção. | IDENTIFIED |
| RISK-004 | Violação da licença do template (crédito removido) | OPERATIONAL | 3 | 3 | 9 | MEDIUM | STEP-002 logo no início; decisão explícita do autor. | IDENTIFIED |
| RISK-005 | Contato publicado com dado errado novamente | OPERATIONAL | 2 | 5 | 10 | HIGH | Confirmar com o autor (PEND-01); TEST-001/002 no CI. | IDENTIFIED |
| RISK-006 | Dados pessoais permanecem no histórico do Git após remoção | SECURITY | 5 | 2 | 10 | HIGH | Documentar a limitação; reescrita de histórico **não** recomendada sem autorização explícita (operação destrutiva). Considerar trocar o número se houver abuso. | IDENTIFIED |
| RISK-007 | Checagem de links instável (redes sociais bloqueiam bots) | INTEGRATION | 4 | 2 | 8 | MEDIUM | `.lycheeignore` para domínios conhecidos; retries; não bloquear em 429. | IDENTIFIED |
| RISK-008 | Publicação automática (Pages) de estado quebrado na `main` | INFRASTRUCTURE | 2 | 3 | 6 | MEDIUM | Trabalhar em branches + PR com CI; rollback via `git revert` do commit. | IDENTIFIED |

**Rollback:** site estático sem banco de dados; qualquer etapa é revertida com `git revert <commit>` e republicação automática. Recomenda-se um PR por etapa.

## 14. Critérios gerais de conclusão

- Todos os REQ-001 a REQ-018 atendidos com evidência registrada.
- Todos os TEST-001 a TEST-017 executados e com resultado registrado (ou justificativa para não execução).
- Workflow de CI verde na `main`.
- Lighthouse mobile: Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 90, SEO ≥ 95.
- Nenhum resíduo do template (páginas, "Alex Smith", lorem ipsum, libs sem uso).
- Conteúdo revisado e aprovado pelo autor.
- Decisões ADR-005, ADR-006 e ADR-007 com status `ACCEPTED`.
- README atualizado.
