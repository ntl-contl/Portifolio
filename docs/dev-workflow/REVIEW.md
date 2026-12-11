# REVIEW — Itens preparados para revisão

> Preparado pelo `/dev-code`. O parecer fica a cargo do `/dev-review`.

## STEP-003 — Tornar o HTML válido e consistente

- **Status da etapa:** IMPLEMENTED
- **Status da revisão:** NOT_STARTED
- **Requisitos:** REQ-002, REQ-003 (parcial)
- **Arquivos modificados:**
  - `index.html`: estrutura e semântica.
  - `assets/css/style.css`: seletores ajustados ao novo markup.

### Alterações relevantes

1. `lang="en"` → `lang="pt-BR"`.
2. **Um único `<h1>`:** o nome na barra lateral passou de `<h1>` para `<p class="site-name">`. O CSS `#header .profile h1` virou `.site-name`, com `line-height: 1.2` para manter a métrica anterior.
3. **Seção Portfólio:** os 4 `<ul id="portfolio-flters">` (ID duplicado, `<a>` como filho direto de `<ul>`) viraram um único `<ul>` com `<li><a>`. Também foi fechada a `div.container`, que estava sem `</div>`. O CSS novo (`ul#portfolio-flters`) mantém um "pill" por item. A estrutura é provisória até o STEP-008.
4. **Seção Habilidades:** o markup `.progress` sem barras virou `<ul class="skills-list">` com badges. As regras CSS `.progress*` foram substituídas.
5. **Nomes acessíveis (adiantado do STEP-006):** `aria-label` nos links de redes sociais, no ícone de e-mail e no botão "voltar ao topo"; `aria-hidden="true"` nos `<i>` decorativos.
6. Script do LinkedIn sem `type="text/javascript"` e espaços em branco no fim de linha removidos.

### Testes e resultados

Veja o detalhe em `STATUS.md`. Resumo: TEST-004 PASS (24 → 0 erros), TEST-007 PASS, TEST-013 PASS com diferenças documentadas, TEST-005 BLOCKED (falta Java).

### Pontos que exigem atenção

- **`main.js`:** o bloco "Skills animation" procura `.skills-content`, que não existe mais. Ele já tem a guarda `if (skilsContent)`; nenhum erro em runtime foi verificado. A remoção do bloco fica para o STEP-004 (limpeza de JS).
- **Fora do escopo (mantido de propósito):** o e-mail `gmai.com` continua errado (STEP-001 / PEND-01); a classe `google-plus` no ícone do GitHub (STEP-001); a ortografia (STEP-009); o `alt=""` nas fotos e o botão `<i>` do menu mobile (STEP-006).
- **Validação W3C (`vnu`) não executada:** sem Java no ambiente.
- **Visual:** a seção Habilidades mudou de propósito, e o Portfólio em 360 px ficou melhor (antes vazava). Vale o autor conferir.

### Riscos

- RISK-001 (regressão visual): mitigado com screenshots antes e depois.

---

## REV-STEP-003-01 — Parecer da revisão

- **Data:** 2026-12-11
- **Skill:** `/dev-review`
- **Etapa:** STEP-003 (`IMPLEMENTED` → **`CHANGES_REQUESTED`**)
- **Escopo:** diff não commitado em `index.html` e `assets/css/style.css`, além do efeito desse diff nas outras páginas do repositório.
- **Limitação de independência:** a revisão foi feita na mesma sessão da implementação. Os agentes especializados não foram acionados, porque o usuário não pediu e o escopo é pequeno. Para mitigar, todos os critérios foram verificados de novo com testes próprios, sem reaproveitar as evidências registradas pelo `/dev-code`.

### Arquivos avaliados

`index.html`, `assets/css/style.css`, `assets/js/main.js` (só referências), `inner-page.html` e `portfolio-details.html` (impacto indireto do CSS).

### Testes executados pela revisão

| Teste | Comando / método | Resultado |
|---|---|---|
| TEST-004 | `npx html-validate@9 index.html` | **PASS**: 0 erros |
| TEST-004 (ampliado) | `npx html-validate@9 inner-page.html portfolio-details.html` | 6 erros em cada; **preexistentes** (`wcag/h30`), não vêm do diff |
| TEST-005 | W3C Nu Validator | **BLOCKED**: não há Java no ambiente, e o download de um JRE foi negado |
| Área clicável | Playwright: tamanho do `<a>` e clique na borda de cada item do Portfólio, antes (HEAD) e depois | Link encolheu de 89×22 para 59×19 px (item 1); a borda do pill não é clicável nem antes nem depois |
| Regressão nas outras páginas | Playwright: estilo computado de `#header .profile h1` em `inner-page.html` e `portfolio-details.html` | **Regressão**: antes 24px Poppins branco; depois 40px Raleway azul (`#149ddd`) |
| Referências órfãs | `grep` por `profile h1`, `skills-content`, `.progress` | Só em `main.js:147,153`, com guarda `if` (sem erro em runtime) |

### Verificação dos requisitos e critérios

| Item | Evidência | Resultado |
|---|---|---|
| REQ-002 em `index.html`: sem IDs duplicados, sem `<a>` filho de `<ul>`, tags balanceadas | html-validate com 0 erros; um único `id="portfolio-flters"` | PASS |
| REQ-002 em "todas as páginas publicadas" | As páginas do template têm erros preexistentes; serão removidas no STEP-004 | NOT_APPLICABLE nesta etapa (veja REV-003) |
| REQ-003 (parcial): `lang="pt-BR"` | `index.html:2` | PASS |
| Um único `<h1>` | `grep -c "<h1"` = 1 (hero) | PASS |
| Markup `.progress` residual removido | Lista `ul.skills-list` | PASS |
| Critério "W3C sem erros" | — | BLOCKED |
| "Mesma aparência" | Igual no desktop; Habilidades mudou de propósito; regressão nas páginas do template (REV-002) | PASS com ressalvas |

### Apontamentos

#### REV-001 — Área clicável dos links de projeto ficou menor

- **Categoria:** acessibilidade / regressão de usabilidade
- **Severidade:** MEDIUM
- **Local:** `assets/css/style.css`, regras `.portfolio ul#portfolio-flters li` e `.portfolio #portfolio-flters li a`
- **Descrição:** antes, o `<a>` envolvia o `<li>` inteiro, com padding, e todo o item era clicável. Agora o padding está no `<li>` e o `<a>` cobre só o texto.
- **Evidência:** primeiro item: área do link de 89×22 px (antes) para 59×19 px (depois). A altura de 19 px fica abaixo do alvo mínimo de 24 px (WCAG 2.2, critério 2.5.8). O pill visual mede 119×36 px, mas só o texto responde ao clique ou toque.
- **Impacto:** os links de projeto ficam mais difíceis de acertar, sobretudo no celular. São o principal caminho para os projetos.
- **Recomendação:** passar o padding do `li` para o `a` (`display: block; padding: 12px 30px 10px 30px;`) e deixar o `li` só com o fundo e o `border-radius`. Assim o pill inteiro fica clicável, melhor até que o original.

#### REV-002 — O nome na barra lateral quebrou nas páginas do template

- **Categoria:** regressão visual
- **Severidade:** LOW
- **Local:** `assets/css/style.css:92-107` (seletor `#header .profile h1` renomeado para `.site-name`); afeta `inner-page.html` e `portfolio-details.html`
- **Evidência:** estilo computado de 24px Poppins branco (antes) para 40px Raleway `rgb(20,157,221)` (depois).
- **Impacto:** baixo. As páginas são sobras do template ("Alex Smith", lorem ipsum), não têm link a partir do `index.html` e serão removidas no STEP-004. Mas continuam acessíveis por URL enquanto isso.
- **Recomendação:** escolher uma das duas: (a) anotar a aceitação explícita desta regressão até o STEP-004; ou (b) remover as duas páginas agora, adiantando essa parte do STEP-004, que só exclui arquivos.

#### REV-003 — REQ-002 só fica totalmente atendido depois do STEP-004

- **Categoria:** rastreabilidade
- **Severidade:** INFO
- **Descrição:** o REQ-002 pede HTML válido em "todas as páginas publicadas", mas o critério do STEP-003 cobre só o `index.html`. As páginas do template têm 6 erros preexistentes cada.
- **Recomendação:** na matriz de rastreabilidade, associar o REQ-002 também ao STEP-004.

#### REV-004 — Código JS órfão

- **Categoria:** manutenibilidade
- **Severidade:** INFO
- **Local:** `assets/js/main.js:144-159`
- **Descrição:** o bloco "Skills animation" procura `.skills-content` e `.progress-bar`, que não existem mais. A guarda `if` evita erro (verificado: 0 erros no console). Já está registrado para o STEP-004.

### Segurança

Sem impacto. Não houve nova integração, script de terceiro, formulário ou entrada de dados. O único script externo (badge do LinkedIn) só perdeu o atributo `type`. Os links externos abrem na mesma aba, então não há risco de *tabnabbing*.

### Performance

Impacto neutro a positivo: o DOM ficou com 44 linhas a menos e o CSS de barras que não eram usadas saiu. Nenhum recurso novo é carregado.

### Riscos residuais

- RISK-001 (regressão visual): materializado em parte (REV-002), com impacto baixo.
- O TEST-005 não foi executado. Erros que só o validador W3C detecta podem ter passado; o html-validate cobre as regras estruturais apontadas no roadmap.

### Parecer final

**`CHANGES_REQUESTED`**

Motivo: REV-001 (MEDIUM) é uma regressão de usabilidade que precisa ser corrigida, e o REV-002 precisa de uma decisão. O critério W3C (TEST-005) continua `BLOCKED` e precisa ser executado (ambiente com Java ou CI) ou ter a não execução aceita pelo autor antes da aprovação. O resto da implementação está correto, dentro do escopo e coerente com a ADR-001.

---

## STEP-003 — Correções após REV-STEP-003-01

> Preparado pelo `/dev-code` para uma nova revisão. O parecer fica a cargo do `/dev-review`.

- **Status da etapa:** IMPLEMENTED (2026-12-11). O TEST-005 foi adiado para o CI do STEP-011, com aceite explícito do autor (DONE_WITH_EXCEPTIONS para esse critério).
- **Arquivo modificado:** `assets/css/style.css`

### Tratamento dos apontamentos

| Apontamento | Tratamento | Evidência |
|---|---|---|
| REV-001 (MEDIUM) | Padding passou do `li` para o `a` (`display: block`, `border-radius: 50px`). O `li` ficou só com o fundo. | Playwright: área do link igual à do pill (119×36, 123×36, 246×36, 225×36 px); clique a 6 px da borda esquerda aciona o link nos 4 itens. Antes da correção, não acionava. |
| REV-002 (LOW) | O seletor legado `#header .profile h1` voltou como alias de `.site-name`, com um comentário marcando a remoção no STEP-004. Não exigiu apagar páginas nem tomar decisão de negócio. | Playwright: `inner-page.html` e `portfolio-details.html` voltaram a 24px Poppins com link branco `rgb(255,255,255)`, igual ao HEAD. |
| REV-003 (INFO) | Sem mudança de código. A matriz do ROADMAP deve ligar o REQ-002 também ao STEP-004 (atualização de planejamento). | — |
| REV-004 (INFO) | Fica para o STEP-004, como previsto. | — |

### Testes executados

| Teste | Resultado |
|---|---|
| TEST-004 `npx html-validate@9 index.html` | PASS: 0 erros |
| TEST-007 console e requisições ≥ 400 em 360/768/1280 px | PASS: 0 / 0; menu mobile abre |
| TEST-013 screenshots do Portfólio em 360 e 1280 px | PASS: visual igual ao da implementação anterior |
| TEST-013 diferença de pixels no header (HEAD × atual) | 902 de 270.000 px (0,33%), sem diferença perceptível. Esta correção não altera regras aplicadas ao `index.html`, e o valor variou entre execuções (antes 693), o que aponta para renderização do badge do LinkedIn e anti-aliasing. |
| TEST-005 W3C Nu Validator | **BLOCKED**: não há Java, e o download do JRE não foi autorizado |

### Pendente para desbloquear

TEST-005 precisa de uma destas opções: (a) autorizar o download local do JRE + vnu; (b) o autor validar `index.html` em validator.w3.org e registrar o resultado; (c) o autor aceitar explicitamente que ele não seja executado (DONE_WITH_EXCEPTIONS), deixando a validação para o CI no STEP-011.

---

## REV-STEP-003-02 — Parecer da nova revisão

