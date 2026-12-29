# 02 — Requisitos

Prioridades: **P0** indispensável ao protótipo; **P1** evolução próxima; **P2** posterior.

## Requisitos funcionais

| ID | Prioridade | Requisito | Critério de aceite |
|---|---|---|---|
| RF-01 | P0 | Autenticar usuários e carregar o contexto da organização ativa | Uma sessão válida identifica usuário, organização e membership; sessão inválida não acessa dados privados |
| RF-02 | P0 | Autorizar ações por papel e escopo | Aluno, professor, coordenação e admin recebem apenas ações e dados autorizados |
| RF-03 | P0 | Criar trilhas versionadas com tópicos e pré-requisitos | Uma trilha publicada tem tópicos ordenados; publicação falha se existir ciclo no grafo |
| RF-04 | P0 | Exibir trilhas disponíveis e aulas de cada tópico | Aluno vê somente conteúdo publicado e acessível à sua organização |
| RF-05 | P0 | Registrar progresso por aluno e tópico | Progresso é persistente, pertence ao membership e pode ser retomado em outra sessão |
| RF-06 | P0 | Criar e revisar questões | Questões têm enunciado, opções, resposta correta, explicação, tópico, dificuldade e estado editorial |
| RF-07 | P0 | Montar e publicar uma avaliação com questões | Avaliação guarda configuração, janela de disponibilidade, tentativas permitidas e snapshot ordenado de questões |
| RF-08 | P0 | Responder, salvar e enviar uma tentativa | Respostas são persistidas; envio é idempotente; uma tentativa submetida não pode ser alterada |
| RF-09 | P0 | Corrigir e apresentar resultado | Pontuação é calculada no servidor e as explicações respeitam a configuração da avaliação |
| RF-10 | P0 | Mostrar progresso e próxima etapa | A recomendação respeita pré-requisitos e estado publicado; motivo da recomendação é exibido |
| RF-11 | P1 | Gerar rascunhos de questões por IA | O job registra status, modelo, prompt version, métricas e erro; conteúdo aguarda revisão humana |
| RF-12 | P1 | Gerar relatórios por organização, turma, matéria e tópico | Usuário vê apenas os escopos permitidos e pode filtrar período |
| RF-13 | P1 | Registrar auditoria de mudanças sensíveis | Publicação, alteração de papel, exportação e decisão de aprovação registram autor, ação, entidade e horário |
| RF-14 | P1 | Importar conteúdo ou alunos de forma validada | Erros por linha são reportados; reprocessamento não duplica registros |
| RF-15 | P2 | Oferecer desafios de programação executáveis | Execução ocorre em ambiente isolado, com limites de tempo, memória, rede e filesystem; fora do protótipo inicial |

## Requisitos não funcionais

| ID | Prioridade | Requisito |
|---|---|---|
| RNF-SEC-01 | P0 | Aplicar autorização no backend e RLS no banco; a interface nunca é a única barreira |
| RNF-SEC-02 | P0 | Respostas corretas, chaves e credenciais privilegiadas não são entregues ao navegador antes da hora autorizada |
| RNF-SEC-03 | P0 | Validar em runtime todas as entradas externas e aplicar limites de tamanho, frequência e tentativas |
| RNF-DAT-01 | P0 | Toda linha multi-tenant contém organização ou chega por relação cuja organização é verificada |
| RNF-DAT-02 | P0 | Migrações são versionadas, revisáveis e reversíveis ou acompanhadas de plano de recuperação |
| RNF-REL-01 | P0 | Envio de avaliação é transacional e idempotente; falha de rede não cria segunda submissão |
| RNF-UX-01 | P0 | Estados de carregamento, vazio, sucesso e erro são claros; fluxo principal funciona em telas pequenas |
| RNF-ACC-01 | P0 | Controles têm rótulo acessível, foco visível, operação por teclado e contraste verificável |
| RNF-PERF-01 | P1 | Meta provisória: leituras comuns com p95 abaixo de 600 ms em dados de teste representativos, excluindo chamadas de IA |
| RNF-OBS-01 | P1 | Logs estruturados com request ID, latência e erro; nunca registrar token, senha, resposta correta ou PII desnecessária |
| RNF-OPS-01 | P1 | Backups, restauração, alertas e rotação de segredos têm procedimento documentado antes de produção |
| RNF-MAINT-01 | P0 | Módulos de domínio têm interface pequena, invariantes explícitas e testes através de seams estáveis |

As metas de desempenho são provisórias. Validá-las com tráfego e dispositivos representativos antes de tratá-las como compromisso de produção.

## Regras de negócio iniciais

- O progresso pertence a um usuário dentro de uma organização.
- Conteúdo em rascunho não aparece para aluno.
- Um nó só pode ser concluído quando seus pré-requisitos estiverem satisfeitos, salvo exceção pedagógica configurada.
- Questões aprovadas podem ser reutilizadas; questões rejeitadas não entram em avaliações publicadas.
- O resultado de uma tentativa usa o snapshot de questões da publicação daquela avaliação.
- A chave de resposta não é enviada antes da submissão ou do momento configurado.
- Uma questão gerada por IA não fica aprovada automaticamente.

