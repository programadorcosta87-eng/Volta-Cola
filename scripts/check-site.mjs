import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const fail = message => {
  console.error('FAIL:', message);
  process.exitCode = 1;
};
const html = readFileSync('index.html', 'utf8');
const js = readFileSync('script.js', 'utf8');
const css = readFileSync('styles.css', 'utf8');
const config = JSON.parse(readFileSync('vercel.json', 'utf8'));

const ids = [...html.matchAll(/\\bid=["']([^"']+)["']/g)].map(match => match[1]);
const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
if (duplicates.length) fail('IDs duplicados: ' + [...new Set(duplicates)].join(', '));

const idSet = new Set(ids);
for (const match of html.matchAll(/\\bhref=["']#([^"']+)["']/g)) {
  if (!idSet.has(match[1])) fail('Âncora sem destino: #' + match[1]);
}
for (const match of html.matchAll(/<(?:script|link)\\b[^>]*(?:src|href)=["']([^"']+)["'][^>]*>/g)) {
  const path = match[1];
  if (/^(?:https?:)?\\/\\//i.test(path) || path.startsWith('data:')) continue;
  const localPath = path.split(/[?#]/)[0];
  if (localPath && !existsSync(resolve(localPath))) fail('Recurso local ausente: ' + path);
}
if (!html.includes('Content-Security-Policy')) fail('CSP meta ausente');
if (!html.includes('class="skip-link"')) fail('Link para pular ao conteúdo ausente');
if (/\\beval\\s*\\(|\\.innerHTML\\b/.test(js)) fail('Uso de eval ou innerHTML detectado');
if (!js.includes('prefers-reduced-motion')) fail('Tratamento de movimento reduzido ausente');
if (!css.includes('prefers-reduced-motion')) fail('CSS de movimento reduzido ausente');

/* Evita regressão: querySelector retorna um elemento, não uma coleção iterável. */
if (!/const\\s+parallaxElements\\s*=\\s*\\$\\$\\(/.test(js)) {
  fail('Elementos de parallax devem ser obtidos com querySelectorAll');
}
if (!/parallaxElements\\.forEach\\(/.test(js)) {
  fail('Loop dos elementos de parallax ausente');
}
if (/const\\s+parallax\\s*=\\s*\\$\\(/.test(js)) {
  fail('Parallax usa querySelector singular e pode interromper a execução');
}

const headers = config.headers?.flatMap(item => item.headers || []) || [];
for (const name of ['Content-Security-Policy','X-Content-Type-Options','X-Frame-Options','Referrer-Policy','Permissions-Policy']) {
  if (!headers.some(header => header.key === name)) fail('Cabeçalho de segurança ausente: ' + name);
}
if (!process.exitCode) console.log('OK: estrutura, âncoras, recursos locais, CSP, cabeçalhos, parallax e verificações básicas.');
