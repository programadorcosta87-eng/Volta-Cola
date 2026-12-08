# VOLTA Cola — landing page demonstrativa

Projeto fictício e independente para portfólio. VOLTA Cola não representa uma marca real. O site é estático, sem backend, banco de dados, formulários, login ou coleta intencional de dados.

## Estrutura
- `index.html`: conteúdo semântico, SVGs originais e CSP de fallback.
- `styles.css`: identidade visual, responsividade, foco visível e movimento reduzido.
- `script.js`: menu acessível, progresso de rolagem, botão de topo, reveal, parallax, contadores e tilt.
- `vercel.json`: cabeçalhos HTTP de segurança.
- `scripts/check-site.mjs`: verificações estáticas locais e na CI.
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

Antes de divulgar, confirme o domínio definitivo, teste a implantação publicada em celular e desktop e valide os cabeçalhos HTTP no domínio real. Os metadados permitem indexação e prévias sociais básicas; não foi definido um endereço canônico nem uma imagem social porque o domínio e a identidade final ainda precisam ser confirmados.

## Segurança e privacidade
- Política CSP restritiva; scripts, estilos e recursos locais.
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