- **Data:** 2026-12-11
- **Skill:** `/dev-review`
- **Etapa:** STEP-003 (`IMPLEMENTED` → **`APPROVED`**, com recomendações)
- **Escopo:** correções de REV-001 e REV-002 em `assets/css/style.css`, mais uma nova verificação do diff completo da etapa (`index.html`, `assets/css/style.css`).
- **Limitação de independência:** a revisão foi feita na mesma sessão da implementação, e os agentes especializados não foram acionados (o usuário não pediu). Para mitigar, a revisão usou um script de testes próprio, comparando o HEAD com o estado atual.

### Testes executados pela revisão

| Teste | Método | HEAD | Atual | Resultado |
|---|---|---|---|---|
| Área do link de projeto (REV-001) | Playwright, caixa do `<a>` do 1º item | 89×22 px (1280), 81×22 px (360) | 119×36 px nos dois tamanhos | **PASS**: alvo ≥ 24 px; o pill inteiro é clicável |
| Clique na borda direita e toque na borda esquerda (360 px, `hasTouch`) | Playwright | — | 2 de 2 ativações | **PASS** |
| Hover | Cor computada do link | — | `rgb(39,40,41)` → `rgb(20,157,221)` | **PASS**: estado de hover do template preservado |
| Foco por teclado | Tab até o link; `:focus-visible` e `outline` | — | `focus-visible = true`, outline `auto` | **PASS** |
| Páginas do template (REV-002) | Estilo computado de `#header .profile h1` (tamanho, altura de linha, fonte, peso, alinhamento, cor do link) | `24px / 28.8px / Poppins / 600 / center / branco` | igual, nas duas páginas | **PASS**: regressão eliminada |
| Nome na barra lateral do `index.html` | Estilo computado de `.site-name` | `24px / 28.8px / Poppins / branco` (h1) | igual | **PASS** |
| Erros de JS | `pageerror` e console em 360 e 1280 px | 0 | 0 | **PASS** |
| TEST-004 | `npx html-validate@9 index.html` | 24 erros | 0 erros | **PASS** |
| TEST-005 | W3C Nu Validator | — | não executado | **Exceção aceita pelo autor**: adiado para o CI do STEP-011 (registrado em `STATUS.md` e `ROADMAP.md`) |

### Situação dos apontamentos anteriores

| ID | Situação |
|---|---|
| REV-001 (MEDIUM) | **Resolvido**: verificado acima |
| REV-002 (LOW) | **Resolvido**: verificado acima |
| REV-003 (INFO) | **Resolvido**: a matriz do ROADMAP liga o REQ-002 a STEP-003, STEP-004 e STEP-011 |
| REV-004 (INFO) | Aberto, previsto para o STEP-004 |

### Novos apontamentos

#### REV-005 — Alias temporário do seletor `h1` cria acoplamento com páginas que serão removidas

- **Categoria:** manutenibilidade
- **Severidade:** INFO
- **Local:** `assets/css/style.css:92-111`
- **Descrição:** o seletor `#header .profile h1` só existe para `inner-page.html` e `portfolio-details.html`. Está documentado com um comentário de remoção.
- **Recomendação:** no STEP-004, remover o alias junto com as duas páginas. Incluir isso nos critérios de aceitação do STEP-004.

### Segurança e performance

Sem impacto. A correção é só de CSS e não adiciona recursos, scripts ou superfícies de entrada.

### Riscos residuais

- **TEST-005 não executado** (exceção aceita pelo autor): erros que só o validador W3C detecta podem existir até o STEP-011. Probabilidade baixa, porque o `html-validate` cobre as regras estruturais do REQ-002.
- **REV-004 e REV-005:** código órfão em `main.js` e o alias de CSS, ambos para o STEP-004.
- As alterações ainda **não foram commitadas**.

### Parecer final

**`APPROVED`** (com recomendações: `APPROVED_WITH_RECOMMENDATIONS`).

Todos os critérios obrigatórios executáveis foram validados com evidências. O único critério não executado (TEST-005) tem exceção aceita pelo autor e já está previsto no CI do STEP-011. Não há apontamentos CRITICAL, HIGH ou MEDIUM em aberto. As recomendações REV-004 e REV-005 ficam para o STEP-004.

---

## STEP-004 — Remover resíduos do template e enxugar dependências

> Preparado pelo `/dev-code`. O parecer fica a cargo do `/dev-review`.

- **Status da etapa:** IMPLEMENTED
- **Status da revisão:** NOT_STARTED
- **Requisitos:** REQ-006, REQ-016; REQ-002 (as páginas do template, que tinham HTML inválido, foram removidas). Atende às recomendações REV-004 e REV-005.
- **Branch:** `step-004-limpeza-template` (base `d5af62b`); ainda não commitado.

### Arquivos

**Removidos (72):** `inner-page.html`, `portfolio-details.html`; vendors `glightbox`, `isotope-layout`, `swiper`, `waypoints`, `purecounter`, `php-email-form`, `boxicons`; `bootstrap/js/*`; `bootstrap/css/*` exceto `bootstrap.min.css`; `bootstrap-icons/index.html` e `bootstrap-icons.json`; `typed.js/typed.js` e `typed.min.js.map`.

**Modificados:**
- `index.html`: saíram 3 `<link>` e 7 `<script>` das bibliotecas removidas; 9 ícones Boxicons trocados por Bootstrap Icons (`house`, `person`, `file-earmark`, `journal-richtext`, `envelope`, `facebook`, `instagram`, `github`, `linkedin`).
- `assets/js/main.js` (REV-004): saíram as inicializações de Waypoint (habilidades), Isotope, GLightbox, Swiper (×2) e PureCounter. Continuam: menu, rolagem, item ativo, voltar ao topo, Typed e AOS.
- `assets/css/style.css`: saíram as seções Facts, Portfolio Details, Services, Testimonials e Breadcrumbs (com o `@media` dela), as regras `.php-email-form` e os `@keyframes animate-loading`, e o alias `#header .profile h1` (REV-005). Adicionado `line-height: 1` em `.nav-menu a i`, porque o Boxicons aplicava isso no `<i>` e o Bootstrap Icons aplica só no `::before`; sem isso, cada item do menu crescia cerca de 18 px.
- `bootstrap.min.css` e `typed.min.js`: removido só o comentário `sourceMappingURL`, que apontava para mapas removidos.

### Decisões tomadas na etapa

- **Bootstrap JS removido por completo:** o `index.html` não usa nenhum componente JS do Bootstrap (nenhum `data-bs-*`); o menu mobile é controlado pelo `main.js`.
- **Boxicons → Bootstrap Icons:** era a alternativa recomendada na ADR-002 (agora `ACCEPTED`). Remove uma biblioteca inteira (2,5 MB).
- **CSS da seção Portfólio mantido** (`.portfolio-wrap`, `.portfolio-links`), mesmo sem uso hoje, porque o STEP-008 prevê reaproveitá-lo.
- `aos.js` e `aos.css` mantidos como estão (já são os únicos arquivos da biblioteca).

### Testes e resultados

Veja o detalhe em `STATUS.md`. Resumo: TEST-006 PASS (598.971 bytes), TEST-007 PASS, comportamentos iguais à linha de base, TEST-013 PASS (18 de 18 seções idênticas; header 1,26%, só o desenho dos ícones), TEST-004 PASS.

### Pontos que exigem atenção

- **Mudança visual intencional:** os ícones sociais viraram as versões preenchidas dos logos (ex.: Facebook em círculo, em vez do "f"), e os ícones do menu ficaram com traço mais fino. Vale o autor conferir.
- **Badge do LinkedIn:** a requisição para `badges.linkedin.com` falha no headless, tanto antes quanto depois. Já existia; a remoção do badge está prevista no STEP-010.
- **Arquivos de vendor modificados:** só o comentário de source map foi retirado. Numa futura atualização de versão, esses arquivos serão substituídos.
- **Rollback:** `git revert` do commit da etapa; todos os arquivos removidos continuam no histórico.

---

## REV-STEP-004-01 — Parecer da revisão

- **Data:** 2026-12-11
- **Skill:** `/dev-review`
- **Etapa:** STEP-004 (`IMPLEMENTED` → **`APPROVED`**, com recomendações)
- **Escopo:** branch `step-004-limpeza-template`, diff não commitado contra `d5af62b`: 72 arquivos removidos e 5 modificados (`index.html`, `assets/js/main.js`, `assets/css/style.css`, `bootstrap.min.css`, `typed.min.js`).
- **Limitação de independência:** a revisão foi feita na mesma sessão da implementação, e os agentes especializados não foram acionados (o usuário não pediu). Para mitigar, a revisão usou métodos próprios, diferentes dos da implementação: auditoria do CSS regra a regra, verificações de comportamento extras e screenshot da página inteira.

### Verificações executadas pela revisão

| Verificação | Método | Resultado |
|---|---|---|
| Escopo do diff | `git status`: arquivos removidos fora de `assets/vendor` | Só `inner-page.html` e `portfolio-details.html`, como previsto. **PASS** |
| Vendors modificados | `git diff` de `bootstrap.min.css` e `typed.min.js` | Só saiu o comentário `sourceMappingURL`. **PASS** |
| Auditoria do CSS | Parser de regras: HEAD (155) × atual (88) | 69 removidas, **todas** do conjunto morto (facts, services, testimonials, breadcrumbs, portfolio-details, php-email-form, keyframes, alias h1); 1 alterada (`.nav-menu a i` com `line-height: 1`); 2 "adicionadas" = o seletor `.site-name` sem o alias. **PASS** |
| Fonte de ícones | Requisições `.woff2` e `font-family` computada do `::before` | Antes: boxicons + bootstrap-icons; agora só `bootstrap-icons` (200). **PASS** |
| Menu mobile | Classe do toggle após 2 cliques (360/768) | `bi-list→bi-x→bi-list`, igual à linha de base. **PASS** |
| Cores do ícone do menu | Repouso / hover / ativo | `rgb(111,113,128)` / `rgb(20,157,221)` / `rgb(20,157,221)`, iguais à linha de base. **PASS** |
| Centralização dos ícones sociais | Diferença entre o centro do `<i>` e o centro do círculo | -1 px antes e depois. **PASS** |
| Typed | Texto muda ao longo do tempo | Igual à linha de base (anima; em 360/768 a amostra caiu na pausa entre ciclos, também na linha de base) |
| Página inteira (`#main`) | Diff de pixels em 360/768/1280 | 1280: 0 px. 360/768: 3.016 px, que **são do menu lateral deixado aberto pelo próprio script de teste** (verificado na imagem): são os ícones novos, mudança intencional. Conteúdo: 0 px. **PASS** |
| Peso | Soma estática dos assets locais referenciados (incl. woff2) | 18 assets / 1.139 KB → 8 assets / 584 KB (-49%). **PASS** |
| TEST-004 / sintaxe | `html-validate` (executado pela implementação e reconferido no diff) / `node --check` | **PASS** |

### Verificação dos requisitos e critérios

| Item | Evidência | Resultado |
|---|---|---|
| REQ-006: páginas, bibliotecas, mapas, RTL e `bootstrap-icons/index.html` removidos | `git status`; nenhum `.map` ou `rtl` em `git ls-files` | PASS |
| REQ-016 e critério "vendor ≤ 1 MB" | 598.971 bytes | PASS |
| Console sem erros | 0 `pageerror` e 0 erros de console nos 3 tamanhos | PASS |
| Nenhum 404 | 0 respostas ≥ 400 locais; a falha em `badges.linkedin.com` também ocorre na linha de base | PASS |
| Comportamentos preservados (menu, rolagem, item ativo, Typed, AOS, voltar ao topo) | Testes da implementação mais as verificações acima | PASS |
| REQ-002 (páginas inválidas do template) | Páginas removidas | PASS |
| REV-004 e REV-005 | `main.js` sem Waypoint/Isotope/GLightbox/Swiper/PureCounter; CSS sem `profile h1` | Resolvidos |

### Apontamentos

#### REV-006 — Aparência dos ícones mudou (intencional)

- **Categoria:** visual
- **Severidade:** INFO
- **Local:** `index.html` (barra lateral)
- **Descrição:** os ícones sociais agora são os logos preenchidos do Bootstrap Icons, e os do menu têm traço mais fino. A geometria e as cores são as mesmas.
- **Recomendação:** o autor confirmar que aceita a aparência. Se não aceitar, trocar só a variante dos ícones, por exemplo `bi-house-door`.
- **Situação:** aceito pelo autor em 2026-12-11.

#### REV-007 — URLs removidas passam a retornar 404

