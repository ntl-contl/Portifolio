# DECISIONS — Portfólio

Registro de decisões arquiteturais. Status possíveis: `PROPOSED`, `ACCEPTED`, `REJECTED`, `SUPERSEDED`.

---

## ADR-001 — Manter site estático, sem framework nem etapa de build

### Contexto
O portfólio é uma página única em HTML/CSS/JS baseada no template iPortfolio, hospedável gratuitamente (provável GitHub Pages).

### Problema
Avaliar se as melhorias exigem migrar para um framework/gerador estático.

### Alternativas
1. **Manter HTML estático** e melhorar incrementalmente.
2. Migrar para gerador estático (Astro/Eleventy) com conteúdo em Markdown/JSON.
3. Reescrever em SPA (React/Next.js).

### Decisão
Alternativa 1.

### Justificativa
Uma página com poucas seções não justifica pipeline de build, `node_modules` e deploy mais complexo. Todos os problemas identificados (contato, HTML inválido, SEO, a11y, performance) são resolvidos sem trocar de stack. A alternativa 2 pode ser reavaliada se surgir blog ou múltiplas páginas de projeto.

### Consequências
- (+) Zero build, deploy trivial, baixo custo de manutenção.
- (−) Conteúdo de projetos fica no HTML (sem fonte de dados separada); duplicação de markup nos cards é aceitável no volume atual.

### Status
PROPOSED

---

## ADR-002 — Remover dependências e páginas não utilizadas do template

### Contexto
`assets/vendor` tem ~12 MB e 11 bibliotecas; `main.js` inicializa Isotope, GLightbox, Swiper, Waypoints e PureCounter sem que haja elementos correspondentes. Existem duas páginas de demonstração do template.

### Problema
Peso desnecessário, scripts executados sem uso, confusão na manutenção.

### Alternativas
1. **Remover tudo que não é usado** e manter só os arquivos minificados necessários.
2. Manter vendor local, mas apenas deixar de carregar os scripts.
3. Trocar vendor local por CDN.

### Decisão
Alternativa 1. Adicionalmente, recomenda-se substituir Boxicons por Bootstrap Icons (já presente) para eliminar uma biblioteca de ícones.

### Justificativa
Elimina código morto na origem, reduz o repositório e o tempo de carregamento. CDN adiciona dependência externa sem ganho relevante para um site pequeno.

### Consequências
- (+) Repositório e página mais leves; `main.js` legível.
- (−) Risco de remover algo ainda referenciado (RISK-002), mitigado por verificação de 404 e `grep`.

### Status
ACCEPTED (roadmap aprovado em 2026-12-11; aplicada no STEP-004, incluindo a troca de Boxicons por Bootstrap Icons e a remoção do Bootstrap JS, que não tinha uso)

---

## ADR-003 — Contato via `mailto:` e links, sem formulário com backend

### Contexto
O template oferece formulário PHP (`php-email-form`), que não existe no `index.html` e não funciona em hospedagem estática.

### Alternativas
1. **`mailto:` + LinkedIn/GitHub** (estado atual, corrigido).
2. Formulário com serviço terceiro (Formspree, Getform, Web3Forms).
3. Backend próprio.

### Decisão
Alternativa 1.

### Justificativa
Sem custo, sem dependência externa, sem tratamento de spam/dados pessoais de terceiros (LGPD). Um formulário pode ser adicionado futuramente se o autor desejar.

### Consequências
- (+) Simplicidade; nenhum dado de visitantes armazenado.
- (−) E-mail fica visível (possível spam) — aceitável para portfólio profissional.

### Status
PROPOSED

---

## ADR-004 — Validação automatizada via GitHub Actions com ferramentas executadas por `npx`/actions

### Contexto
Não há testes nem CI. O projeto não possui `package.json`.

### Alternativas
1. **Workflow de CI que executa `html-validate`, `lychee` e Lighthouse CI** sem adicionar `package.json` ao repositório (versões fixadas no workflow).
2. Adicionar `package.json` com devDependencies e scripts npm.
3. Apenas checklist manual.

### Decisão
Alternativa 1.

### Justificativa
Mantém o repositório sem tooling Node (coerente com ADR-001) e ainda garante quality gate automático. Execução local documentada no README via `npx`.

### Consequências
- (+) Regressões detectadas em PR.
- (−) Execução local exige Node instalado; versões precisam ser fixadas manualmente no YAML. Se o tooling crescer, migrar para a alternativa 2.

### Status
PROPOSED

---

## ADR-005 — Minimizar dados pessoais expostos

### Contexto
A página expõe telefone (3 vezes), data de nascimento, idade, cidade e CEP completo.

### Alternativas
1. **Manter apenas cidade/estado e e-mail**; telefone substituído por LinkedIn ou removido; remover data de nascimento, idade e CEP.
2. Manter tudo como está.
3. Manter telefone, remover apenas data de nascimento e CEP.

### Decisão
Recomendada: alternativa 1. **Decisão final pertence ao autor (PEND-02).**

### Justificativa
Data de nascimento + telefone + CEP facilitam golpes e engenharia social e não agregam valor para recrutadores. Idade não deve ser critério de contratação.

### Consequências
- (+) Menor superfície de exposição.
- (−) Dados permanecem no histórico do Git (RISK-006). Reescrever histórico é destrutivo e não será feito sem autorização explícita.

### Status
ACCEPTED (2026-12-11, alternativa 1 escolhida pelo autor: "siga a recomendação"; aplicado no STEP-007)

---

## ADR-006 — Conformidade com a licença do template BootstrapMade

### Contexto
A versão gratuita do iPortfolio exige manter o link de crédito no rodapé; em `index.html` ele está comentado.

### Alternativas
1. **Restaurar o crédito "Designed by BootstrapMade"** no rodapé.
2. Adquirir a licença paga, que permite remover o crédito.
3. Reescrever o CSS/JS do zero, deixando de usar o template.

### Decisão
Recomendada: alternativa 1 (custo zero, impacto visual mínimo). **Decisão final pertence ao autor (PEND-03).**

### Justificativa
Resolve o risco de licença imediatamente. A alternativa 3 só faria sentido junto com um redesign, que está fora de escopo.

### Consequências
- (+) Uso regular do template.
- (−) Link de terceiro no rodapé.

### Status
ACCEPTED (2026-12-11, alternativa 1 escolhida pelo autor: crédito "Designed by BootstrapMade" restaurado no rodapé; aplicado no STEP-002)

---

## ADR-007 — Tratamento de dados temporais (idade, anos de experiência, copyright)

### Contexto
"Idade: 20" e "experiência de 1 ano" estão fixos desde 2022 e já estão incorretos.

### Alternativas
1. **Remover idade** (alinhado a ADR-005) e expressar experiência por datas de início ("desde 2022") em vez de duração; copyright com ano calculado em JS (com ano fixo como fallback no HTML).
2. Calcular idade e duração dinamicamente em JS.
3. Manter valores fixos e atualizar manualmente.

### Decisão
Recomendada: alternativa 1.

### Justificativa
Datas absolutas nunca ficam erradas, não dependem de JS e funcionam para crawlers. Elimina o problema na origem.

### Consequências
- (+) Conteúdo não envelhece silenciosamente.
- (−) Pequeno script para o ano do copyright (opcional).

### Status
PROPOSED
