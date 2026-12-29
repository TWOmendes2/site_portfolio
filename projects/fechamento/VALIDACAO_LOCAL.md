# Validação do protótipo local

**Versão:** 0.1  
**Data:** 26/12/2026

## Resultado automatizado

Ambiente de execução disponível: Node.js 24.18.0 e npm 11.17.0. O projeto exige Node.js 20 ou superior e não instala pacotes.

Comando executado:

```powershell
npm test
```

Resultado da versão redesenhada: **25 testes aprovados, 0 falhas**.

Também foram verificados com `node --check` os módulos `app.js`, `views.js`, `application.js`, `store.js`, `domain.js`, `server.mjs` e `direcao-visual.js`.

## O que os testes cobrem

- liberação de aulas pela ordem de pré-requisitos;
- criação e validação de questões;
- tentativa com cópia imutável das questões usadas;
- gravação, navegação, envio e cálculo de resultado;
- recuperação de dados locais malformados;
- renderização das páginas de aluno e professor;
- escape de texto inserido pelo usuário;
- servidor em loopback, cabeçalhos de segurança e recursos locais;
- os quatro códigos de cor aprovados e a aplicação deles à interface principal;
- reutilização da instância do Fechamento já aberta e escolha de outra porta quando 4173 pertence a outro serviço;
- ausência de URLs externas nos recursos de execução.

## Alcance e limite

Os testes verificam as regras de cada fluxo e a estrutura renderizada das páginas. A inspeção visual no navegador foi interrompida antes de concluir o roteiro; por isso, esta entrega **não afirma que houve um teste manual de clique nem uma medição de velocidade visual**. A lista abaixo permite repetir essa conferência depois de extrair o ZIP.

## Roteiro de conferência manual

1. No PowerShell, inicie com `npm start` ou `.\start-local.bat`. Pelo Explorador de Arquivos, dê dois cliques em `start-local.bat`. Abra o endereço que aparecer no terminal. Se informar que o Fechamento já está aberto, use o endereço mostrado.
2. Abra `/direcao-visual.html` para conferir os quatro códigos HEX e acione **Abrir protótipo redesenhado**. Na página inicial, confira o painel de próxima etapa, o mapa da trilha e os estados concluído, disponível e bloqueado.
3. Em **Trilhas**, abra Fundamentos de programação, conclua Lógica e algoritmos e confirme que Vetores e listas foi liberada.
4. Em **Avaliações**, abra o diagnóstico, responda, navegue entre questões, revise e envie; confirme o resultado em **Minha evolução**.
5. Troque para **Professor**, crie uma questão, publique-a, monte uma avaliação e crie/remova uma turma de demonstração.
6. Atualize o navegador e confirme que progresso e cadastros de demonstração continuam salvos.
7. Reduza a largura da janela e percorra os controles com Tab, Shift+Tab, Enter, Espaço e Esc.

Não use dados pessoais ou de alunos reais: a persistência fica no `localStorage` do navegador e a troca de papel serve apenas para demonstração.