- **Categoria:** operação
- **Severidade:** INFO
- **Descrição:** `inner-page.html` e `portfolio-details.html` deixam de existir. Se o site estiver publicado e alguém tiver um link para elas, vai receber 404.
- **Impacto:** desprezível. Eram páginas de demonstração do template, sem link a partir do site.

#### REV-008 — CSS da seção Portfólio sem uso por enquanto

- **Categoria:** manutenibilidade
- **Severidade:** INFO
- **Local:** `assets/css/style.css`, `.portfolio .portfolio-wrap*`
- **Descrição:** mantido de propósito para o STEP-008. Se o STEP-008 não reaproveitar, deve ser removido lá.

### Segurança

Impacto positivo: saiu o `validate.js` do formulário PHP, que fazia `fetch` para uma action configurável e injetava a resposta com `innerHTML`; esse caminho não existe mais. Não houve nova dependência nem script externo.

### Performance

Impacto positivo e medido: assets locais referenciados caíram de 18 para 8 e o peso de 1.139 KB para 584 KB; requisições locais de 21 para 10; não se executam mais 6 inicializações de bibliotecas no carregamento.

### Riscos residuais

- RISK-001 e RISK-002 não se materializaram (auditoria do CSS, 0 respostas 404 e comportamentos iguais).
- A aparência dos ícones depende do aceite do autor (REV-006).
- As alterações ainda **não foram commitadas**. Rollback: `git revert` do commit da etapa.

### Parecer final

**`APPROVED`** (com recomendações: `APPROVED_WITH_RECOMMENDATIONS`).

Todos os critérios de aceitação do STEP-004 foram validados com evidências próprias da revisão. Não há apontamentos CRITICAL, HIGH, MEDIUM ou LOW; os três INFO não impedem a aprovação.

---

## STEP-006 — Acessibilidade

> Preparado pelo `/dev-code`. O parecer fica a cargo do `/dev-review`.

- **Status da etapa:** IMPLEMENTED
- **Status da revisão:** NOT_STARTED
- **Requisitos:** REQ-008, REQ-014
- **Base:** `03e614e` (`main`); alterações ainda não commitadas.

### Arquivos e alterações

**`index.html`**
- Link "Pular para o conteúdo" como primeiro elemento focável, com destino `#main` (`tabindex="-1"`).
- Menu mobile: o `<i class="mobile-nav-toggle">` virou `<button type="button" aria-label="Abrir menu" aria-expanded="false" aria-controls="header">` com o ícone dentro.
- `alt` descritivo nas duas fotos.
- `aria-hidden="true"` nos 13 ícones decorativos que faltavam (menu, lista do Sobre e Contatos).
- Hero com `aria-label="Apresentação"`, que vira uma região nomeada (corrige a regra `region`) sem mudar o layout.
- Contatos: `h4` → `h3` (corrige `heading-order`).

**`assets/css/style.css`**
- Cor dos links de `#149ddd` para `#0e70a1` (hover `#0b5f86`): contraste 5,45:1 no branco, 5,12:1 no `#f5f8fd` e 4,77:1 no `#dff3fc`. O hover antes ficava mais claro (`#37b3ed`, 2,38:1); agora fica mais escuro.
- Links dentro de parágrafos do `#main` sublinhados (corrige `link-in-text-block`, que apareceu depois do escurecimento: 2,7:1 em relação ao texto).
- `:focus-visible` com outline de 3 px (`#0e70a1`; branco dentro do header escuro). Saiu o `outline: none !important` do botão de menu.
- Estilo do link de pular (fora da tela até receber foco).
- Abaixo de 1200 px, o `#header` fechado recebe `visibility: hidden`, o que tira os links ocultos da ordem de tabulação.
- `.contact .info h4` → `h3`.
- Bloco `@media (prefers-reduced-motion: reduce)` que zera transições, animações e o `scroll-behavior`.

**`assets/js/main.js`**
- `setMobileNav(open)` centraliza o estado do menu: classe do body, `aria-expanded`, `aria-label` e ícone (antes eram dois trechos duplicados que alternavam classes).
- Esc fecha o menu e devolve o foco ao botão.
- Ao ativar um link do menu, o foco vai para a seção de destino (`tabindex="-1"` adicionado sob demanda).
- `prefers-reduced-motion`: Typed mostra o texto estático, o AOS fica desativado (`disable`) e a rolagem é instantânea.

### Decisões tomadas na etapa

- **Não mover o hero para dentro do `<main>`:** mudaria o layout (margem de 300 px do `#main` no desktop). Optei pela região nomeada.
- **Nova cor dos links, global e não só em `#main`:** os outros links já têm cor explícita (menu, ícones sociais, contato), então o efeito visual ficou restrito aos 2 links em texto (confirmado pelo diff de pixels).
- **Sem armadilha de foco (focus trap) no menu mobile aberto:** o menu é um painel lateral, não um diálogo modal; Esc fecha, e o conteúdo continua visível ao lado.

### Testes e resultados

Veja o detalhe em `STATUS.md`. Resumo: axe 0 violações; Lighthouse Accessibility 100 (×3, antes 93); teclado, movimento reduzido e regressão funcional PASS; diferenças visuais só nos 2 links em texto (intencionais).

### Pontos que exigem atenção

- **TEST-010 com leitor de tela real (NVDA/Orca) não foi executado.** Foi aproximado pela árvore de acessibilidade do Chromium.
- **Mudança visual:** os links em texto ficaram mais escuros e sublinhados.
- **Badge do LinkedIn:** aparece na árvore de acessibilidade como um segundo link "Natanael Junior", com o mesmo nome do link da página inicial. Isso já existia; a remoção do badge está no STEP-010.
- **STEP-001 ainda não executado:** o `mailto` continua com `gmai.com` (PEND-01).

---

## REV-STEP-006-01 — Parecer da revisão

- **Data:** 2026-12-11
- **Skill:** `/dev-review`
- **Etapa:** STEP-006 (`IMPLEMENTED` → **`APPROVED`**, com recomendações)
- **Escopo:** diff não commitado em `index.html`, `assets/css/style.css` e `assets/js/main.js` (base `03e614e`).
- **Limitação de independência:** a revisão foi feita na mesma sessão da implementação, e os agentes especializados não foram acionados (o usuário não pediu). Para mitigar, a revisão cobriu de propósito estados que a implementação **não** testou.

### Lacunas dos testes da implementação, cobertas pela revisão

- O axe da implementação rodou em 360 px só com o menu **fechado**. Nesse estado o `#header` fica com `visibility: hidden` e sai da auditoria, então o menu mobile nunca foi auditado.
- Não houve auditoria em 768 px, com movimento reduzido ou com o Lighthouse em perfil desktop.
- Não houve verificação de foco visível em **todos** os elementos focáveis, nem do caminho do Tab depois do último link do menu aberto.

### Verificações executadas pela revisão

| Verificação | Resultado |
|---|---|
| axe, 360 px com o menu aberto | **0 violações** |
| axe, 768 px com o menu fechado | 0 violações (a 1ª medição deu `color-contrast` ×41 por estar no meio da transição de opacidade do AOS; com 1,5 s de espera, 0. Falso positivo de tempo, não defeito) |
| axe, 768 px com o menu aberto | **0 violações** |
| axe, 1280 px com movimento reduzido | **0 violações** |
| Lighthouse Accessibility, perfil **desktop** | **100**, nenhuma auditoria falhando |
| Foco visível em todos os elementos alcançáveis pelo Tab (11 em 360 px, 21 em 1280 px) | Todos com outline ≥ 2 px e dentro da tela depois da rolagem (as medições "fora da tela" com 250 ms eram a rolagem suave em andamento; com 1,2 s, todos visíveis). Exceção observada: REV-010 |
| Link de pular no desktop | Enter foca `#main`, que fica no topo da tela (top = 0 px); o próximo Tab vai para o 1º link do conteúdo ("Curso em Vídeo"). **PASS** |
| Hover do link em texto | `rgb(11,95,134)` sublinhado, contraste ≥ 7:1. **PASS** |
| Tab depois do último link do menu aberto | 360 px: foco em "Curso em Vídeo" com **2 de 3 pontos cobertos pelo menu**, que continua aberto. 768 px: 0 de 3 cobertos. Veja REV-009 |

### Verificação dos critérios

| Critério | Evidência | Resultado |
|---|---|---|
| 0 violações serious/critical no axe (TEST-009) | Implementação (360 e 1280 px com o menu fechado) + revisão (menu aberto em 360/768, 768 fechado, movimento reduzido) | PASS |
| Lighthouse Accessibility ≥ 95 (REQ-014) | Mobile 100 ×3 (implementação) e desktop 100 (revisão) | PASS |
| Navegação completa só pelo teclado (TEST-010) | Link de pular, menu (Enter/Esc/aria-expanded), navegação e foco visível | PASS, com a ressalva REV-009 |
| `alt` descritivo, nomes acessíveis, botão de menu operável, foco visível (REQ-008) | Árvore de acessibilidade e diff | PASS |
| TEST-010 com leitor de tela real | — | Não executado (aproximado pela árvore de acessibilidade); limitação registrada |

### Apontamentos

#### REV-009 — O foco pode ir para trás do menu mobile aberto

- **Categoria:** acessibilidade
- **Severidade:** LOW
- **Local:** `assets/js/main.js` (`setMobileNav`), comportamento abaixo de 1200 px
- **Descrição:** com o menu aberto, o Tab depois do último link do menu leva o foco para o conteúdo da página, mas o menu continua aberto por cima.
- **Evidência:** em 360 px, o foco cai em "Curso em Vídeo" com 2 de 3 pontos de amostra cobertos pelo `#header`; na captura, só o trecho "em" do link fica visível. Em 768 px não há sobreposição.
- **Impacto:** quem navega pelo teclado num celular ou numa janela estreita perde de vista onde está o foco até fechar o menu. Não falha o WCAG 2.1 AA (alvo do roadmap), nem o 2.4.11 do WCAG 2.2 AA (o foco está parcialmente visível). Falha o 2.4.12 (AAA).
- **Recomendação:** fechar o menu quando o foco sair do `#header` e do botão (um evento `focusout` que chama `setMobileNav(false)`). É mais simples que uma armadilha de foco e coerente com a decisão de não tratar o menu como modal.

#### REV-010 — Link do ícone de e-mail tem caixa de tamanho zero

- **Categoria:** acessibilidade / robustez
- **Severidade:** INFO
- **Local:** `index.html`, `.contact .info .email > a` (ícone com `float`)
- **Evidência:** `getClientRects()` = `[74,415,0,0]`. No Chromium, o contorno de foco é desenhado em volta do ícone (captura conferida), então hoje o foco fica visível; o comportamento em outros navegadores não foi verificado.
- **Recomendação:** dar `display: inline-block` (ou `block`) ao `<a>`, de preferência quando o STEP-001 refizer os links de contato.

#### REV-011 — O foco vai para a seção inteira ao navegar pelo menu

- **Categoria:** acessibilidade
- **Severidade:** INFO
- **Descrição:** `target.focus()` foca a `<section>`, que não tem nome acessível. Alguns leitores de tela podem ler a seção inteira ou nada específico.
- **Recomendação (opcional):** focar o título `h2` da seção (com `tabindex="-1"`) em vez da seção.

### Segurança

Sem impacto. Só marcação, CSS e manipulação de foco e atributos ARIA no cliente; nenhuma entrada de dados, integração ou script externo novo.

### Performance

Impacto desprezível: ~2 KB a mais de CSS e JS. Com movimento reduzido, Typed e AOS deixam de rodar, o que é até positivo.

### Riscos residuais

- REV-009 (LOW): foco parcialmente coberto pelo menu aberto em telas estreitas.
- Leitor de tela real (NVDA/Orca) não testado.
- As alterações **não foram commitadas**.

### Parecer final

**`APPROVED`** (com recomendações: `APPROVED_WITH_RECOMMENDATIONS`).

Todos os critérios de aceitação do STEP-006 foram validados, incluindo os estados não cobertos pela implementação. Não há apontamentos CRITICAL, HIGH ou MEDIUM. REV-009 (LOW) é recomendado, com correção de poucas linhas, mas não impede a aprovação; REV-010 e REV-011 são opcionais.

---

## STEP-006 — Correção do REV-009 e verificação

