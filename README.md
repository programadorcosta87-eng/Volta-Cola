# VOLTA Cola ⚡

Landing page conceitual de uma marca fictícia de refrigerante, desenvolvida como projeto independente de portfólio. O projeto apresenta uma identidade visual própria, composições vetoriais em SVG e uma experiência responsiva com animações leves — sem backend e sem dependências de terceiros.

<p align="center">
  <a href="https://volta-cola.vercel.app/"><strong>Ver demonstração ao vivo</strong></a>
  ·
  <a href="https://github.com/programadorcosta87-eng/Volta-Cola">Código-fonte</a>
</p>

> **Aviso:** VOLTA Cola é uma marca fictícia, criada exclusivamente para fins demonstrativos e de portfólio. Não representa um produto comercial nem possui vínculo com empresas ou marcas existentes. Textos, estatísticas e características dos produtos são conceituais.

## ✨ Visão geral

A página foi construída como uma experiência de apresentação de marca, com navegação por seções e elementos visuais feitos para o próprio projeto.

- **Identidade visual original:** paleta escura, acentos vibrantes, tipografia expressiva e ilustrações vetoriais.
- **Produtos conceituais:** quatro sabores — Original, Noir, Zero Açúcar e Cereja.
- **Seções editoriais:** apresentação da marca, produtos, experiência, campanha e galeria.
- **Interações:** menu móvel, indicador de progresso de rolagem, botão de voltar ao topo, animações de entrada, parallax, contadores e efeito tilt nos cartões.
- **Responsividade:** layout adaptado para dispositivos móveis e telas maiores.
- **Acessibilidade:** estrutura semântica, nomes acessíveis, navegação por teclado, link para pular ao conteúdo e respeito à preferência por movimento reduzido.
- **Privacidade:** site estático, sem formulários, login, banco de dados ou coleta intencional de dados dos visitantes.

## 🛠️ Tecnologias

- HTML5
- CSS3
- JavaScript (Vanilla)
- SVG
- Node.js para verificações locais e automação de qualidade
- GitHub Actions para integração contínua
- Vercel para hospedagem

Não há dependências npm necessárias para executar ou validar o site.

## 📁 Estrutura do projeto

```text
Volta-Cola/
├── .github/
│   └── workflows/
│       └── quality.yml       # Verificações automáticas no GitHub Actions
├── scripts/
│   └── check-site.mjs        # Validações estáticas do site
├── favicon.svg               # Ícone vetorial
├── index.html                # Estrutura, conteúdo e metadados
├── robots.txt                # Orientações para rastreadores
├── script.js                 # Interações e animações
├── styles.css                # Estilos e responsividade
├── vercel.json               # Cabeçalhos HTTP e políticas de segurança
└── README.md
```

## 🚀 Executar localmente

### Pré-requisitos

- Python 3 (para o servidor local) ou outro servidor HTTP estático.
- Node.js 20 ou superior (somente para executar as verificações).

### Iniciar

Clone o repositório e entre na pasta:

```bash
git clone https://github.com/programadorcosta87-eng/Volta-Cola.git
cd Volta-Cola
```

Inicie um servidor HTTP simples:

```bash
python3 -m http.server 8080
```

Abra [http://localhost:8080](http://localhost:8080) no navegador.

> Também é possível abrir o arquivo `index.html` diretamente, mas o uso de um servidor HTTP local representa melhor o ambiente de hospedagem.

## ✅ Verificações e qualidade

O projeto inclui verificações automatizadas, sem instalação de pacotes adicionais:

```bash
# Verificar a sintaxe do JavaScript
node --check script.js

# Validar estrutura, referências, acessibilidade básica,
# metadados, recursos locais e políticas de segurança
node scripts/check-site.mjs

# Verificar espaços em branco e erros no diff
git diff --check
```

O workflow em `.github/workflows/quality.yml` executa as verificações em pushes para as branches configuradas e em pull requests direcionados à `main`. O job utiliza permissões mínimas, limite de execução e versões de Actions fixadas por SHA.

## 🌐 Publicação

O projeto está hospedado na Vercel:

**[https://volta-cola.vercel.app/](https://volta-cola.vercel.app/)**

Para publicar uma cópia:

1. Importe o repositório na Vercel.
2. Selecione **Other** como framework, caso a detecção automática não seja adequada.
3. Mantenha a raiz do repositório como diretório do projeto.
4. Não é necessário comando de build nem diretório de saída específico.
5. Faça o deploy e valide a versão publicada em dispositivos móveis e desktop.

O projeto não exige variáveis de ambiente. O arquivo `vercel.json` configura cabeçalhos HTTP de segurança. O domínio canônico e os metadados de compartilhamento estão definidos para a demonstração publicada; ajuste-os caso publique em outro domínio.

## 🔐 Segurança e privacidade

- Política de Segurança de Conteúdo (CSP) restritiva, com scripts locais e sem JavaScript inline.
- Cabeçalhos HTTP para proteção contra MIME sniffing, clickjacking e exposição desnecessária de informações de referência.
- Políticas de permissões que mantêm câmera, microfone e geolocalização desativados.
- Sem `eval()`, `innerHTML`, cookies, armazenamento local, formulários ou chamadas externas no código atual.
- Nenhuma credencial ou variável de ambiente é necessária.

**Importante:** não adicione tokens, senhas, credenciais, arquivos `.env`, dados pessoais ou URLs privadas ao repositório. Considere o histórico Git público e permanente; se uma credencial for publicada por engano, revogue-a e gere outra.

## 🎨 Personalização

- **Cores e aparência:** variáveis e regras em `styles.css`.
- **Conteúdo e seções:** `index.html`.
- **Interações:** `script.js`.
- **Ilustrações das latas:** símbolos SVG no início de `index.html), com variações de estilo controladas por classes como `.can-original`, `.can-noir`, `.can-zero` e `.can-cherry`.

## 📌 Estado do projeto

Projeto demonstrativo estático. Os links de redes sociais, contato, termos e política de privacidade não são destinos funcionais e permanecem identificados como não configurados. Não interprete os textos, números ou atributos dos sabores como informações de um produto real.

---

Desenvolvido de forma independente para fins de estudo, experimentação visual e portfólio.

---

## 👨‍💻 Desenvolvido por

[Adilson Costa](https://github.com/programadorcosta87-eng)
