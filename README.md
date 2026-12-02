# 🐅 Mundo dos Tigres

## 📖 Sobre o projeto

O Mundo dos Tigres é uma plataforma web educativa e interativa, desenvolvida com o objetivo de apresentar informações, características e curiosidades sobre os tigres, além de conscientizar os usuários sobre a importância da preservação da vida selvagem.

O projeto foi desenvolvido aplicando conceitos de Interface Humano-Computador (IHC), UI/UX, Heurísticas de Nielsen e diretrizes de acessibilidade WCAG, proporcionando uma experiência intuitiva, responsiva e acessível.

## 🚀 Funcionalidades

- Interface interativa e responsiva.
- Informações e curiosidades sobre os tigres.
- Galeria de imagens.
- Modo de alto contraste.
- Ajuste do tamanho dos textos de 75% a 200%.
- Armazenamento das preferências de acessibilidade.
- Quiz educativo com dificuldade adaptativa.
- Banco de 15 perguntas.
- Sistema de pontuação e barra de progresso.
- Assistente inteligente TigrIA.
- Página de login e cadastro demonstrativo.
- Armazenamento da melhor pontuação.
- Integração opcional com inteligência artificial generativa.

## 🤖 TigrIA — Inteligência Artificial

A TigrIA é um assistente virtual desenvolvido para auxiliar os usuários durante o quiz, oferecendo dicas, explicações, curiosidades e análises de desempenho.

O assistente utiliza técnicas de Processamento de Linguagem Natural (PLN), TF-IDF e similaridade de cosseno para identificar o assunto das perguntas e recuperar informações de uma base de conhecimento.

### Principais características

- Interpretação de perguntas textuais.
- Busca inteligente na base de conhecimento.
- Dicas relacionadas às perguntas do quiz.
- Explicação das respostas.
- Análise do desempenho do usuário.
- Funcionamento local sem dependência de APIs externas.
- Integração opcional com IA generativa por meio do Ollama e do modelo Gemma.

O assistente padrão utiliza recuperação de informações, enquanto o modo generativo opcional utiliza um modelo de linguagem para elaborar respostas.

## 🎮 Quiz adaptativo

O quiz possui três níveis de dificuldade:

- Inicial.
- Intermediário.
- Avançado.

A dificuldade é ajustada automaticamente de acordo com os acertos e erros do usuário, proporcionando uma experiência de aprendizado personalizada.

Cada rodada apresenta cinco perguntas, acompanhadas de feedback, pontuação e sugestões de revisão.

## ♿ Acessibilidade

O projeto aplica boas práticas de acessibilidade baseadas nas diretrizes WCAG.

Entre os recursos implementados estão:

- Alto contraste.
- Aumento e diminuição do tamanho dos textos.
- Navegação pelo teclado.
- HTML semântico.
- Atributos ARIA.
- Textos alternativos nas imagens.
- Indicadores visuais de foco.
- Salvamento das preferências do usuário.
- Adaptação para diferentes tamanhos de tela.

## 🔐 Login e cadastro

O sistema possui uma página de login e cadastro demonstrativo, permitindo que os usuários criem perfis e acompanhem sua melhor pontuação no quiz.

Foram utilizadas as seguintes tecnologias:

- LocalStorage para armazenamento dos perfis.
- SessionStorage para gerenciamento da sessão.
- PBKDF2 e SHA-256 para derivação criptográfica das senhas.
- Salt aleatório.
- Validação de formulários.

O sistema de autenticação possui finalidade acadêmica e não deve ser utilizado como solução de autenticação em produção.

## 💻 Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- Node.js
- Ollama
- Gemma
- LocalStorage
- SessionStorage
- Web Crypto API
- Visual Studio Code
- Git e GitHub

## 📂 Estrutura do projeto

```text
site_tigres/
│
├── index.html
├── login.html
├── style.css
├── script.js
├── quiz.js
├── knowledge.js
├── account.js
├── server.js
├── README.md
│
└── imagens/
    ├── floresta.jpg
    ├── retrato.jpg
    └── rio.jpg
```

## 📌 Organização dos arquivos

| Arquivo | Responsabilidade |
|---|---|
| index.html | Estrutura da página principal |
| login.html | Página de login e cadastro |
| style.css | Estilização, responsividade e acessibilidade |
| script.js | Navegação e controles de acessibilidade |
| quiz.js | Lógica do quiz e funcionamento da TigrIA |
| knowledge.js | Base de conhecimento do assistente inteligente |
| account.js | Cadastro, login e gerenciamento de perfil |
| server.js | Integração opcional com IA generativa |
| README.md | Documentação do projeto |

## 🎨 UI e UX

O desenvolvimento da interface foi baseado em princípios de experiência do usuário, buscando garantir:

- Facilidade de navegação.
- Consistência visual.
- Hierarquia das informações.
- Feedback das interações.
- Prevenção de erros.
- Personalização da experiência.
- Identidade visual inspirada na natureza e nos tigres.

Também foram aplicadas boas práticas relacionadas às dez Heurísticas de Nielsen.

## ▶️ Como executar o projeto

1. Baixe ou clone este repositório.
2. Abra a pasta do projeto no Visual Studio Code.
3. Instale a extensão Live Server.
4. Clique com o botão direito no arquivo `index.html`.
5. Selecione **Open with Live Server**.

O site, o quiz, o login demonstrativo e o assistente inteligente local não necessitam de uma API externa.

## 🧠 Como executar a IA generativa (opcional)

Para utilizar o modo generativo da TigrIA, é necessário instalar o Node.js 20 ou superior e o Ollama.

Baixe o modelo de linguagem:

```bash
ollama pull gemma3:1b
```

Com o Ollama em execução, inicie o servidor pelo terminal do VS Code:

```bash
node server.js
```

Acesse:

http://localhost:8080

Na área do quiz, selecione a opção de ativar a IA generativa.

Caso a integração esteja indisponível, o sistema retorna automaticamente ao assistente local.

## ⚠️ Observações

- O projeto possui finalidade acadêmica e educativa.
- O login é demonstrativo. Utilize informações fictícias.
- O GitHub Pages suporta o funcionamento do assistente local, mas não executa o servidor Node.js.
- A IA generativa necessita de configuração adicional.
- Respostas geradas por modelos de linguagem podem apresentar imprecisões.
- O projeto aplica boas práticas de acessibilidade, sem certificação formal de conformidade com as WCAG.

## 🔮 Melhorias futuras

- Implementação de um banco de dados.
- Autenticação por meio de um backend seguro.
- Ampliação da base de conhecimento da TigrIA.
- Novas perguntas e desafios educativos.
- Histórico completo de desempenho.
- Disponibilização da IA generativa em um servidor próprio.

## 🎓 Finalidade acadêmica

Projeto desenvolvido no curso de Ciência da Computação, com foco na aplicação prática de conceitos de desenvolvimento web, acessibilidade, inteligência artificial, lógica de programação e Interface Humano-Computador.

---

🐅 **Mundo dos Tigres — Tecnologia, educação e preservação.**
