# 05 - Modelo de domínio

## Conceitos e linguagem ubíqua

| Termo | Significado no produto |
|---|---|
| Organização | Instituição ou espaço de ensino que delimita dados e permissões |
| Membership | Vínculo de uma conta com uma organização, seu estado e papel |
| Trilha | Percurso curricular versionado para uma matéria ou objetivo |
| Tópico | Unidade do grafo curricular com dependências, conteúdo e avaliações associadas |
| Progresso | Estado de aprendizagem de um aluno em uma versão de tópico |
| Questão | Item editorial versionado que pode ser usado em avaliações |
| Avaliação | Publicação de instruções e um conjunto ordenado de versões de questões |
| Tentativa | Execução de uma avaliação por um aluno, com respostas e estado próprio |
| Rascunho de IA | Proposta de conteúdo ainda sem aprovação editorial |

## Entidades e responsabilidade

| Entidade | Chaves e dados relevantes | Regras principais |
|---|---|---|
| `User` | `id`, nome, e-mail normalizado, estado | Identidade global; perfil mínimo; não carrega papel de organização |
| `Organization` | `id`, nome, estado, timezone | Fronteira multi-tenant e de política de dados |
| `Membership` | `id`, `organization_id`, `user_id`, papel, estado | Único vínculo ativo por usuário/organização; papel validado no backend |
| `Classroom` | `id`, `organization_id`, nome, período, estado | Turma sempre pertence à organização |
| `Enrollment` | membership do aluno, turma, estado | A matrícula não pode cruzar organizações |
| `Subject` | `id`, `organization_id`, nome, estado | Agrupa trilhas e escopos de professor |
| `Roadmap` | `id`, organização/dono, título, versão, estado | Publicação imutável por versão; edição cria nova revisão |
| `Topic` | `id`, roadmap version, slug, título, ordem | Os pré-requisitos formam DAG; sem ciclo nem dependência inválida |
| `TopicPrerequisite` | `topic_id`, `prerequisite_topic_id` | Ambos na mesma versão de trilha; relação sem autorreferência |
| `Lesson` | `id`, topic version, título, corpo tipado, ordem, estado | Conteúdo original; publicado com versão/revisão |
| `Progress` | membership, topic version, estado, datas | Estados monotônicos ou transições explícitas; chave única por membership/tópico |
| `Question` | `id`, organização, estado editorial, autor | Agregado de identidade; conteúdo e gabarito moram em versão privada |
| `QuestionVersion` | questão, versão, enunciado, opções, chave, explicação | Imutável após ser referenciada por publicação; gabarito nunca é DTO de aluno antes do momento permitido |
| `Assessment` | `id`, organização, estado | Contêiner com configurações e versões publicadas |
| `AssessmentVersion` | avaliação, número, janela, duração, feedback | Snapshot imutável da publicação e política de tentativas |
| `AssessmentItem` | versão da avaliação, versão da questão, posição, peso | Ordem sem duplicidade não permitida salvo regra explícita |
| `Attempt` | versão publicada, matrícula, estado, início/fim, idempotency key | Estados: `in_progress` → `submitted`/`expired`; submissão final é única |
| `Answer` | tentativa, item, alternativa ou resposta, data | Uma resposta atual por item e tentativa; validar pertencimento e formato |
| `AttemptResult` | tentativa, pontos, percentuais, breakdown | Criado atomicamente ao encerrar; derivado do snapshot privado |
| `AiDraftJob` | ator, escopo, prompt/model version, status, correlation ID | Retentativa idempotente; resultados validados e não publicados |
| `AuditEvent` | organização, ator, ação, recurso, data, request ID | Append-only para ações sensíveis; política de PII e retenção |

## Agregados e limites transacionais

- `RoadmapVersion` é agregado raiz de tópicos, dependências e conteúdo publicado. Validar DAG antes de tornar visível.
- `Question` controla suas versões editoriais. Publicação de versão não altera versões já ligadas a avaliações.
- `AssessmentVersion` é o snapshot que o aluno realiza. Alterar avaliação publicada significa criar outra versão.
- `Attempt` controla respostas e resultado. Enviar tentativa e persistir resultado ocorre em transação única.
- `Organization` delimita `Membership`, turmas, matérias e conteúdo. Integridade referencial e RLS reforçam o mesmo limite.

## Regras de consistência

1. A relação de matrícula, turma, matéria, trilha, questão e avaliação permanece no mesmo `organization_id` quando aplicável.
2. Uma trilha publicada não pode ter ciclo. Ordenação topológica usa tempo `O(V + E)` para `V` tópicos e `E` dependências.
3. Progresso de versão antiga permanece histórico; não marcar automaticamente uma versão nova como concluída.
4. A correção usa as versões de questão do snapshot; atualizações posteriores não mudam resultados existentes.
5. Conclusão de tópico respeita pré-requisitos configurados; exceção pedagógica precisa de ator autorizado e registro.
6. Um aluno só pode iniciar uma tentativa se tiver acesso, dentro da janela e dentro do limite de tentativas.
7. A resposta correta é um dado privado do domínio de avaliação e nunca é incluída em respostas de API por acidente.
8. Exclusões sensíveis consideram retenção, auditoria e integridade histórica; preferir arquivar a apagar quando houver tentativas relacionadas.

## Diagramas de classes

Os diagramas Mermaid editáveis estão em `diagramas/05a-identidade-e-organizacao.mmd`, `05b-curriculo-e-progresso.mmd` e `05c-avaliacao-e-ia.mmd`. São modelos conceituais: nomes e cardinalidades precisam de revisão ao desenhar o schema físico e as políticas RLS.
