# VOLTA Cola — landing page demonstrativa

Projeto fictício e independente para portfólio. VOLTA Cola não representa uma marca real. O site é estático, sem backend, banco de dados, formulários, login ou coleta intencional de dados.

## Estrutura
- `index.html`: conteúdo semântico, SVGs originais, SEO e CSP de fallback.
- `favicon.svg`: ícone vetorial da marca.
- `robots.txt`: instruções públicas de rastreamento.
- `styles.css`: identidade visual, responsividade, foco visível e movimento reduzido.
- `script.js`: menu acessível, progresso de rolagem, botão de topo, reveal, parallax, contadores e tilt.
- `vercel.json`: cabeçalhos HTTP de segurança.
- `scripts/check-site.mjs`: verificações estáticas locais e na CI, incluindo referências ARIA, nomes acessíveis, botões, imagens, integridade CSS e recursos externos.
- CI com permissões mínimas, Actions fixadas por SHA, cancelamento de execuções obsoletas e limite de tempo.
- `.github/workflows/quality.yml`: verificações automáticas em push e pull request.

## Executar localmente
Abra `index.html` diretamente ou execute:

```sh
python3 -m http.server 8080
```

Acesse http://localhost:8080.

## Verificações
Requer Node.js 20 ou superior; nenhuma dependência npm é necessária:

```sh
node --check script.js
node scripts/check-site.mjs
git diff --check
```

## Publicação na Vercel
Importe o repositório na Vercel usando **Other** como framework, sem comando de build e com a raiz do projeto como diretório de saída. O `vercel.json` aplica cabeçalhos HTTP de segurança. O projeto não exige variáveis de ambiente nem etapa de build.

O domínio de produção atual é `https://volta-cola.vercel.app/` e está definido como URL canônica. O site publica instruções de rastreamento, metadados Open Graph e Twitter, favicon SVG e cabeçalho explícito de indexação. Uma imagem social personalizada ainda não foi definida. Teste a implantação publicada em celular e desktop após cada alteração.

## Segurança e privacidade
- Política CSP restritiva; scripts e recursos locais. Estilos inline são permitidos porque animações, barra de progresso e inclinação atualizam propriedades CSS por JavaScript; código JavaScript inline continua bloqueado.
- Cabeçalhos contra MIME sniffing, clickjacking e vazamento de referrer.
- Sem `eval()`, `innerHTML`, formulários, cookies, armazenamento local ou requisições externas no código atual.
- Geolocalização, câmera e microfone permanecem desativados.
- Nunca inclua credenciais, tokens, arquivos `.env`, dados pessoais ou URLs de sessões privadas no repositório ou em mensagens de commit.
- O histórico Git deve ser tratado como público e permanente. Se uma URL privada ou credencial já foi publicada, revogue/reinicie o acesso correspondente; remover o texto de um arquivo atual não apaga versões antigas.

## Conteúdo demonstrativo
Estatísticas e alegações de produto são fictícias e estão identificadas como demonstração. Links de redes sociais, contato, termos e política de privacidade não são apresentados como destinos funcionais enquanto não existirem URLs e documentos reais.

## Personalização
- Cores: variáveis em `:root` em `styles.css`.
- Latas: classes `.can-original`, `.can-noir`, `.can-zero` e `.can-cherry`.
- Textos e seções: `index.html`.
