// Testes no navegador real, sobre o app exportado (out/).
// Rode depois do build: npm run build && npm run e2e
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { prepararAmbiente, PAGINAS } from './apoio.mjs';

const axe = readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8');
let amb;

before(async () => {
  amb = await prepararAmbiente();
});
after(async () => {
  await amb?.encerrar();
});

test('as páginas abrem sem erro de console nem 404', async () => {
  const problemas = [];
  for (const caminho of PAGINAS) {
    const p = await amb.novaPagina({ largura: 1280 });
    const resposta = await p.goto(amb.url + caminho, { waitUntil: 'networkidle0' });
    if (resposta.status() !== 200) problemas.push(`${caminho}: HTTP ${resposta.status()}`);
    for (const e of p.erros) problemas.push(`${caminho}: ${e}`);
    await p.close();
  }
  assert.deepEqual(problemas, []);
});

test('nenhuma rolagem lateral em 320, 375, 768 e 1440 px', async () => {
  const problemas = [];
  for (const largura of [320, 375, 768, 1440]) {
    const p = await amb.novaPagina({ largura });
    for (const caminho of PAGINAS) {
      await p.goto(amb.url + caminho, { waitUntil: 'networkidle0' });
      const { sw, vw } = await p.evaluate(() => ({ sw: document.documentElement.scrollWidth, vw: document.documentElement.clientWidth }));
      if (sw > vw) problemas.push(`${largura}px ${caminho}: ${sw} > ${vw}`);
    }
    await p.close();
  }
  assert.deepEqual(problemas, []);
});

test('acessibilidade: nenhuma violação WCAG 2.1 AA (axe-core)', async () => {
  const violacoes = [];
  for (const largura of [1280, 375]) {
    const p = await amb.novaPagina({ largura });
    for (const caminho of PAGINAS) {
      await p.goto(amb.url + caminho, { waitUntil: 'networkidle0' });
      await p.evaluate(axe);
      const r = await p.evaluate(async () => (await window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] })).violations);
      for (const v of r) violacoes.push(`${largura}px ${caminho}: ${v.id} (${v.nodes.length}) ${v.nodes[0]?.target.join(' ')}`);
    }
    await p.close();
  }
  assert.deepEqual(violacoes, []);
});

test('sem turma aberta: avisos honestos na inscrição e na presença', async () => {
  const p = await amb.novaPagina({ largura: 1280 });
  await p.goto(amb.url + '/', { waitUntil: 'networkidle0' });
  await p.waitForFunction(() => /Nenhuma inscrição aberta/.test(document.querySelector('[data-estado]')?.textContent ?? ''), { timeout: 10000 });
  await p.goto(amb.url + '/presenca/', { waitUntil: 'networkidle0' });
  await p.waitForFunction(() => /Não existe chamada disponível/.test(document.querySelector('[data-estado]')?.textContent ?? ''), { timeout: 10000 });
  await p.close();
});
