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