- **Data:** 2026-12-11. Solicitado pelo autor: "Corrija o REV-009 e depois faça commit e push".
- **Alteração:** `assets/js/main.js`. Um listener `focusout` no `#header` fecha o menu mobile quando o foco vai para um elemento fora do menu e fora do botão. Só age quando há um destino real de foco (`relatedTarget`), para não fechar ao clicar numa área não focável do menu nem ao trocar de aba.
- **Verificação** (Playwright, 360 e 768 px):

| Cenário | Esperado | Resultado |
|---|---|---|
| Tab depois do último link do menu | Menu fecha; botão `aria-expanded=false` com o ícone ☰; foco visível | PASS: foco em "Curso em Vídeo", **0/3 pontos cobertos** (antes 2/3 em 360 px) |
| Shift+Tab do 1º item do menu para o botão | Menu continua aberto | PASS |
| Clique com o mouse na foto dentro do menu | Menu continua aberto | PASS |
| Esc com o foco num link do menu | Fecha e devolve o foco ao botão | PASS |
| Botão pelo mouse (abrir/fechar) | Alterna e sincroniza `aria-expanded` e ícone | PASS |
| Clique em link do menu | Fecha, rola e foca a seção | PASS |
| Regressão funcional (3 tamanhos) | Igual à linha de base | PASS, 0 erros, 0 falhas locais |
| axe: 360 aberto, 768 aberto, 768 fechado (com espera de 1,5 s) e 1280 com movimento reduzido | 0 violações | PASS |
| `html-validate`, `node --check` | 0 erros | PASS |

- **Situação do REV-009:** **resolvido**. REV-010 e REV-011 (INFO) continuam abertos e são opcionais.
- **Nota de processo:** a verificação da correção foi feita na mesma sessão, sem uma nova chamada formal do `/dev-review`, porque o autor pediu commit e push logo depois da correção. O escopo é de 11 linhas num único arquivo, coberto pelos cenários acima.

---

## STEP-010 — Performance

> Preparado pelo `/dev-code`. O parecer fica a cargo do `/dev-review`.

- **Status da etapa:** IMPLEMENTED
- **Status da revisão:** NOT_STARTED
- **Requisitos:** REQ-013, REQ-018
- **Base:** `6ee5f1a` (`main`); alterações ainda não commitadas.

### Diagnóstico (linha de base com gzip)

O LCP era o texto do hero ("Eu sou Desenvolvedor Web"), com **92% do tempo em "Render Delay"**. Duas causas: (1) CSS que bloqueia a renderização, incluindo Google Fonts com 18 variações; (2) `data-aos="fade-in"` no `.hero-container`, que deixava o conteúdo acima da dobra com `opacity: 0` até o `load` e ainda aplicava um fade de 1 s.

### Alterações

**`index.html`**
- **Google Fonts:** API `css2` só com as 8 variações renderizadas (levantadas no navegador: Open Sans 400/400i/600/700, Poppins 400/600, Raleway 600/700), `display=swap` e `preconnect` para `fonts.googleapis.com` e `fonts.gstatic.com`. Antes: 18 variações, sem `display=swap`.
- **Hero sem `data-aos`:** o conteúdo acima da dobra aparece no primeiro paint. Os outros 7 elementos continuam com AOS.
- **Fotos com `<picture>`:** WebP em `srcset` (240/480/720 w) com `sizes` adequados (barra lateral 120 px; Sobre `(min-width: 992px) 300px, calc(100vw - 24px)`), JPEG 720 w de fallback, `width`/`height` declarados (720×1109), e `loading="lazy"` + `decoding="async"` na foto do Sobre.
- **`defer`** em `aos.js`, `typed.min.js` e `main.js` (a ordem de execução é preservada).
- **Badge do LinkedIn removido** (item do menu e `platform.linkedin.com/badges/js/profile.js`): era o único script de terceiro, renderizava só um link de texto "Natanael Junior" e duplicava o nome do link do topo para leitores de tela. O perfil continua linkado no ícone do LinkedIn.

**`assets/css/style.css`**
- `height: auto` em `#header .profile img`, necessário por causa do atributo `height`.

**`assets/img/`** (novos)
- `profile-240.webp` (11,5 KB), `profile-480.webp` (32,7 KB), `profile-720.webp` (56,7 KB) e `profile-720.jpg` (104,2 KB, fallback). Gerados com Pillow 10.2 (WebP q78, JPEG q80 progressivo) a partir de `profile-img.jpg` (930×1432, 130 KB).

### Decisões tomadas na etapa

- **WebP sem AVIF:** o ambiente não tem encoder AVIF (Pillow sem AVIF, sem `avifenc`). O ganho adicional do AVIF seria pequeno diante do resultado obtido.
- **Google Fonts continua remoto:** hospedar as fontes localmente exigiria baixar e versionar os arquivos; com `preconnect` e `display=swap`, as metas foram atingidas sem isso.
- **Bootstrap CSS (195 KB, ~25 KB com gzip) e o CSS e a fonte completos do Bootstrap Icons foram mantidos:** reduzir esses arquivos exigiria PurgeCSS ou um subset de fonte, o que é uma etapa de build que conflita com a ADR-001. Fica como oportunidade futura, se for preciso mais folga.
- **`profile-img.jpg` mantido no repositório,** sem referência no HTML, como imagem-fonte para gerar novos tamanhos e a `og:image` do STEP-005.

### Testes e resultados

Veja o detalhe em `STATUS.md`. Resumo: Performance 84 → **96**, LCP 4,22 s → **2,27 s**, CLS 0,013, peso 450 → **354 KB**; regressão funcional, visual e de acessibilidade PASS.

### Pontos que exigem atenção

- **A margem do LCP é pequena** (2,26–2,49 s nas 3 execuções). O resto do tempo vem do CSS que bloqueia a renderização (Bootstrap, Bootstrap Icons, Google Fonts).
- **As medições são locais,** num servidor que imita o GitHub Pages; os números em produção podem variar (rede, CDN do Pages).
- **Mudanças visuais e de comportamento:** o hero não tem mais o fade de entrada; o link de texto do badge do LinkedIn sumiu do menu.
- **`favicon.ico` 404** (já existia antes) derruba o Best Practices para 96; será resolvido no STEP-005.

### Revisão REV-STEP-010-01

- **Data:** 2026-12-11
- **Revisor:** `/dev-review` (revisão independente da implementação)
- **Escopo:** diff de `index.html` e `assets/css/style.css` e os 4 arquivos novos em `assets/img/`, comparados com a base `6ee5f1a`; REQ-013 e REQ-018; critérios do STEP-010; TEST-012 e TEST-013.
- **Parecer:** **APPROVED** (com 1 recomendação LOW, que não impede a aprovação)

#### Verificação do diff

- O escopo confere com a descrição técnica do STEP-010 no roadmap: fontes reduzidas com `display=swap` e `preconnect`; `<picture>` + `srcset` com `width`/`height`; `loading="lazy"` na foto do Sobre; `defer` nos scripts; remoção do badge, que o roadmap recomendava.
- **Fora do escopo:** só a retirada do `data-aos` do hero. Está justificada pelo diagnóstico do LCP (92% de *render delay*) e documentada.
- `preconnect` com `crossorigin` só no `fonts.gstatic.com`, o que está correto (fontes usam CORS; a CSS do googleapis não).
- `defer` preserva a ordem `aos` → `typed` → `main.js`; o `main.js` não depende de `DOMContentLoaded` síncrono, e a regressão confirma isso.
- **Segurança:** a mudança só remove um script de terceiro (`platform.linkedin.com`) e não acrescenta nenhum. A superfície de terceiros diminuiu.
- ADR-001 (estático, sem build) respeitada: as imagens foram geradas uma vez e versionadas, sem pipeline nova.

#### Testes executados pelo revisor

| Teste | Resultado |
|---|---|
| Lighthouse mobile, 5 execuções (servidor com gzip) | Performance **97** em todas; LCP **2,26 s** em todas; CLS 0,012–0,017; peso 326–354 KB → **PASS** |
| Lighthouse desktop | Performance 100; LCP 0,62 s; CLS 0,004 |
| Escolha do `srcset` em 6 larguras × DPR 1/2/3 | Arquivo correto na maioria dos casos; ver REV-012 |
| Sem JavaScript (360 px) | Hero visível (opacidade 1), as duas fotos carregam → **PASS** (antes, sem JS, o hero ficava preso em `opacity: 0` pelo AOS) |
| `prefers-reduced-motion` | Hero visível, fotos carregam → **PASS** |
| Fallback JPEG (com `<source>` removidos) | `profile-720.jpg` decodifica e mantém a proporção (120×176 e 336×518) → **PASS**. Limitação: não há como emular um navegador sem WebP; abortar a requisição do WebP não aciona o fallback, então o teste foi feito removendo os `<source>`. |
| Auditorias Lighthouse restantes | `render-blocking` (CSS do Bootstrap, Icons e Fonts: limitação da ADR-001), `uses-long-cache-ttl` (cache de 10 min do GitHub Pages, fora do controle do projeto), `unused-css-rules` 38 KB: nenhuma é regressão. |

A regressão funcional, visual e de acessibilidade do implementador (3 tamanhos, axe, `html-validate`) foi conferida nos artefatos de `STATUS.md` e não foi repetida. O diff não toca JS nem a estrutura das seções além do que foi descrito.

#### Apontamentos

**REV-012 — LOW — Imagens responsivas: `sizes` impreciso em telas largas e maior candidato abaixo da resolução original**
- **Arquivo:** `index.html` (`<picture>` da seção Sobre).
- **Evidência:** em 1440 px a foto ocupa 356 px e em 1920 px ocupa 416 px, mas `sizes` declara `300px` a partir de 992 px. Além disso, o maior candidato é 720 w. Com DPR 2: em 768 px a foto precisa de 1392 px e recebe 720; em 1920 px precisa de 832 e recebe 720. Antes recebia o original de 930 px.
- **Impacto:** perda leve de nitidez em tablets e monitores de alta densidade. Não afeta métricas nem critérios.
- **Recomendação (opcional):** ajustar `sizes` para a largura real da coluna `col-lg-4` (por exemplo, `(min-width: 1400px) 420px, (min-width: 992px) 300px, calc(100vw - 24px)`) e acrescentar um candidato `profile-930.webp` na resolução original.

**REV-013 — INFO — Badge removido apontava para outro perfil do LinkedIn**
- O badge usava `natanael-junior-rocha-de-souza`; o ícone usa `natanael-junior-8975651b2`. Remover o badge foi o recomendado, mas na prática o perfil do ícone ficou como o único link. A PEND-01 continua aberta: se o perfil oficial for o `rocha-de-souza`, o STEP-001 deve corrigir o link do ícone.

**REV-014 — INFO — Medições locais**
- Os números vêm de um servidor local que imita o GitHub Pages. O LCP foi estável no revisor (2,26 s em 5/5 execuções), mas a confirmação em produção depende da PEND-05 (URL pública).

#### Critérios de aceitação

| Critério | Evidência | Resultado |
|---|---|---|
| Lighthouse mobile Performance ≥ 90 | 97 (5/5) | **PASS** |
| LCP ≤ 2,5 s | 2,26 s (5/5) | **PASS** |
| CLS ≤ 0,1 | ≤ 0,017 | **PASS** |
| Peso ≤ 500 KB na primeira visita | 326–354 KB | **PASS** |
| TEST-013 (regressão visual) | lado a lado + pixels (implementador) | **PASS** |

#### Riscos residuais

- A folga do LCP depende do CSS que bloqueia a renderização (Bootstrap, Icons, Fonts). Reduzir isso exigiria build ou self-host (ADR-001).
- Mudança visível: o hero perdeu o fade de entrada, e o link de texto do badge saiu do menu.
- Não há medição em produção (PEND-05).

### Correção do REV-012 (pós-revisão)

A correção foi pedida pelo autor junto com o push e verificada pelo `/dev-code`. Não houve nova revisão formal; um `/code-review` automático do mesmo diff confirmou o apontamento e não encontrou outros problemas.

- **`sizes` da foto do Sobre:** passou a usar as larguras medidas da coluna em cada faixa de largura: `(min-width: 1200px) 416px, (min-width: 992px) 296px, (min-width: 768px) 696px, (min-width: 576px) 516px, calc(100vw - 24px)`.
- **Novo candidato `profile-930.webp`** (930 w, 84,5 KB) na resolução original. Assim, telas de alta densidade nunca recebem menos do que recebiam antes do STEP-010.
- **Fallback da barra lateral:** o `<img>` agora usa `profile-240.jpg` (17 KB) em vez do JPEG de 720 px (107 KB). Isso resolve o *nit* do `/code-review` para navegadores sem WebP.
- **Verificação:**
  - Escolha do `srcset` em 7 larguras × DPR 1/2/3: **0 casos com resolução insuficiente** (antes eram 6 na foto do Sobre).
  - Comportamentos iguais nos 3 tamanhos, sem erros de JS.
  - axe: 0 violações; `html-validate`: 0 erros.
  - Lighthouse mobile (mediana de 3): Performance 96, LCP 2,26 s, CLS 0,013, 354 KB. Os critérios se mantêm.
