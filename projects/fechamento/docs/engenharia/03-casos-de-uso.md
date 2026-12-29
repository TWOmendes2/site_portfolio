# 03 - Casos de uso

## Atores

| Ator | Responsabilidade |
|---|---|
| Aluno | Consome trilhas, aulas e avaliações; acompanha o próprio progresso |
| Professor | Cria e revisa conteúdo e questões; publica avaliações no seu escopo |
| Coordenação | Organiza turmas e acompanha resultados e dificuldades |
| Administrador da organização | Gerencia membros, papéis e configurações da organização |
| Operador da plataforma | Executa tarefas operacionais globais auditadas |
| Serviço de IA | Produz sugestões de questões sob contrato; não publica conteúdo |

## Casos principais

### UC-01 — Entrar na organização

**Ator:** aluno, professor, coordenação ou administrador. **Pré-condições:** conta autenticada e vínculo ativo com a organização.

1. O usuário seleciona uma organização disponível.
2. O sistema valida membership, estado da conta e permissões no servidor.
3. O sistema abre o contexto de trabalho e apresenta a página inicial compatível com o papel.

**Alternativas:** vínculo suspenso ou inexistente resulta em acesso negado e evento de auditoria; usuário com mais de uma organização precisa escolher uma. **Pós-condição:** as consultas da sessão ficam vinculadas ao escopo escolhido.

### UC-02 — Explorar trilha e estudar tópico

**Ator:** aluno. **Pré-condições:** sessão e matrícula ou acesso válido; trilha publicada.

1. O aluno abre a trilha e vê tópicos, pré-requisitos e estado pessoal.
2. O sistema habilita somente tópicos liberados pela regra de pré-requisitos.
3. O aluno abre um tópico e consome aulas e atividades publicadas.
4. O aluno registra conclusão; o sistema salva progresso ligado ao usuário, organização e versão do conteúdo.
5. O sistema apresenta a próxima etapa elegível e o motivo da sugestão.

**Alternativas:** conteúdo arquivado ou acesso expirado; falha de conexão permite retomar sem duplicar progresso. **Pós-condição:** estado do tópico fica atualizado e auditável.

### UC-03 — Criar e publicar questão

**Ator:** professor. **Pré-condições:** papel e escopo permitem autoria; matéria/tópico existente.

1. O professor preenche enunciado, opções, resposta, explicação, dificuldade e associação curricular.
2. O sistema valida formato, limites e coerência mínima (por exemplo, uma opção correta).
3. A questão é salva como rascunho.
4. O professor revisa a prévia e publica ou devolve para revisão.
5. O sistema registra autor, versão e decisão editorial.

**Alternativas:** se veio de IA, o conteúdo permanece como rascunho até aprovação humana. Uma questão usada por avaliação publicada gera nova versão, sem alterar respostas históricas.

### UC-04 — Montar e publicar avaliação

**Ator:** professor. **Pré-condições:** questões publicadas e autorizadas no escopo.

1. O professor define título, instruções, janela, duração, tentativas e regra de feedback.
2. Seleciona questões e ordena a composição.
3. O sistema valida se todas as questões podem ser usadas e cria um snapshot versionado.
4. O professor publica a avaliação para a turma ou grupo permitido.

**Alternativas:** associação inválida ou janela inconsistente bloqueia publicação com erro acionável. **Pós-condição:** estudantes elegíveis podem iniciar a versão publicada.

### UC-05 — Fazer e enviar avaliação

**Ator:** aluno. **Pré-condições:** avaliação publicada, dentro da janela e aluno elegível.

1. O sistema cria uma tentativa vinculada à versão/snapshot publicado.
2. O aluno responde e salva uma ou mais respostas.
3. Ao enviar, o backend verifica prazo, pertencimento, estado e idempotency key.
4. O backend fecha a tentativa, calcula a pontuação usando a chave privada e persiste o resultado em uma transação.
5. O aluno vê resultado e feedback conforme a política da avaliação.

**Alternativas:** envio repetido retorna o resultado da mesma tentativa; tentativa expirada é encerrada segundo regra explícita; falha transacional não pode deixar uma tentativa parcialmente corrigida. **Pós-condição:** tentativa submetida é imutável.

### UC-06 — Acompanhar turma

**Ator:** professor ou coordenação. **Prioridade:** P1.

1. O ator escolhe turma, matéria, período e tópico.
2. O sistema verifica escopo e agrega apenas dados autorizados.
3. São apresentados conclusão, distribuição de resultados e tópicos com dificuldade.
4. A exportação, se permitida, é registrada na auditoria.

### UC-07 — Gerar rascunho com IA

**Ator:** professor; **serviço secundário:** provedor de IA. **Prioridade:** P1.

1. Professor informa objetivo curricular, nível, formato, quantidade e restrições.
2. O backend valida a solicitação, aplica quota e cria job com correlation ID.
3. Adapter chama o provedor e valida estruturalmente a resposta.
4. O resultado vira rascunho com modelo, versão do prompt, status e erro sanitizado.
5. Professor revisa, edita, aprova ou rejeita cada questão.

**Alternativas:** indisponibilidade, timeout ou resposta fora do schema ficam explícitos; retentativa não duplica rascunhos. A IA nunca publica ou altera a chave de uma questão existente.

### UC-08 — Importar conteúdo ou membros

**Ator:** administrador da organização ou coordenação com permissão de importação. **Prioridade:** P1.

1. O ator envia arquivo em formato explicitamente aceito e confirma o destino (organização, matéria ou turma).
2. O sistema valida extensão, tamanho, schema, campos obrigatórios e autorização antes de processar.
3. O sistema apresenta prévia, contagem e erros por linha sem gravar parcialmente por padrão.
4. O ator confirma; o sistema grava lote com identificador de origem e idempotency key.
5. O sistema apresenta resumo do que entrou, foi ignorado ou precisa de correção.

**Alternativas:** arquivo inválido é rejeitado sem execução de conteúdo; reenvio do mesmo lote retorna o resultado anterior; conflito de registros fica explícito para decisão. **Pós-condição:** importação rastreável e limitada ao tenant.

## Atores x casos

| Ator | UC-01 | UC-02 | UC-03 | UC-04 | UC-05 | UC-06 | UC-07 | UC-08 |
|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| Aluno | ✓ | ✓ |  |  | ✓ |  |  |  |
| Professor | ✓ |  | ✓ | ✓ |  | ✓ | ✓ |  |
| Coordenação | ✓ |  |  | ✓* |  | ✓ |  | ✓* |
| Admin da organização | ✓ |  |  |  |  | ✓ |  | ✓ |
| Operador da plataforma | ✓* |  |  |  |  |  |  |  |

`*` depende de regra de permissão configurada e auditada; não concede acesso automático a conteúdo privado.
