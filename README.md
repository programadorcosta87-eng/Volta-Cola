# VOLTA Cola — Landing Page demonstrativa

Projeto **fictício e independente**, feito para portfólio. A marca VOLTA Cola não existe e não tem relação com nenhuma empresa real. Site 100% estático: sem backend, sem banco de dados, sem formulários, sem coleta de dados.

## Arquivos
- `index.html` — estrutura semântica, CSP, sprite SVG (logo e latas originais)
- `styles.css` — design, animações, responsividade, `prefers-reduced-motion`
- `script.js` — menu mobile, progresso de rolagem, reveal, parallax, contadores, tilt

## Executar localmente
Basta abrir `index.html` no navegador. Para servir por HTTP:
```
python3 -m http.server 8080
```
e acesse http://localhost:8080

## Publicar de graça
**GitHub Pages:** suba os 4 arquivos para um repositório → Settings → Pages → Branch `main` / pasta `/ (root)`.
**Vercel:** importe o repositório (Framework: Other, sem build) ou arraste a pasta no painel.

## Bibliotecas
Nenhuma. HTML, CSS e JavaScript puros. Ícones são SVGs inline próprios. Fontes do sistema (sem requisições externas).

## Imagens e créditos
Nenhuma imagem externa. Latas, logo e composições da galeria são SVGs originais criados para este projeto.

## Segurança (checklist)
- CSP restritiva via `<meta>`: sem scripts/estilos inline, sem origens externas
- Sem `eval()`, sem `innerHTML`, sem dados de terceiros
- Sem formulários, login, APIs, cookies ou armazenamento
- Nenhum link externo (se adicionar, use `rel="noopener noreferrer"`)
- Dica: no Vercel/Netlify, adicione também `frame-ancestors 'none'` e `X-Content-Type-Options: nosniff` via cabeçalhos

## Personalizar
- Cores: variáveis em `:root` no `styles.css`
- Latas: classes `.can-original`, `.can-noir`, `.can-zero`, `.can-cherry` (defina `--can-a/b/c`)
- Textos: direto no `index.html`
- Para usar fotos reais próprias ou licenciadas, adicione `<img>` com `loading="lazy"`, `width` e `height` e inclua `img-src 'self'` na CSP (já permitido)