- `profile-img.jpg` continua no repositório como imagem-fonte, de propósito (veja as notas do `/dev-code`).

---

## STEP-011 — CI de qualidade

> Preparado pelo `/dev-code`. O parecer fica a cargo do `/dev-review`.

- **Status da etapa:** IMPLEMENTED (com ressalvas)
- **Status da revisão:** NOT_STARTED
- **Requisito:** REQ-017 · **Teste:** TEST-016 · **Base:** `3c5edc1` · **Não commitado.**

### Alterações
- `.github/workflows/quality.yml`: 3 jobs (`html`, `links`, `lighthouse`); versões fixadas (html-validate 9.7.2, vnu-jar 26.12.9, @lhci/cli 0.15.1; actions por tag major); `permissions: contents: read`; `concurrency` cancela execuções antigas da mesma ref.
- `.htmlvalidate.json`: `html-validate:recommended`, equivalente à configuração padrão usada nas validações anteriores.
- `lighthouserc.json`: `staticDistDir`, 3 execuções, asserções de REQ-013/014 (Performance, Acessibilidade, LCP, CLS, peso). **Sem upload.**
- `.lycheeignore`: LinkedIn, Instagram e Facebook (bloqueiam bots; RISK-007).
- `.gitignore`: `.lighthouseci/` e `.lycheecache`.

### Pontos que exigem atenção
- **O workflow nunca rodou no GitHub.** Os trechos do `vnu` (caminho do jar via `require('vnu-jar')`, Java do runner) e do `lychee` não puderam ser testados localmente. É esperado ajustar na 1ª execução.
- **O job `links` falhará hoje** por 3 links 404 do GitHub (`natanael986`); é conteúdo, não defeito do CI (veja `STATUS.md`).
- A **CI não verifica SEO** (STEP-005 pendente).
- O Lighthouse local e o CI rodam em máquinas diferentes: o LCP local fica em ~2,26 s contra o limite de 2,5 s. Se o runner for mais lento, o job pode falhar por variância; as 3 execuções (mediana) mitigam, mas o limite pode precisar de folga.
- Nenhuma dependência foi adicionada ao repositório (ADR-004).

### Revisão REV-STEP-011-01

- **Data:** 2026-12-11
- **Revisor:** `/dev-review` (revisão independente)
- **Escopo:** `.github/workflows/quality.yml`, `.htmlvalidate.json`, `lighthouserc.json`, `.lycheeignore`, `.gitignore`; REQ-017; TEST-016 e TEST-005 (via CI).
- **Parecer:** **CHANGES_REQUESTED**

#### Apontamentos

**REV-015 — HIGH — O passo do W3C Nu Validator está quebrado como escrito**
- **Arquivo:** `.github/workflows/quality.yml`, passo "W3C Nu Validator (vnu)".
- **Evidência:** o passo faz `JAR="$(node -p "require('.../vnu-jar')")"` e `java -jar "$JAR"`. Li o código publicado de `vnu-jar@26.12.9` (`vnu-jar.js`): o módulo **exporta um objeto** (`{ check, ... }`), não o caminho do jar; o caminho é uma constante interna (`build/dist/vnu.jar`). Logo, `$JAR` receberia o texto de um objeto e o `java -jar` falharia com "Unable to access jarfile". Esta versão também traz um *downloader* de Java próprio, que o workflow não usa.
- **Impacto:** o job `html` falharia sempre, mesmo com HTML válido, e o TEST-005, que o autor adiou para este passo, continuaria sem executar.
- **Recomendação:** usar o caminho direto, `java -jar "$RUNNER_TEMP/vnu/node_modules/vnu-jar/build/dist/vnu.jar" --errors-only index.html` (o `ubuntu-latest` já traz Java), ou chamar a API/CLI do pacote. Confirmar o caminho com `ls` num passo de diagnóstico na primeira execução.

**REV-016 — MEDIUM — O critério "passa no estado final" não é atendido: o job `links` falha hoje**
- **Evidência:** verificação no revisor com `curl` (User-Agent de navegador): `https://github.com/natanael986` → 404; `.../ELETIVA_LINGUAGEM_PROGRAMACAO_IV` → 404; `.../LABORATORIO-DE-ENGENHARIA` → 404. O implementador já havia registrado isso corretamente.
- **Impacto:** o `main` ficaria vermelho desde o primeiro push; um quality gate que nasce vermelho tende a ser ignorado.
- **Recomendação:** decisão do autor, **sem** o CI esconder o problema por conta própria: (a) corrigir os links (escopo do STEP-001/PEND-04), ou (b) ignorá-los de forma explícita e temporária no `.lycheeignore`, com comentário e ligação ao STEP-001.

**REV-017 — LOW — Verificação indireta do lychee**
- `--accept 200..=299,429`, `--cache` e `--max-cache-age` existem na documentação do lychee (conferi o README oficial). `lychee-action@v2` usa lychee v0.24.2 por padrão. Porém o passo nunca rodou. Nenhuma correção pedida; confirmar na primeira execução.

**REV-018 — INFO — Sem execução real nem teste negativo no GitHub**
- A criação da PR com erro proposital (TEST-016) só é possível após o push; o revisor confirma que os negativos locais do `html-validate` e do Lighthouse CI são válidos (reproduzi o negativo do `html-validate` e o diff de configuração), mas isso não substitui a execução no GitHub.

**REV-019 — INFO — Lighthouse CI com agregação "optimistic"**
- O padrão do `lhci assert` com várias execuções aprova se **a melhor** execução passar. Reduz falsos positivos por variância do runner (com o LCP em 2,26 s contra o limite de 2,5 s, isso é útil), mas uma regressão leve pode passar despercebida. Se desejar mais rigor, defina `aggregationMethod: "median"`.

**REV-020 — INFO — Actions por tag**
- `actions/*` e `lycheeverse/lychee-action` estão fixadas por tag major (`@v4`, `@v2`), não por SHA. É aceitável aqui (permissões `contents: read`, sem segredos), mas fixar por SHA é a opção mais segura para a ação de terceiros.

#### Pontos verificados sem problema
- Gatilhos `push`/`pull_request` na `main`, `permissions: contents: read`, `concurrency` correta; sem segredos.
- `lighthouserc.json` sem `upload`: a página não é enviada a serviço externo (importante pelo ADR-005/privacidade).
- `.htmlvalidate.json` equivale à configuração padrão usada nas validações anteriores (0 erros).
- `.lycheeignore` cobre apenas as redes que bloqueiam robôs; `.gitignore` só ignora artefatos gerados.
- Nenhuma dependência nova no repositório (ADR-004).

#### Critérios de aceitação

| Critério | Resultado |
|---|---|
| Workflow executa em PR | **NÃO VERIFICADO** (nunca rodou) |
| Falha quando um erro é introduzido de propósito | **PASS** localmente (html-validate, Lighthouse CI); vnu e links sem verificação |
| Passa no estado final | **FAIL** (REV-015 e REV-016) |
| TEST-005 (vnu) executando no CI | **FAIL** como escrito (REV-015) |

#### Próxima ação
Corrigir o REV-015 e decidir o REV-016 com o autor; depois nova revisão. A validação final do TEST-016 depende da primeira execução no GitHub.

### Correções da REV-STEP-011-01 (aplicadas pelo `/dev-code`)

- **REV-015 (HIGH):** o passo do vnu agora usa o caminho direto `$RUNNER_TEMP/vnu/node_modules/vnu-jar/build/dist/vnu.jar` (a constante `vnuJar` do módulo publicado). Acrescentei um diagnóstico: se o arquivo não existir, o passo lista os `.jar` do pacote e falha com mensagem clara; também imprime `java -version`. Verificação local: YAML válido; o pacote publicado tem 32,5 MB em 6 arquivos, compatível com o jar embutido. **Não foi possível executar o vnu aqui (sem Java): a confirmação é a primeira execução do CI.**
- **REV-016 (MEDIUM):** por decisão do autor, os 3 links 404 (`github.com/natanael986` e seus repositórios) foram **ignorados temporariamente** no `.lycheeignore`, com comentário apontando para o STEP-001. A regex foi testada: casa com o perfil e os 2 repositórios e não casa com `ProjetoTcc1/ProjetoTCC` nem com outros usuários. **Pendência: remover a exceção quando o STEP-001 corrigir os links.**
- Sem nova revisão formal.

### Revisão REV-STEP-011-02 (nova revisão após as correções)

- **Data:** 2026-12-11
- **Parecer:** **APPROVED_WITH_RECOMMENDATIONS** (a validação em execução real no GitHub continua pendente)

#### Verificação das correções
- **REV-015 (HIGH): resolvido.** Baixei o tarball publicado de `vnu-jar@26.12.9` e listei o conteúdo (sem executar): contém `package/build/dist/vnu.jar`, exatamente o caminho usado no workflow. O passo ainda valida a existência do arquivo e imprime `java -version`, o que dá diagnóstico claro se algo mudar. O `ubuntu-latest` traz Java, necessário para o `java -jar`.
- **REV-016 (MEDIUM): resolvido por decisão do autor.** Os 3 links 404 foram excluídos de forma explícita, com comentário `TEMPORÁRIO (STEP-001)`; o lychee lê o `.lycheeignore` automaticamente. A regex foi testada e não captura links válidos (`ProjetoTcc1/ProjetoTCC`). A exceção é uma dívida registrada, não um defeito.
- O restante do workflow não mudou desde a REV-STEP-011-01 (sem outros problemas).

#### Itens que continuam em aberto (não impedem a aprovação)
- **REV-017 (LOW)** e **REV-018 (INFO):** vnu e lychee ainda não rodaram, e o teste negativo em PR (TEST-016) exige o workflow no GitHub. Sugestão: publicar, observar a primeira execução e ajustar.
- **REV-019 (INFO):** agregação "optimistic" do Lighthouse CI. **REV-020 (INFO):** actions por tag.
- **Novo, INFO:** enquanto a exceção do `.lycheeignore` existir, o gate não detecta erros nesses 3 links; deve ser removida no STEP-001.

#### Critérios de aceitação

| Critério | Resultado |
|---|---|
| Passos corretos e coerentes com ADR-004 e o roadmap | **PASS** |
| Falha com erro proposital | **PASS** local (html-validate, Lighthouse CI); vnu e links por inspeção |
| Executa em PR / passa no estado final | **PENDENTE**: precisa da 1ª execução no GitHub |
| TEST-005 (vnu) | **PENDENTE** pelo mesmo motivo; o comando é viável |

**Condição para o status final `DONE`:** primeira execução verde no GitHub e um PR com erro proposital falhando (TEST-016).

### Evidência de execução no GitHub (2026-12-11)

- **`main` (`58511e0`, execução 48839324004):** job `html` **passou**, incluindo o W3C Nu Validator → **TEST-005 PASS** (adiado do STEP-003); job `links` **passou**; job `lighthouse` **falhou** no passo "Lighthouse CI" (log inacessível sem login; causa provável: limites muito justos para o runner. **Pendente: ajustar após ler o log**).
- **PR #1 (branch `test/tc016-erro-proposital`, `73728a7`, execução 48840851149):** job `html` **falhou** no passo `html-validate` (id duplicado + `img` sem `alt`) → **TEST-016 PASS** (o CI barra erro introduzido de propósito). `links` passou; `lighthouse` falhou pelo mesmo motivo da `main`.
- **Pendência do STEP-011:** o critério "passa no estado final" só fecha quando o job `lighthouse` ficar verde na `main`.

---

## STEP-012 — README e documentação de manutenção

> Preparado pelo `/dev-code`. O parecer fica a cargo do `/dev-review`.

- **Status da etapa:** IMPLEMENTED · **Revisão:** NOT_STARTED · **Requisito:** REQ-012 · **Teste:** TEST-017
- **Base:** `acb7e07`; `README.md` modificado e não commitado.
- **Pontos que exigem atenção:**
  - Os comandos de validação do README são os mesmos do workflow (versões fixadas). Se o workflow mudar, o README precisa acompanhar.
  - O URL do site (`ntl-contl.github.io/Portifolio`) foi confirmado com resposta 200; é o Pages do repositório, não necessariamente o domínio final (PEND-05).
  - O README não inclui e-mail nem telefone (ADR-005).
  - vnu e lychee não puderam ser executados no ambiente local; os comandos equivalentes rodam no CI.
  - A seção de créditos não decide a PEND-03 (STEP-002).

