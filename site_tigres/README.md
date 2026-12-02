# Mundo dos Tigres — TigrIA e login

## Modo simples (VS Code / Live Server / GitHub Pages)
1. Extraia o ZIP e abra a pasta `site_tigres` no VS Code.
2. Clique com o botão direito em `index.html` e selecione **Open with Live Server**.
3. O quiz, tutor de busca local, login demonstrativo e acessibilidade funcionam sem API externa. O perfil é opcional. Use um usuário, apelido e senha fictícios. A senha demonstrativa é derivada com PBKDF2 e salt, mas o armazenamento é local e manipulável: não é autenticação de produção. A sessão dura enquanto a aba está aberta; o perfil e melhor pontuação ficam no navegador. A criação de perfil depende de localhost/HTTPS e armazenamento disponível.

## IA generativa opcional (modelo local)
O tutor padrão usa recuperação por TF-IDF e similaridade de cosseno, não é uma IA generativa. O quiz adapta o nível com base nos acertos. Para usar um modelo de linguagem real, instale Node.js 20+ e Ollama (https://ollama.com), mantendo-o em localhost. No terminal, baixe o modelo: `ollama pull gemma3:1b` (requer internet e espaço em disco). Deixe o Ollama em execução. No terminal do VS Code, na pasta `site_tigres`, execute `node server.js`. Abra http://127.0.0.1:8080 e clique em **Ativar IA generativa (opcional)** no quiz. Não use Live Server para esse modo. O servidor só envia ao modelo o tema reconhecido e os fatos educativos predefinidos; não envia os dados do perfil nem a pergunta original. Se o modelo falhar, o tutor volta ao modo local. Respostas generativas podem conter erros; confira com o conteúdo do site. Documentação da API: https://docs.ollama.com/api

No GitHub Pages, apenas o tutor local funciona, pois o GitHub Pages não executa o servidor Node. Para autenticação real em produção, seria necessário backend seguro, banco de dados e HTTPS; este projeto não oferece isso.

## Arquivos
- index.html: conteúdo original e quiz com tutor.
- login.html: página de entrada, criação de perfil e melhor resultado.
- style.css: visual, responsividade, contraste e tamanho do texto.
- script.js: acessibilidade e navegação.
- knowledge.js: base de conhecimento.
- quiz.js: quiz adaptativo com 15 perguntas, 5 por rodada, recuperação local e conexão generativa opcional.
- account.js: perfil demonstrativo e pontuação local.
- server.js: servidor opcional para conexão com modelo local.
