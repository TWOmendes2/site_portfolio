# Fechamento — protótipo local v0.1

Protótipo clicável da plataforma educacional descrita em `docs/engenharia`. Ele reúne uma trilha com pré-requisitos, aulas curtas, avaliação, histórico e ferramentas locais de autoria. O layout, os textos e os exemplos foram escritos para este protótipo.

## Rodar no computador

Requisitos: Node.js 20 ou mais recente.

1. Extraia o ZIP.
2. Abra a pasta `Fechamento_Protótipo_Local_v0.1` no terminal.
3. No PowerShell, execute `npm start` ou `.\start-local.bat`. Pelo Explorador de Arquivos, dê dois cliques em `start-local.bat`.
4. Abra o endereço que o terminal mostrar. O padrão é `http://127.0.0.1:4173`.

Não precisa executar `npm install`: o projeto usa só Node.js e APIs nativas do navegador. O servidor escuta em loopback, serve arquivos locais e aplica uma política que restringe conexões à própria origem. Se 4173 já estiver ocupado por outra aplicação, ele procura a próxima porta local livre; se for outra instância do Fechamento, informa o endereço que já está aberto.

## Fluxos para explorar

### Conferir a paleta aplicada

Com o servidor local ativo, abra `http://127.0.0.1:4173/direcao-visual.html`. A página documenta as quatro cores enviadas e mostra como elas aparecem no sistema. A identidade também está aplicada à navegação, às ações e ao painel inicial do protótipo. Se o servidor informar outra porta, substitua `4173` pelo número mostrado.

### Como aluno

1. Em **Trilhas**, abra “Fundamentos de programação”.
2. Entre em “Lógica e algoritmos” e marque a aula como concluída.
3. Veja “Vetores e listas” ser liberado.
4. Em **Avaliações**, abra o diagnóstico, navegue pelas questões e envie.
5. Confira a correção comentada em **Minha evolução**.

### Como professor

1. Use o seletor de papel no menu e escolha **Professor**.
2. Abra **Questões**, crie uma questão e salve como rascunho.
3. Publique ou rejeite a questão na lista editorial.
4. Abra **Avaliações** e monte uma avaliação com questões publicadas.
5. Em **Turmas**, adicione e remova registros de demonstração.

As respostas, questões, avaliações, progresso e turmas permanecem no `localStorage` deste navegador. **Preferências** permite trocar o papel ou apagar os dados locais. O papel é uma chave de demonstração, não uma proteção de acesso.

## Testes

```powershell
npm test
```

A suíte usa o test runner nativo do Node e cobre regras de pré-requisito, correção, validação de questões, snapshots, persistência, conteúdo das páginas e servidor local. O resultado e os limites da conferência estão em [`VALIDACAO_LOCAL.md`](VALIDACAO_LOCAL.md).

## Estrutura

| Caminho | Responsabilidade |
|---|---|
| `index.html` | Esqueleto semântico e entrada da interface |
| `direcao-visual.html` | Referência da paleta aprovada, com códigos copiáveis e amostra da interface |
| `src/app.js` | Rotas locais, eventos, formulários e composição da tela |
| `src/views.js` | Páginas de aluno e professor, renderizadas com conteúdo escapado |
| `src/application.js` | Fluxos de progresso, tentativa, resposta e envio |
| `src/domain.js` | Regras puras: elegibilidade, correção e validação de questão |
| `src/store.js` | Persistência local e carga segura de estado inicial |
| `src/data.js` | Trilha, questões e turmas fictícias originais |
| `src/styles.css` | Identidade visual, estados responsivos e foco de teclado |
| `src/direcao-visual.css` | Apresentação responsiva da referência de cor |
| `src/direcao-visual.js` | Cópia dos códigos HEX para a área de transferência |
| `server.mjs` | Servidor HTTP local, loopback e cabeçalhos de segurança |
| `docs/engenharia/` | Documentação de engenharia v0.1 preparada na etapa anterior |
| `tests/` | Testes automatizados sem dependências externas |

## O que este protótipo valida

- percurso de aprendizagem com pré-requisitos;
- estados de aula, avaliação, tentativa e resultado;
- autoria, revisão e publicação de questão;
- montagem de avaliação com snapshot das questões;
- uso local responsivo e navegação por teclado.

## Limites

Este pacote é um protótipo de interface e comportamento, não um produto pronto para produção. Não há autenticação real, banco remoto, RLS, multiusuário, IA ou execução de código. Como o gabarito precisa existir no navegador para simular a correção, os dados locais podem ser inspecionados por quem usa o dispositivo. Não coloque dados reais de alunos. O conteúdo inicial é demonstrativo e pode ser substituído depois que a matéria da primeira trilha for escolhida.
