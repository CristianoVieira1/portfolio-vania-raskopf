# Vânia Raskopf · Portfólio profissional

Portfólio estático em Next.js para apresentar a trajetória profissional de Vânia Raskopf e facilitar o contato de recrutadores. A experiência de 13 anos como técnica de enfermagem é descrita separadamente do estágio curricular realizado durante a graduação em Enfermagem, concluída em 2025.

## Executar localmente

Requer Node.js 22 ou superior.

```bash
npm ci
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

## Atualizar o conteúdo

- Edite os dados profissionais em `src/data/profile.ts`.
- Substitua a foto em `public/images/vania-raskopf.webp`, mantendo o nome do arquivo e atualizando o texto alternativo se necessário.
- Atualize o currículo para download em `public/documents/vania-raskopf-curriculo.pdf`. A versão publicada deve omitir números de documentos pessoais e de registro profissional.
- Revise os links de contato e a disponibilidade em `src/data/profile.ts` e `src/app/page.tsx`.
- Atualize o domínio em `public/robots.txt` e `public/sitemap.xml` caso o endereço de publicação mude.

## Validar e gerar a exportação

```bash
npm run lint
npx tsc --noEmit
npm run build
```

O build gera o site estático no diretório `out/`. A exportação usa `output: "export"`, `trailingSlash` e imagens não otimizadas para funcionar em hospedagem estática.

## GitHub Pages

O workflow `.github/workflows/deploy.yml` executa lint, validação TypeScript e build em cada push para `main` ou `master`, e publica o conteúdo de `out/` no GitHub Pages. Para este repositório, o `basePath` é `/portfolio-vania-raskopf` nas Actions. Em uma primeira configuração do repositório, selecione **Settings → Pages → Build and deployment → Source → GitHub Actions**.

O artefato `public/.nojekyll` evita que o Jekyll ignore arquivos necessários à exportação. Nenhum backend é usado.

## Estrutura

```text
src/app/                 Página, layout, metadados e estilos
src/data/profile.ts      Perfil, formação, experiências e competências
public/images/           Fotografia do portfólio
public/documents/        Currículo PDF para download
.github/workflows/       Build e deploy do GitHub Pages
```
