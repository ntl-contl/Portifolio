# STATUS — Roadmap de melhoria do Portfólio

**Planejamento:** `APPROVED` (aprovado pelo autor em 2026-12-11)
**Última atualização:** 2026-12-11
**Etapa atual:** STEP-003 — `APPROVED` (REV-STEP-003-02, com recomendações; exceção aceita: TEST-005 → CI)

## Etapas

| Etapa | Título | Fase | Status | Bloqueio |
|---|---|---|---|---|
| STEP-001 | Corrigir canais de contato | 1 — Correções críticas | PENDING | PEND-01 |
| STEP-002 | Conformidade de licença do template | 1 — Correções críticas | PENDING | PEND-03 |
| STEP-003 | HTML válido e consistente | 1 — Correções críticas | **APPROVED** (DONE_WITH_EXCEPTIONS: TEST-005 → STEP-011) | — |
| STEP-004 | Remover resíduos do template e dependências | 2 — Limpeza | PENDING | — (incluir REV-004 e REV-005) |
| STEP-005 | SEO e metadados | 3 — Qualidade técnica | PENDING | PEND-05 (parcial) |
| STEP-006 | Acessibilidade | 3 — Qualidade técnica | PENDING (parcialmente adiantada no STEP-003) | — |
| STEP-007 | Privacidade dos dados pessoais | 3 — Qualidade técnica | PENDING | PEND-02 |
| STEP-008 | Seção Portfólio em cards | 4 — Conteúdo | PENDING | PEND-04 |
| STEP-009 | Atualizar conteúdo profissional | 4 — Conteúdo | PENDING | PEND-04 |
| STEP-010 | Performance | 3 — Qualidade técnica | PENDING | — |
| STEP-011 | CI de qualidade (GitHub Actions) | 5 — Automação | PENDING | — (deve incluir TEST-005 / W3C) |
| STEP-012 | README e documentação | 5 — Automação | PENDING | — |

## STEP-003 — Registro de execução

- **Requisitos:** REQ-002 (atendido), REQ-003 (parcial: `lang="pt-BR"`; a ortografia fica para o STEP-009).
- **Arquivos modificados:** `index.html`, `assets/css/style.css`.
- **Desvio de ordem:** executado antes do STEP-001, a pedido do autor (veja a nota no ROADMAP).

### Testes executados

| Teste | Comando / método | Ambiente | Resultado |
|---|---|---|---|
| TEST-004 | `npx html-validate@9 index.html` | Local, Node v24.15.0 | **PASS**: 0 erros (linha de base: 24 erros) |
| TEST-005 | W3C Nu Validator (`vnu`) | — | **BLOCKED**: Java não está instalado no ambiente. A versão online não foi usada para não enviar a página (que tem dados pessoais) a um serviço externo sem autorização. Fica coberto pelo CI no STEP-011 ou por validação manual do autor. |
| TEST-007 | Playwright + Chromium headless: console e respostas ≥ 400 em 360/768/1280 px | Local | **PASS**: 0 erros de JS e 0 requisições com falha, antes e depois |
| TEST-013 | Screenshots antes (HEAD) × depois nas seções header, skills e portfolio em 360/768/1280 px | Local | **PASS**, com as diferenças descritas abaixo |
| — | Menu mobile abre (360 e 768 px) | Local | **PASS** |

**Diferenças visuais (TEST-013):**
- Header: layout igual; 693 de 270.000 px diferentes (0,26%), sem mudança perceptível (anti-aliasing).
- Portfólio, desktop: aparência equivalente (um "pill" por projeto).
- Portfólio, 360 px: **melhorou**. Antes os itens vazavam para fora da tela; agora quebram linha.
- Habilidades: **mudança intencional**. O markup `.progress` sem barras virou uma lista de badges, como previsto no roadmap.

## Bloqueios conhecidos

| ID | Descrição | Afeta |
|---|---|---|
| PEND-01 | Confirmar o e-mail correto e o perfil oficial do LinkedIn. | STEP-001 |
| PEND-02 | Definir quais dados pessoais continuam públicos (ADR-005). | STEP-007 |
| PEND-03 | Manter o crédito da BootstrapMade ou comprar a licença (ADR-006). | STEP-002 |
| PEND-04 | Fornecer o conteúdo atualizado. | STEP-008, STEP-009 |
| PEND-05 | Confirmar a hospedagem e a URL pública. | STEP-005, STEP-012 |

## Revisão

- **REV-STEP-003-01** (2026-12-11): `CHANGES_REQUESTED`. Detalhes em `REVIEW.md`.
  - REV-001 (MEDIUM): área clicável dos links de projeto ficou menor. Correção obrigatória.
  - REV-002 (LOW): regressão visual em `inner-page.html` e `portfolio-details.html`. Corrigir ou aceitar explicitamente.
  - REV-003, REV-004 (INFO): rastreabilidade e código órfão, para o STEP-004.
  - TEST-005 (W3C) continua BLOCKED: não há Java no ambiente.

- **Correções (2026-12-11, `/dev-code`):** REV-001 e REV-002 corrigidos em `assets/css/style.css`, com evidências em `REVIEW.md`. TEST-004, TEST-007 e TEST-013 PASS.

- **Exceção aceita (2026-12-11):** o autor aceitou adiar o TEST-005 (validador W3C) para o CI do STEP-011. Risco residual: erros que só o validador W3C detecta podem existir até lá. O `html-validate` cobre as regras estruturais do REQ-002.

- **REV-STEP-003-02** (2026-12-11): `APPROVED` (com recomendações). REV-001, REV-002 e REV-003 resolvidos. Recomendações para o STEP-004: REV-004 (JS órfão em `main.js`) e REV-005 (remover o alias `#header .profile h1` junto com as páginas do template).

## Próxima ação recomendada

1. Commitar o STEP-003 (as alterações ainda não estão commitadas).
2. STEP-004 (limpeza do template), que não depende de pendências e já inclui REV-004 e REV-005.
3. STEP-001 e STEP-002 assim que PEND-01 (e-mail/LinkedIn) e PEND-03 (crédito do template) forem respondidas.