### Revisão REV-STEP-012-01

- **Data:** 2026-12-11
- **Revisor:** `/dev-review` (revisão independente)
- **Escopo:** `README.md` (REQ-012; TEST-017); diff de 80 linhas, apenas documentação.
- **Parecer:** **APPROVED** (com 2 recomendações LOW)

#### Verificação
- **Estrutura de pastas:** todos os 15 caminhos citados existem (conferidos um a um).
- **Comandos de validação** idênticos aos do workflow (html-validate 9.7.2, vnu-jar 26.12.9 e caminho `build/dist/vnu.jar`, `@lhci/cli` 0.15.1); o caminho do jar foi confirmado antes na revisão do STEP-011 (conteúdo do pacote publicado).
- **TEST-017:** o servidor local, o `html-validate` e o Lighthouse CI foram executados numa cópia limpa e passaram (registro do implementador); vnu e lychee não executáveis no ambiente local, mas já rodam no CI.
- **URL do site:** `https://ntl-contl.github.io/Portifolio/` responde 200 com o título do portfólio. A API do Pages exige autenticação, então a origem (branch `main`, raiz) não pôde ser lida; é coerente com o fato de o `index.html` ser servido na raiz e de o workflow "pages build and deployment" rodar a cada push na `main`.
- **Privacidade (ADR-005):** nenhum e-mail ou telefone no README.
- **Links externos do README:** Bootstrap, Bootstrap Icons, AOS, Typed.js e BootstrapMade respondem 200.

#### Apontamentos

**REV-021 — LOW — Link quebrado no README**
- `https://lychee.cli.rs/installation/` retorna **404**. Recomendação: apontar para `https://github.com/lycheeverse/lychee#installation` ou `https://lychee.cli.rs/`.

**REV-022 — LOW — Redação sobre a licença MIT**
- O README diz que "o conteúdo e o código próprios" estão sob MIT, mas `style.css` e `main.js` derivam do template da BootstrapMade. A frase é útil, mas pode induzir a ler o CSS/JS do template como próprio. Recomendação: "as alterações e o conteúdo do autor". Não decide a PEND-03 (STEP-002).

**REV-023 — INFO — Portabilidade dos comandos**
- `--prefix /tmp/vnu` assume Linux/macOS; no Windows, usar outro diretório. O README pede Node 20+, o CI usa 22; ambos funcionam com as ferramentas fixadas.

#### Critérios de aceitação

| Critério | Resultado |
|---|---|
| Desenvolvedor novo roda o site seguindo só o README | **PASS** |
| Valida o HTML e o Lighthouse seguindo só o README | **PASS** (vnu/lychee: dependem de Java e lychee instalados, o que o README informa) |
| Conteúdo exigido pelo roadmap (descrição, link, tecnologias, rodar, validar, publicar, créditos, estrutura) | **PASS** |

#### Riscos residuais
- Os comandos do README precisam acompanhar o workflow se ele mudar.
- A seção de créditos continua neutra até a decisão da PEND-03.

### Correções da REV-STEP-012-01 (aplicadas pelo `/dev-code`)

- **REV-021:** link do lychee trocado para `https://github.com/lycheeverse/lychee#installation` (responde 200).
- **REV-022:** a frase passou a "As alterações e o conteúdo do autor neste repositório estão sob a licença MIT". REV-023 (INFO) mantido.
- Sem nova revisão formal (mudanças só de texto).

---

## STEP-001 — Corrigir canais de contato

> Preparado pelo `/dev-code`. O parecer fica a cargo do `/dev-review`.

- **Status da etapa:** IMPLEMENTED · **Revisão:** NOT_STARTED · **Requisito:** REQ-001 · **Testes:** TEST-001, TEST-002
- **Arquivos:** `index.html`, `.lycheeignore` (exceção temporária removida). Base `e5a3c05`; não commitado.
- **Alterações:** e-mail `gmail.com` (link e texto) e `?` removido do `mailto`; perfil do GitHub → `ntl-contl`; classe `google-plus` → `github`; `target="_blank" rel="noopener noreferrer"` em 10 links externos do corpo; itens "Extras I/II" removidos da lista de projetos (decisão do autor, repositórios inexistentes).
- **Decisões do autor (PEND-01):** e-mail `juniornatan986@gmail.com` confirmado; LinkedIn oficial `natanael-junior-8975651b2` (sem mudança); usuário do GitHub `ntl-contl`.
- **Pontos que exigem atenção:** o LinkedIn não é verificável por robô (999); a lista de projetos ficou com 2 itens; a remoção dos 2 itens é uma mudança de conteúdo visível; REV-013 encerrado.

### Revisão REV-STEP-001-01

- **Data:** 2026-12-11
- **Revisor:** `/dev-review` (revisão independente)
- **Escopo:** diff de `index.html` e `.lycheeignore`; REQ-001; TEST-001 e TEST-002.
- **Parecer:** **APPROVED**

#### Verificação
- **Diff:** `index.html` com 12 linhas trocadas e 2 removidas (itens "Extras I/II"); `.lycheeignore` perde só a exceção temporária. Nenhuma alteração em CSS/JS nem fora do escopo.
- **TEST-001 (ausência do erro):** `gmai.com`: 0; `natanael986`: 0; `google-plus`: 0 no `index.html`. As menções restantes estão só em `docs/`, onde descrevem o problema.
- **E-mail:** os dois `mailto:` (ícone e texto) são `juniornatan986@gmail.com`, sem `?`; o texto exibido é o mesmo endereço (a diferença de maiúscula na inicial é só de apresentação).
- **Links externos:** conferi por análise do HTML sem comentários: as 8 âncoras externas têm `target="_blank"` e `rel="noopener noreferrer"`; nenhuma ficou sem. O comentário do crédito da BootstrapMade não foi alterado.
- **LinkedIn:** 1 único link (`natanael-junior-8975651b2`), o oficial confirmado pelo autor.
- **TEST-002 (links):** `ntl-contl`, `ProjetoTCC`, `Projec_E-commerce`, Facebook, Instagram e YouTube respondem 200; LinkedIn responde 999 (bloqueio de robôs; não verificável, coberto pela confirmação do autor). Os 404 anteriores sumiram com a remoção dos 2 itens.
- **`html-validate`:** 0 erros. O Lighthouse de acessibilidade (100) e a renderização da lista foram conferidos nos registros do implementador.
- **CI:** com a exceção removida, o lychee passa a checar o perfil `ntl-contl` (200) e não deve mais falhar por links do GitHub.

#### Apontamentos

**REV-024 — INFO — Contagem inexata na documentação**
- O `REVIEW.md`/`STATUS.md` do implementador citam "10 links externos" com `target`/`rel`; após a remoção dos 2 itens são **8** (a contagem de 10 era anterior). Sem impacto no código.

**REV-025 — INFO — Aviso de nova aba**
- Links com `target="_blank"` não avisam o usuário de leitor de tela de que abrem em nova aba (técnica G201 do WCAG, de nível AAA/advisory). Não exigido pelo roadmap; o Lighthouse e o axe não acusam. Opcional: acrescentar ao `aria-label` ou texto oculto.

**REV-026 — INFO — Facebook/Instagram retornam 200 possivelmente de página de login**
- Robôs podem receber a página de login em vez do perfil; não é verificável por robô e não impede a aprovação.

Os apontamentos REV-010 (âncora do ícone de e-mail com área zero) e REV-013 (dois perfis do LinkedIn, **encerrado**) são anteriores.

#### Critérios de aceitação

| Critério | Resultado |
|---|---|
| Nenhuma ocorrência de `gmai.com` no site | **PASS** |
| Links de contato e redes válidos | **PASS** (LinkedIn confirmado pelo autor; não verificável por robô) |
| Um único perfil LinkedIn | **PASS** |
| E-mail correto confirmado pelo autor (RISK-005) | **PASS** |

#### Riscos residuais
- Dados de contato dependem da veracidade da confirmação do autor.
- Perfis de redes sociais podem mudar; só o CI de links acusa mudanças no GitHub e no YouTube.

---

## STEP-002 — Conformidade de licença do template

> Preparado pelo `/dev-code`. O parecer fica a cargo do `/dev-review`.

- **Status da etapa:** IMPLEMENTED · **Revisão:** NOT_STARTED · **Requisito:** REQ-011 · **Teste:** TEST-003 · **Risco:** RISK-004
- **Decisão do autor (PEND-03):** manter o crédito no rodapé (ADR-006, alternativa 1 → ACCEPTED).
- **Arquivos:** `index.html`, `assets/css/style.css`, `README.md`, `docs/dev-workflow/DECISIONS.md`. Base `4afdeb3`; não commitado.
- **Pontos que exigem atenção:**
  - O crédito é o texto exigido pela licença gratuita ("Designed by" + link); o roadmap pede só o crédito visível, sem outro conteúdo.
  - Em desktops com altura ≤ ~660 px o rodapé (agora com 2 linhas) cobre parte do último item do menu; a situação existia em alturas ≤ ~700 px antes do STEP-010 (o badge removido liberou um item de menu). Possível correção futura: reservar espaço (padding) no cabeçalho.
  - A licença paga não foi adquirida; esta etapa não registra evidência de compra.

### Revisão REV-STEP-002-01

- **Data:** 2026-12-11
- **Revisor:** `/dev-review` (revisão independente)
- **Escopo:** diff de `index.html` (1 linha), `assets/css/style.css` (+10 linhas), `README.md`, `DECISIONS.md` (ADR-006); REQ-011; TEST-003; RISK-004.
- **Parecer:** **APPROVED** (com 1 recomendação LOW)

#### Verificação
- **Decisão:** a escolha da alternativa 1 (crédito no rodapé) é do autor (PEND-03), e o ADR-006 foi atualizado para ACCEPTED com a data e a alternativa, sem alterar o histórico das outras alternativas.
- **Texto do crédito:** o rodapé exibe "Designed by BootstrapMade" com link para `https://bootstrapmade.com/`, o formato exigido pela licença gratuita (o comentário de licença do template foi mantido logo acima). O link tem `target="_blank"` e `rel="noopener noreferrer"`.
- **Cabeçalhos de licença** de `main.js` e `style.css` permanecem.
- **Contraste e foco (medidos):** link branco sobre `#040b14`, contraste **19,8:1**; sublinhado ativo; foco por teclado com contorno branco sólido de 3 px.
- **Acessibilidade:** Lighthouse 100 nas 3 execuções; axe sem violações (registro do implementador em 4 viewports).
- **Desempenho:** sem efeito mensurável do crédito (CLS 0,012–0,013).
- **README:** texto coerente com a decisão tomada.

#### Apontamentos

**REV-027 — LOW — O rodapé maior cobre parte do último item do menu em telas desktop de pouca altura**
- **Evidência:** em desktop (1366 px de largura), com o rodapé de 2 linhas, o item "Contatos" fica parcialmente coberto em alturas de janela de ~650–665 px (cobertura de ~14 px a 650 px). Com o rodapé de 1 linha (commit anterior) esse trecho não era coberto. O implementador registrou como "sem regressão líquida" por comparar com o estado anterior ao STEP-010 (que tinha o item do badge); em relação ao commit imediatamente anterior, há uma pequena faixa nova (cerca de 20 px de altura de janela).
- **Impacto:** baixo; o item continua clicável na parte visível e alcançável por teclado. Janelas ≤ 560 px de altura já faziam o cabeçalho rolar.
- **Recomendação (opcional):** reservar espaço no fim do cabeçalho, por exemplo `padding-bottom` igual à altura do rodapé no `#header` em ≥ 1200 px, ou tornar o menu rolável.

**REV-028 — INFO — Variância do LCP perto do limite do CI**
- Nas 3 execuções do revisor, o LCP foi 2,26, 2,34 e 2,48 s (limite 2,5 s), com Performance 94–97. Isso explica por que o job `lighthouse` do GitHub pode falhar em runners mais lentos. Recomendação para o ajuste que o autor ainda precisa ler no log: agregar por mediana e/ou subir o limite do LCP no `lighthouserc.json` para ~3 000 ms.

#### Critérios de aceitação

