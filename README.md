# Portfólio — Natanael Junior

Site pessoal estático (HTML, CSS e JavaScript, sem etapa de build) com apresentação, resumo profissional, projetos e contatos.

**Site publicado:** https://ntl-contl.github.io/Portifolio/

## Tecnologias

- HTML5, CSS3 e JavaScript (sem framework e sem *bundler*)
- [Bootstrap 5](https://getbootstrap.com/) (CSS) e [Bootstrap Icons](https://icons.getbootstrap.com/)
- [AOS](https://michalsnik.github.io/aos/) (animações ao rolar) e [Typed.js](https://github.com/mattboldt/typed.js) (texto animado)
- Google Fonts (Open Sans, Poppins e Raleway)
- Base visual: template iPortfolio, da [BootstrapMade](https://bootstrapmade.com/)

As bibliotecas ficam versionadas em `assets/vendor/`; não há `npm install`.

## Estrutura de pastas

```text
.
├── index.html                  # página única do site
├── assets/
│   ├── css/style.css           # estilos do site
│   ├── js/main.js              # navegação, menu mobile, Typed e AOS
│   ├── img/                    # fotos (WebP/JPEG em vários tamanhos; profile-img.jpg é a imagem-fonte)
│   └── vendor/                 # aos, bootstrap, bootstrap-icons, typed.js
├── robots.txt, sitemap.xml     # SEO
├── .github/workflows/quality.yml   # CI: HTML, links e Lighthouse
├── .htmlvalidate.json          # regras do html-validate
├── lighthouserc.json           # limites do Lighthouse CI
├── .lycheeignore               # links ignorados na checagem
└── docs/dev-workflow/          # roadmap, status, decisões e revisões do projeto
```

## Rodar localmente

Não há dependências para instalar. Basta servir a pasta com qualquer servidor estático:

```bash
python3 -m http.server 8000
```

Depois abra http://localhost:8000. (Abrir o `index.html` direto no navegador também funciona, mas um servidor reproduz melhor o ambiente publicado.)

## Validar

Requisitos: Node.js 20+ (para `npx`). O Java é necessário apenas para o validador W3C, e o Chrome/Chromium para o Lighthouse.

| O que | Comando |
|---|---|
| HTML (html-validate) | `npx html-validate@9.7.2 index.html` |
| HTML (W3C Nu Validator) | `npm install --no-save --prefix /tmp/vnu vnu-jar@26.12.9 && java -jar /tmp/vnu/node_modules/vnu-jar/build/dist/vnu.jar --errors-only index.html` |
| Desempenho e acessibilidade (Lighthouse CI) | `npx @lhci/cli@0.15.1 autorun` |
| Links | `lychee index.html` ([instalação do lychee](https://github.com/lycheeverse/lychee#installation)) |

Os mesmos passos rodam automaticamente no GitHub Actions (`.github/workflows/quality.yml`) em todo `push` e `pull_request` para a `main`. Os limites do Lighthouse estão em `lighthouserc.json`, avaliados pela mediana de 3 execuções: Performance ≥ 90, Acessibilidade ≥ 95, SEO ≥ 95, Boas práticas ≥ 90, LCP ≤ 3 s (a meta do projeto é 2,5 s; a folga cobre a variação dos servidores do GitHub), CLS ≤ 0,1 e até 500 KB.

## Publicar

O site é publicado pelo **GitHub Pages** a partir da branch `main` (raiz do repositório). Para publicar uma mudança:

```bash
git add <arquivos>
git commit -m "descrição da mudança"
git push origin main
```

O Pages reconstrói o site em alguns instantes. Para mudanças maiores, abra um *pull request* e espere o CI ficar verde antes de fazer o merge.

## Imagens

Ao trocar a foto, gere versões menores a partir da imagem-fonte e mantenha o `srcset` do `index.html` (240, 480, 720 e 930 px em WebP, com JPEG de reserva). Informe sempre `width` e `height` para evitar mudança de layout.

## Créditos e licença

- As alterações e o conteúdo do autor neste repositório estão sob a licença MIT (arquivo `LICENSE`).
- O visual parte do template **iPortfolio**, da [BootstrapMade](https://bootstrapmade.com/). O site usa a versão gratuita do template e mantém o crédito "Designed by BootstrapMade" no rodapé, como a licença exige; esses termos são independentes do `LICENSE` acima e devem ser respeitados por quem publicar ou reutilizar este projeto.
- Bootstrap, Bootstrap Icons, AOS e Typed.js pertencem aos respectivos autores e mantêm suas licenças.
