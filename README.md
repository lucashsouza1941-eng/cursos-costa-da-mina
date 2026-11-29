# Cursos · Instituto Costa da Mina

App de inscrições nos cursos de tranças, lista de presença pelo QR Code e painel da equipe do Instituto Costa da Mina (Cidade Ademar, São Paulo). É separado do site do Instituto (repositório `site-costa-da-mina`), que só tem um link para cá quando há turma aberta.

- **Páginas:** `/` (inscrição), `/presenca/` (destino do QR Code das aulas) e `/painel/` (equipe, com login).
- **Dados:** Neon (Postgres nos EUA, login Better Auth, Data API e a Neon Function `cursos`), com anti-robô Cloudflare Turnstile.
- **Publicação:** GitHub Pages, a cada push na `main` (`.github/workflows/publicar.yml`).

Passo a passo, arquitetura, regras e LGPD: [docs/CURSOS.md](docs/CURSOS.md).

## Comandos

```bash
npm run dev          # desenvolvimento
npm test             # banco (SQL real em PGlite) e regras
npm run build        # exportação estática em out/
npm run e2e:cursos   # fluxo completo no navegador contra um Neon falso local
npm run verificar    # tudo acima, mais os testes do app gerado
```

```
src/app/            páginas (inscrição, presença, painel)
src/modulos/cursos/ scripts das páginas e regras compartilhadas
neon/               banco (migrações, RLS) e Neon Function "cursos"
tests/              banco, regras, app gerado e navegador
```
