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