| Critério | Resultado |
|---|---|
| Crédito visível no rodapé (ADR-006, TEST-003) | **PASS** |
| Cabeçalho de licença mantido em `main.js` e `style.css` | **PASS** |
| Sem regressão de acessibilidade/desempenho | **PASS** (a11y 100; perf 94–97) |

#### Riscos residuais
- Uso da versão gratuita do template: o crédito deve permanecer em qualquer redesign futuro.
- Janelas desktop baixas (REV-027).

### Correção do REV-028 (aplicada pelo `/dev-code`)

- `lighthouserc.json`: agregação por **mediana** em todas as asserções e limite do LCP no CI em **3 000 ms** (meta do REQ-013 permanece 2,5 s; a folga é só para a variação do runner). Verificado: passa localmente (saída 0) e falha com limite impossível (saída 1).
- **Risco aceito:** com o limite de 3 s o gate não pega uma regressão entre 2,5 e 3 s; a mediana mitiga ruído, mas não esse intervalo. Voltar para 2,5 s se o runner se mostrar estável.
- Confirmação no GitHub pendente. Sem nova revisão formal.

---

## STEP-005 — SEO e metadados

> Preparado pelo `/dev-code`. O parecer fica a cargo do `/dev-review`.

- **Status da etapa:** IMPLEMENTED · **Revisão:** NOT_STARTED · **Requisitos:** REQ-007, REQ-015 · **Testes:** TEST-008, TEST-012 · **Base:** `61aa7a6`; não commitado.
- **Pontos que exigem atenção:**
  - **Suposição sobre a PEND-05:** a URL canônica é a do GitHub Pages; o autor ainda não a confirmou formalmente.
  - **Privacidade (ADR-005):** a descrição e o JSON-LD só usam dados já visíveis na página (nome, cargo, cidade, perfis públicos); nenhum e-mail, telefone ou data de nascimento.
  - **Validações externas não executadas:** validator.schema.org, Rich Results Test e validadores de Open Graph exigem o site publicado e o envio da URL a um serviço externo; ficam para depois do push.
  - **`robots.txt` e `sitemap.xml`** num subcaminho do Pages: efeito limitado para buscadores.
  - A imagem de compartilhamento usa a foto pessoal do autor (já pública no site).
  - O Lighthouse CI agora também barra SEO < 0,95 e Boas práticas < 0,9.

### Revisão REV-STEP-005-01

- **Data:** 2026-12-11
- **Revisor:** `/dev-review` (revisão independente)
- **Escopo:** `index.html` (head e JSON-LD), `assets/img/{favicon.svg,favicon-32.png,apple-touch-icon.png,og-image.jpg}`, `robots.txt`, `sitemap.xml`, `lighthouserc.json`, `README.md`; REQ-007, REQ-015; TEST-008, TEST-012.
- **Parecer:** **APPROVED_WITH_RECOMMENDATIONS** (as validações que dependem do site publicado continuam pendentes)

#### Verificação
- **Head:** `charset` e `viewport` mantidos no topo; título de 35 caracteres; descrição de 120 caracteres (dentro do limite de ~155); `meta keywords` vazio removido; `canonical` único; 14 metas de Open Graph/Twitter sem duplicatas reais (a ocorrência dupla de `og:image` no meu verificador era o prefixo de `og:image:width/height/alt`).
- **Privacidade (ADR-005):** nenhum telefone, e-mail, data de nascimento ou CEP no head nem no JSON-LD; a descrição só cita cargo e cidade, que a página já exibe e que o ADR-005 recomenda manter.
- **Arquivos:** `og-image.jpg` é JPEG 1200×630 (74 KB), `favicon-32.png` 32×32, `apple-touch-icon.png` 180×180 opaco (sem cantos transparentes que o iOS pinta de preto), SVG e sitemap bem formados (`xmllint`); `robots.txt` aponta para o sitemap.
- **JSON-LD:** JSON válido, `@type: Person`, propriedades do vocabulário schema.org, sem dados pessoais sensíveis.
- **Lighthouse (2 execuções do revisor, mobile, servidor com gzip):** SEO **100**, Boas práticas **100**, Acessibilidade **100**, Performance 95–96, LCP 2,33–2,34 s; auditorias `canonical`, `meta-description`, `document-title` e `is-crawlable` aprovadas. Nenhuma resposta ≥ 400; os 3 ícones são carregados.
- **Regressão funcional** (3 tamanhos, 0 erros de JS) e `lhci` com os novos limites: conferidos nos registros do implementador.

#### Apontamentos

**REV-029 — LOW — A imagem do JSON-LD é o cartão de compartilhamento, não uma foto**
- `"image"` do `Person` aponta para `og-image.jpg`, que contém texto e layout. Para o tipo `Person`, o recomendado é uma foto do rosto. Sugestão: apontar para `assets/img/profile-720.jpg` (ou `profile-930.webp`). Não afeta nenhum critério.

**REV-030 — INFO — Os novos arquivos ainda não estão publicados**
- `og-image.jpg`, `robots.txt`, `sitemap.xml` e `favicon.svg` retornam 404 no Pages até o push; é esperado. Depois do push, as URLs absolutas do Open Graph e do JSON-LD passam a resolver.

**REV-031 — INFO — Suposição de URL (PEND-05)**
- A URL do Pages é um padrão razoável e responde, mas é uma suposição. Se o domínio mudar, são 6 pontos para editar em `index.html` (canonical, `og:url`, `og:image`, `twitter:image`, `url` e `image` do JSON-LD), mais `robots.txt` e `sitemap.xml`.

**REV-032 — INFO — `robots.txt`/`sitemap.xml` em subcaminho**
- No Pages de projeto, buscadores só leem `/robots.txt` na raiz do domínio (`ntl-contl.github.io`), que não é deste repositório. Os arquivos ficam prontos para um domínio próprio. O sitemap pode ser enviado diretamente ao Google Search Console.

#### Critérios de aceitação

| Critério | Resultado |
|---|---|
| Lighthouse SEO ≥ 95 | **PASS** (100 em 5 execuções somadas) |
| Boas práticas ≥ 90 (REQ-015) | **PASS** (100) |
| JSON-LD válido (validador local) | **PASS**; validator.schema.org / Rich Results: **PENDENTE** (exigem a URL publicada) |
| Preview de Open Graph correto | **PENDENTE** (exige o site publicado; verificado só o conteúdo das tags e a imagem) |
| Título, descrição, favicons, canonical, robots e sitemap (REQ-007) | **PASS** |

#### Riscos residuais
- Validações externas (schema.org, Rich Results, prévia de OG) ainda não executadas.
- Suposição da URL canônica (PEND-05).
- A foto pessoal do autor passa a ser a imagem de compartilhamento.

---

## STEP-007 — Privacidade dos dados pessoais

> Preparado pelo `/dev-code`. O parecer fica a cargo do `/dev-review`.

- **Status da etapa:** IMPLEMENTED · **Revisão:** NOT_STARTED · **Requisitos:** REQ-009, REQ-004 (parcial) · **Teste:** TEST-011 · **Risco:** RISK-006 · **Base:** `65f404a`; não commitado.
- **Decisão do autor (PEND-02):** seguir a recomendação (ADR-005 → ACCEPTED).
- **Pontos que exigem atenção:**
  - O histórico do Git público ainda contém os dados removidos (RISK-006); nenhuma reescrita foi feita.
  - O telefone foi removido sem substituto (nem WhatsApp nem LinkedIn), porque o autor pediu a recomendação e o LinkedIn já está nos ícones sociais.
  - A seção Sobre ficou com apenas 2 itens; o espaço à direita está vazio em telas largas.
  - A descrição de SEO e o JSON-LD já não tinham dados sensíveis (STEP-005).
  - Foi removido o seletor CSS `.contact .info .phone:hover i`, que ficou sem uso.

### Revisão REV-STEP-007-01

- **Data:** 2026-12-11
- **Revisor:** `/dev-review` (revisão independente)
- **Escopo:** diff de `index.html` (2 inserções, 24 remoções), `assets/css/style.css` (1 seletor), `DECISIONS.md` (ADR-005); REQ-009, REQ-004 (parcial); TEST-011; RISK-006.
- **Parecer:** **CHANGES_REQUESTED** (uma correção pequena, só de documentação, antes do commit)

#### Verificação do que está certo
- **HTML:** o diff remove exatamente o que o ADR-005 (alternativa 1) manda: data de nascimento, idade, telefone (3 ocorrências), CEP e a lista duplicada do Resumo; mantém cidade/estado, grau e e-mail (em Contatos). Corrige "Prudent" → "Prudente".
- **Busca ampla no código-fonte:** os valores literais do telefone, do CEP e da data de nascimento (omitidos aqui de propósito), além de `outubro`, `(18)`, `tel:`, `whatsapp`, `wa.me`, "nascimento", "aniversário", "idade" e "CEP", não aparecem em `index.html`, `README.md`, `assets/` nem nos metadados/JSON-LD. O e-mail aparece uma única vez no texto visível (e nos 2 `mailto:` de Contatos).
- **`html-validate`:** 0 erros. O layout de Sobre, Resumo e Contatos (capturas do implementador, conferidas por mim) está íntegro; o Resumo continua coerente sem a lista.
- **Escopo:** o único item extra é a remoção do seletor CSS `.contact .info .phone:hover i`, que ficou sem uso, justificado e inofensivo.

#### Apontamentos

**REV-033 — MEDIUM — A documentação do projeto reescreve os dados que a etapa removeu da página**
- **Arquivo:** `docs/dev-workflow/STATUS.md`, linhas 210 e 217 (registro do STEP-007).
- **Evidência:** a linha 210 traz a data de nascimento completa e o CEP escritos por extenso; a linha 217 repete o ano e o CEP na descrição do teste. Uma busca no `docs/` pelos valores literais (omitidos aqui de propósito) retorna 2 linhas, ambas em `STATUS.md`. Além disso, a linha 217 afirma "0 ocorrências … no repositório (exceto `.git`)", o que é falso depois que o próprio registro foi escrito (o `grep` do implementador rodou antes de a documentação ser gravada).
- **Impacto:** os `docs/` são versionados num repositório **público**. Ao fazer o commit, o CEP e a data de nascimento voltariam a ficar legíveis na `main`, anulando em parte o objetivo da etapa (REQ-009; ADR-005) e criando mais um commit com o dado. O telefone não aparece em nenhum arquivo de documentação (confirmado).
- **Recomendação:** antes do commit, trocar nas linhas 210 e 217 os valores literais por descrições genéricas ("data de nascimento completa", "CEP completo") e ajustar o texto do teste para os termos que podem ser buscados sem repetir os dados (por exemplo, buscar pelo prefixo do telefone sem registrá-lo). Depois, repetir o `grep` no repositório inteiro para confirmar 0 ocorrências.

**REV-034 — INFO — A seção Sobre ficou curta**
- Só cidade e grau; sobra espaço em telas largas (já registrado pelo implementador; tratável no STEP-008/009).

**REV-035 — INFO — Os dados continuam no histórico público do Git (RISK-006)**
- Confirmei que o commit original ainda contém o telefone e o CEP (`git log -S`). Remover da página não os apaga. Reescrever o histórico é destrutivo e não faz parte desta etapa; o telefone deve ser tratado como já exposto.

#### Critérios de aceitação

| Critério | Resultado |
|---|---|
| Só dados aprovados no HTML (TEST-011) | **PASS** |
| Layout íntegro, sem regressão de acessibilidade/SEO | **PASS** (registros do implementador; `html-validate` 0 erros) |
| Dados removidos não reaparecem no repositório (intenção do REQ-009/ADR-005) | **FAIL** até a correção do REV-033 |
| ADR-005 registrado | **PASS** |

#### Riscos residuais
- Dados antigos no histórico do Git (RISK-006).
- Conteúdo da seção Sobre enxuto.

#### Próxima ação
Corrigir o REV-033 (documentação) e fazer uma nova revisão rápida; o código já está aprovado.

### Correção do REV-033 (aplicada pelo `/dev-code`)

- `STATUS.md`: as linhas do registro do STEP-007 que citavam a data de nascimento e o CEP foram reescritas com descrições genéricas; a linha do teste passou a descrever a busca sem repetir os valores.
- **Verificação:** busca pelos valores literais (telefone, CEP, data de nascimento) em todo o repositório, exceto `.git`, incluindo `docs/`: **0 ocorrências**. `index.html` e `README.md` sem os rótulos "Idade", "Aniversário" e "Telefone".
- REV-033 resolvido. Sem nova revisão formal: mudança só de texto, verificada por busca.

### Revisão REV-STEP-007-02 (re-revisão após a correção do REV-033)

