// Verifica o app exportado (out/). Rode depois de `npm run build`.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const out = fileURLToPath(new URL('../../out/', import.meta.url));
assert.ok(existsSync(out), 'Rode `npm run build` antes.');

const arquivos = [];
(function varrer(dir) {
  for (const nome of readdirSync(dir)) {
    const c = join(dir, nome);
    if (statSync(c).isDirectory()) varrer(c);
    else arquivos.push(c);
  }
})(out);
const html = arquivos.filter((a) => a.endsWith('.html')).map((a) => ({ nome: relative(out, a).split(sep).join('/'), conteudo: readFileSync(a, 'utf8') }));
const textos = arquivos.filter((a) => /\.(html|js|css|txt|xml|json)$/.test(a));

test('as três páginas do app existem', () => {
  for (const pagina of ['index.html', 'presenca/index.html', 'painel/index.html']) assert.ok(existsSync(join(out, pagina)), pagina);
});

for (const { nome, conteudo } of html) {
  test(`${nome}: idioma, título e noindex`, () => {
    assert.match(conteudo, /<html[^>]*lang="pt-BR"/);
    assert.match(conteudo, /<title>[^<]+<\/title>/);
    assert.match(conteudo, /<meta name="robots" content="noindex, nofollow"/);
  });
}

test('robots.txt bloqueia buscadores', () => {
  assert.match(readFileSync(join(out, 'robots.txt'), 'utf8'), /Disallow: \//);
});

test('a inscrição leva à Política de Privacidade do site do Instituto', () => {
  const inicio = readFileSync(join(out, 'index.html'), 'utf8');
  assert.match(inicio, /href="https:\/\/[^"]+\/privacidade\/#cursos"/);
});

test('nenhum segredo no app gerado', () => {
  for (const arquivo of textos) {
    const c = readFileSync(arquivo, 'utf8');
    assert.doesNotMatch(c, /postgres(ql)?:\/\/[^\s"']*:[^\s"']*@|npg_[A-Za-z0-9]{8,}|DATABASE_URL|TURNSTILE_SECRET_KEY|SAL_TENTATIVAS/, relative(out, arquivo));
  }
});

test('toda imagem referenciada existe', () => {
  const base = (process.env.BASE_PATH ?? '').replace(/\/$/, '');
  const faltando = [];
  for (const { nome, conteudo } of html) {
    for (const [, url] of conteudo.matchAll(/src="([^"]+\.(?:webp|png|jpe?g|svg))"/g)) {
      if (/^https?:/.test(url)) continue;
      if (!existsSync(join(out, url.slice(base.length).split('?')[0]))) faltando.push(`${nome} → ${url}`);
    }
  }
  assert.deepEqual(faltando, []);
});
