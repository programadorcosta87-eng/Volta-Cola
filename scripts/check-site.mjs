import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const failures = [];
const fail = message => failures.push(message);
const html = readFileSync('index.html', 'utf8');
const js = readFileSync('script.js', 'utf8');
const css = readFileSync('styles.css', 'utf8');
let config;

try {
  config = JSON.parse(readFileSync('vercel.json', 'utf8'));
} catch {
  fail('vercel.json não contém JSON válido');
  config = {};
}

const ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map(match => match[1]);
const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
if (duplicates.length) fail('IDs duplicados: ' + [...new Set(duplicates)].join(', '));

const idSet = new Set(ids);
for (const match of html.matchAll(/\bhref=["']#([^"']+)["']/g)) {
  if (!idSet.has(match[1])) fail('Âncora sem destino: #' + match[1]);
}
for (const match of html.matchAll(/<(?:script|link)\b[^>]*(?:src|href)=["']([^"']+)["'][^>]*>/g)) {
  const path = match[1];
  if (/^(?:https?:)?\/\//i.test(path) || path.startsWith('data:') || path.startsWith('#')) continue;
  const localPath = path.split(/[?#]/)[0].replace(/^\/+/, '');
  if (localPath && !existsSync(resolve(localPath))) fail('Recurso local ausente: ' + path);
}
for (const match of js.matchAll(/\$\('#([^']+)'\)/g)) {
  if (!idSet.has(match[1])) fail('Seletor JavaScript sem elemento HTML: #' + match[1]);
}

if (!/<html\s+lang=["']pt-BR["']/i.test(html)) fail('Idioma do documento deve ser pt-BR');
if (!/<meta\s+name=["']viewport["']/i.test(html)) fail('Meta viewport ausente');
if (!/<meta\s+name=["']description["']/i.test(html)) fail('Meta description ausente');
if (/name=["']robots["'][^>]*content=["'][^"']*noindex/i.test(html)) fail('A página está marcada como noindex');
if (!html.includes('property="og:title"') || !html.includes('property="og:description"') || !html.includes('property="og:url"')) fail('Metadados Open Graph incompletos');
if (!html.includes('rel="canonical"') || !html.includes('https://volta-cola.vercel.app/')) fail('URL canônica de produção ausente');
if (!html.includes('rel="icon"') || !existsSync(resolve('favicon.svg'))) fail('Favicon SVG ausente');
if (!existsSync(resolve('robots.txt'))) fail('robots.txt ausente');
if (!html.includes('Content-Security-Policy')) fail('CSP meta ausente');
if (!/style-src 'self' 'unsafe-inline'/.test(html)) fail('CSP meta deve permitir estilos dinâmicos necessários às animações');
if (!/script-src 'self'/.test(html)) fail('CSP meta deve restringir scripts à mesma origem');
if (!html.includes('class="skip-link"')) fail('Link para pular ao conteúdo ausente');
if (!/<main\b[^>]*\bid=[\"']top[\"'][^>]*\btabindex=[\"']-1[\"']/i.test(html)) fail('Destino do link de pular deve receber foco');
if (!/document\.documentElement\.classList\.add\(['\"]js['\"]\)/.test(js)) fail('Classe JS para revelar conteúdo progressivamente ausente');
if (!/document\.documentElement\.classList\.add\(['"]js['"]\);\s*\}\)\(\);\s*$/.test(js)) fail('Classe JS deve ser ativada somente após a inicialização');
if (!/\.js \.nav-links\{position:fixed/.test(css) || !/\.nav-links\{max-width:calc\(100vw - 120px\)/.test(css)) fail('Navegação móvel deve funcionar com e sem JavaScript');
if (!/\.js \.reveal\{/.test(css) || !/\.js \.reveal\.in\{/.test(css)) fail('Conteúdo não pode depender de JavaScript para ficar visível');
if (!/links\.addEventListener\(['\"]click['\"]/.test(js)) fail('Fechamento do menu após ativação de link ausente');
if (/\beval\s*\(|\.innerHTML\b/.test(js)) fail('Uso de eval ou innerHTML detectado');
if (!js.includes('prefers-reduced-motion')) fail('Tratamento de movimento reduzido ausente');
if (!css.includes('prefers-reduced-motion')) fail('CSS de movimento reduzido ausente');

/* Evita regressão: querySelector retorna um elemento, não uma coleção iterável. */
if (!/const\s+parallaxElements\s*=\s*\$\$\(/.test(js)) fail('Parallax deve usar querySelectorAll');
if (!/parallaxElements\.forEach\(/.test(js)) fail('Loop dos elementos de parallax ausente');
if (/const\s+parallax\s*=\s*\$\(/.test(js)) fail('Parallax usa querySelector singular');
if (!/aria-expanded/.test(js) || !/Escape/.test(js)) fail('Controles essenciais de acessibilidade do menu ausentes');

const headers = config.headers?.filter(item => !item.has && !item.missing).flatMap(item => item.headers || []) || [];
for (const name of [
  'Content-Security-Policy',
  'X-Content-Type-Options',
  'X-Frame-Options',
  'Referrer-Policy',
  'Permissions-Policy',
  'Strict-Transport-Security',
  'Cross-Origin-Opener-Policy',
  'Cross-Origin-Resource-Policy'
]) {
  if (!headers.some(header => header.key === name)) fail('Cabeçalho de segurança ausente: ' + name);
}
const csp = headers.find(header => header.key === 'Content-Security-Policy')?.value || '';
if (!csp.includes("default-src 'none'") || !csp.includes("frame-ancestors 'none'")) {
  fail('CSP HTTP deve bloquear por padrão e impedir enquadramento');
}
const scriptPolicy = csp.split(';').map(part => part.trim()).find(part => part.startsWith('script-src ')) || '';
const stylePolicy = csp.split(';').map(part => part.trim()).find(part => part.startsWith('style-src ')) || '';
if (!scriptPolicy.includes("'self'") || /unsafe-inline|unsafe-eval/.test(scriptPolicy)) fail('CSP HTTP deve manter scripts locais sem código inline ou eval');
if (!stylePolicy.includes("'self'") || !stylePolicy.includes("'unsafe-inline'")) fail('CSP deve permitir estilos dinâmicos necessários às animações');
const productionIndexRule = config.headers?.find(rule => rule.has?.some(condition => condition.type === 'host' && condition.value === 'volta-cola.vercel.app'));
if (!productionIndexRule?.headers?.some(header => header.key === 'X-Robots-Tag' && /index,\s*follow/i.test(header.value))) fail('Indexação deve ser liberada somente no domínio de produção');
if (headers.some(header => header.key === 'X-Robots-Tag')) fail('X-Robots-Tag não deve ser aplicado globalmente aos previews');


/* Regressões adicionais de acessibilidade e estrutura. */
for (const match of html.matchAll(/<button\\b([^>]*)>/gi)) {
  if (!/\\btype=[\\"'](?:button|submit|reset)[\\"']/i.test(match[1])) fail('Botão sem atributo type explícito');
}
for (const match of html.matchAll(/<a\\b([^>]*)>([\\s\\S]*?)<\\/a>/gi)) {
  const attributes = match[1];
  const content = match[2].replace(/<svg[\\s\\S]*?<\\/svg>/gi, '').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').trim();
  if (!content && !/\\baria-label=[\\"'][^\\"']+[\\"']/i.test(attributes)) fail('Link sem nome acessível');
  if (/\\btarget=[\\"']_blank[\\"']/i.test(attributes) && !/\\brel=[\\"'][^\\"']*noopener/i.test(attributes)) fail('Link em nova aba sem rel=noopener');
}
for (const attr of ['aria-controls', 'aria-labelledby', 'aria-describedby']) {
  for (const match of html.matchAll(new RegExp('\\\\b' + attr + '=["\\\\']([^"\\\\']+)["\\\\']', 'g'))) {
    for (const id of match[1].split(/\\s+/)) if (!idSet.has(id)) fail(attr + ' aponta para ID inexistente: ' + id);
  }
}
const cssWithoutComments = css.replace(/\\/\\*[\\s\\S]*?\\*\\//g, '');
if ((cssWithoutComments.match(/{/g) || []).length !== (cssWithoutComments.match(/}/g) || []).length) fail('CSS contém blocos de regras desbalanceados');
if (/https?:\\/\\//i.test(cssWithoutComments)) fail('CSS contém dependência externa; recursos devem ser locais');
if (/<(?:img|source)\\b(?![^>]*\\balt=)[^>]*>/i.test(html)) fail('Imagem sem atributo alt');

if (failures.length) {
  for (const failure of failures) console.error('FAIL:', failure);
  process.exitCode = 1;
} else {
  console.log('OK: HTML, IDs, âncoras, recursos, seletores JS, SEO, CSP, cabeçalhos, menu e parallax.');
}