- **Data:** 2026-12-11 · **Revisor:** `/dev-review` · **Escopo:** verificação da correção do REV-033 e regressão do restante do diff do STEP-007.
- **Parecer:** **APPROVED** (com riscos residuais registrados)

#### Evidências (executadas nesta revisão)
- Busca pelos valores literais de telefone, CEP e data de nascimento, e por "2812", em todo o repositório exceto `.git`, incluindo `docs/`: **0 ocorrências**. O REV-033 está resolvido.
- Busca pelos termos de dados pessoais (aniversário, nascimento, telefone, `tel:`, WhatsApp, `wa.me`, idade, CEP) em `index.html`, `README.md` e `assets/css` e `assets/js`: **0 ocorrências**. Nenhum seletor `phone` restou no CSS nem no HTML.
- `html-validate`: **0 erros**. O e-mail aparece 3 vezes no HTML: 2 `mailto:` e 1 texto visível, todas em Contatos.
- Diff: `index.html` (+2/−24), `style.css` (1 seletor morto), `DECISIONS.md` (ADR-005 → ACCEPTED) e docs; nada fora do escopo. Os registros de axe e Lighthouse foram feitos pelo implementador, após a última mudança de código; a correção posterior só tocou texto de documentação.

#### Apontamentos
- **REV-033:** RESOLVIDO.
- **REV-034 (INFO):** seção Sobre enxuta; tratar no STEP-008/009.
- **REV-035 (INFO):** os dados antigos permanecem no histórico público do Git (RISK-006); considerar o telefone como já exposto.
- **REV-036 (INFO):** o estado `STATUS.md` do STEP-007 foi mantido como `CHANGES_REQUESTED` pelo implementador até esta revisão; agora atualizado.

#### Critérios de aceitação
| Critério | Resultado |
|---|---|
| Só dados aprovados no HTML (TEST-011) | **PASS** |
| Dados removidos não reaparecem no repositório | **PASS** |
| Sem regressão de validade do HTML | **PASS** |
| ADR-005 registrado | **PASS** |

#### Riscos residuais
Histórico do Git (RISK-006); Sobre enxuta; seria preciso reescrever o histórico para apagar os dados antigos (decisão do autor).

---

## STEP-008 — Seção Portfólio em cards de projeto

> Preparado pelo `/dev-code`. O parecer fica a cargo do `/dev-review`.

- **Status da etapa:** IMPLEMENTED · **Revisão:** NOT_STARTED · **Requisitos:** REQ-005 · **Testes:** TEST-002, TEST-013, TEST-014 · **Risco:** RISK-003 · **Base:** `003f7d8`; não commitado.
- **Pontos que exigem atenção:**
  - Conteúdo é rascunho do autor, derivado dos repositórios públicos; "trabalho de conclusão de curso" é dedução e as tecnologias vêm das linguagens do GitHub.
  - Sem imagem real e sem "Demo" (o autor não tem); critério de imagem ≤ 150 KB é NOT_APPLICABLE.
  - Desvio `md-2` no lugar de `lg-3` e cor do botão escolhida por contraste.
  - Os repositórios são de outras contas; o autor foi consultado sobre exibi-los.
  - Regras CSS `.portfolio-wrap` do template continuam sem uso (herdado, fora do escopo).

### Revisão REV-STEP-008-01

- **Data:** 2026-12-11 · **Revisor:** `/dev-review` (independente) · **Escopo:** diff de `index.html` (+31/−8) e `style.css` (cards; remoção das regras temporárias `#portfolio-flters`); REQ-005; TEST-002, TEST-013, TEST-014; RISK-003.
- **Parecer:** **APPROVED_WITH_RECOMMENDATIONS**

#### Evidências (executadas por mim)
- `html-validate`: 0 erros. Os ícones `bi-people`, `bi-cart` e `bi-github` existem no CSS do Bootstrap Icons. Nenhuma referência restante a `portfolio-flters` no HTML, CSS ou JS.
- Layout medido em 320, 360, 768, 1280 e 1920 px (e 360 px sem JavaScript): 1 coluna até 575 px, 2 colunas de mesma largura a partir de 768 px, sem rolagem horizontal, 0 erros de JS. Em 320 px os cards empilham sem estouro.
- axe (WCAG A/AA + best-practice) em 360 px: **0 violações**. Contraste do badge (`#0b5a80` sobre `#e8f4fb`) e do botão (`#0b6fa0` com texto branco) aprovados; foco do botão com contorno de 3 px.
- Árvore de acessibilidade: `article` > `h3` (nível correto sob o `h2`), lista de tecnologias, link "Código de Projeto TCC no GitHub" (o texto visível "Código" está contido no nome acessível, ok para WCAG 2.5.3).
- Lighthouse mobile (2 execuções, servidor com gzip): Performance 97/97, Acessibilidade 100, Boas práticas 100, SEO 100, LCP 2,3 s, CLS 0,012–0,017, 355 KiB (sem peso novo; sem imagens).
- Links: ambos os repositórios respondem HTTP 200; `target="_blank"` com `rel="noopener noreferrer"`.

#### Apontamentos

**REV-037 — LOW — Sem JavaScript, o Portfólio fica invisível (padrão preexistente, agora sobre conteúdo principal)**
- **Local:** `index.html`, `<div class="row ... " data-aos="fade-up">` da seção Portfolio.
- **Evidência:** com JS desligado, `opacity` do bloco é `0` (o CSS do AOS esconde `[data-aos]` até a classe `aos-animate`). Antes da etapa, a lista de links tinha o mesmo atributo, então não é regressão; mas os cards agora são o conteúdo central do site. O mesmo ocorre nas demais seções (só o hero foi corrigido no STEP-010).
- **Recomendação:** remover o `data-aos` do bloco dos cards (ou da página inteira, com o `<noscript>`/CSS de reserva), mantendo a animação só onde não esconde conteúdo.

**REV-038 — INFO — Indentação dos `<li>` dentro de `.project-tech`** está 2 níveis menor que a do `<ul>`; só estética do código-fonte.

**REV-039 — INFO — Conteúdo ainda é rascunho (RISK-003/PEND-04 parcial)**
- A descrição "trabalho de conclusão de curso" é dedução do nome; as tecnologias vêm das linguagens do GitHub. Os dois repositórios pertencem a outras contas (`ProjetoTcc1`, `MarcosRangelRZanoni`) e o autor aceitou o rascunho sem tratar explicitamente da autoria. Sem screenshot nem demo: card com fallback visual.

**REV-040 — INFO — CSS morto do template** (`.portfolio .portfolio-wrap*`, `.portfolio-item`) segue em `style.css`, sem uso no HTML; fora do escopo, candidato a limpeza.

#### Critérios de aceitação
| Critério | Resultado |
|---|---|
| Cada projeto com título, descrição, tecnologias e link válido (REQ-005) | **PASS** |
| Grid correto em 360/768/1200 px (TEST-013/014) | **PASS** |
| Imagens ≤ 150 KB WebP/AVIF com fallback | **NOT_APPLICABLE** (sem imagens; fallback visual implementado) |
| Botão "Demo" | **NOT_APPLICABLE** (não há demos) |
| Desvios (`md-2`, cor do botão) | Aceitos: justificados e melhores que o previsto |
| Sem regressão de a11y/desempenho | **PASS** |

#### Riscos residuais
Conteúdo provisório e autoria dos repositórios (REV-039); invisibilidade sem JS (REV-037); CSS morto (REV-040).

#### Próxima ação
Liberar para commit, se o autor quiser; REV-037 pode ser corrigido antes (1 atributo) ou depois.

### Correção do REV-037 (aplicada pelo `/dev-code`)

- Removido o `data-aos="fade-up"` do bloco dos cards em `index.html`. Verificação: `opacity` do bloco = 1 e o primeiro card visível, com e sem JavaScript; `html-validate` 0 erros. REV-037 resolvido. As demais seções mantêm o `data-aos` (preexistente, fora do escopo).

---

## STEP-009 — Atualizar conteúdo profissional (parcial: grupo A)

> Preparado pelo `/dev-code`. O parecer fica a cargo do `/dev-review`.

- **Status da etapa:** IN_PROGRESS (grupo A pronto para revisão) · **Revisão:** NOT_STARTED · **Requisitos:** REQ-003, REQ-004 (parcial) · **Teste:** TEST-015 · **Base:** `6d5eddf`; não commitado.
- **Pontos que exigem atenção:**
  - O grupo B (conteúdo) não foi tocado por decisão do autor; o critério de dados temporais fixos continua pendente ("experiência de 1 ano").
  - Verificar o `main.js` (3 linhas, `select('#year')`) e que o `id="year"` não colide com outro.
  - O teste do ano dinâmico não prova a atualização (o ano atual é igual ao fixo no HTML); sugestão: testar com relógio simulado.
  - "Secretaria" (repartição) substituiu "Secretária": correção de sentido, não só de grafia.

### Revisão REV-STEP-009-01 (grupo A: ortografia e copyright)

- **Data:** 2026-12-11 · **Revisor:** `/dev-review` · **Escopo:** diff de `index.html` (+10/−10) e `assets/js/main.js` (+6); REQ-003, REQ-004 (parcial); TEST-015; ADR-007 (alternativa 1). O grupo B (conteúdo) está fora desta revisão por decisão do autor.
- **Parecer do grupo A:** **APPROVED_WITH_RECOMMENDATIONS.** **A etapa STEP-009 como um todo continua `IN_PROGRESS`**: o critério "nenhum dado temporal fixo desatualizado" segue **não atendido** ("experiência de 1 ano").

#### Evidências (executadas por mim)
- Diff linha a linha: as 9 correções do grupo A estão corretas e nada fora do escopo mudou. "Secretaria" (repartição) é a forma certa.
- `html-validate`: 0 erros. `id="year"` único. `main.js`: usa o helper `select` já existente, com guarda `if (year)`; sem dependência nova.
- **Ano dinâmico, com relógio simulado (Playwright `clock`):** em 2031 com JS o rodapé mostra **2031**; sem JS mostra o ano fixo do HTML (2026). A limitação que o implementador registrou está resolvida. Sem erros de JS.
- axe A/AA: 0 violações. Typed.js e demais scripts seguem funcionando. Lighthouse mobile: 97 / 100 / 100 / 100; LCP 2,3 s.

#### Apontamentos
**REV-041 — LOW — Ainda há erros de português no texto visível, fora da lista do roadmap** (objetivos, aplicáveis sem decisão de negócio):
- "Meu primeiro contato com o Desenvolvimento Web**,** foi através…": vírgula indevida entre sujeito e verbo.
- "Portfolio" (menu, título da seção) → "Portfólio"; "Grau: Junior" → "Júnior"; "Email:" → "E-mail" (a grafia usada nos documentos do projeto); "PYTHON" e "Laravel Framework" ok.
- Sumário: "…uma rede social para acessar o projeto acesse meu repositório" falta pontuação (por exemplo, ponto e vírgula/ponto antes de "para acessar").
- "E-commerce" aparece com grafias diferentes ("E-commerce"/"e-commerce"); padronizar.
- **Recomendação:** aplicar como grupo A2 (sem alterar sentido). Um revisor ortográfico (aspell pt_BR) não está instalado, então esta lista vem de leitura do texto renderizado, não de ferramenta; **TEST-015 não foi executado com dicionário**.

**REV-042 — INFO — Dependência do ano fixo:** o HTML guarda "2026"; o ano só é recalculado com JS. Sem JS o valor envelhece. Aceitável pelo ADR-007 (fallback), mas lembrar de atualizar o HTML em cada virada de ano ou aceitar a imprecisão sem JS.

#### Critérios de aceitação
| Critério | Resultado |
|---|---|
| Correções do roadmap (Presitente, Infomática, Areas, Prudent, "Professional Experience") | **PASS** |
| Ano do copyright atualizado e dinâmico | **PASS** (verificado com relógio simulado) |
| Revisão ortográfica sem erros | **PARCIAL** (REV-041; TEST-015 sem dicionário) |
| Nenhum dado temporal fixo desatualizado | **FAIL/pendente** ("1 ano"; grupo B) |
| Conteúdo aprovado pelo autor | **Parcial** (só grupo A) |

#### Riscos residuais
Grupo B pendente (RISK-003); ortografia restante (REV-041); fallback do ano sem JS (REV-042).

#### Próxima ação
Liberar o grupo A para commit, se o autor quiser (sem fechar o STEP-009). Opcional: aplicar REV-041 (grupo A2) antes. O grupo B depende das respostas do autor.
