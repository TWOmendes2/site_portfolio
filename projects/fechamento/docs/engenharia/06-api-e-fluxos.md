# 06 - Contratos de aplicação e fluxos

Rotas abaixo são lógicas, não uma decisão final de URL. Cada entrada externa terá schema de runtime, autenticação, autorização de ator/escopo e resposta tipada. As ações que alteram estado passam pelo servidor.

## Contratos lógicos P0

| Ação | Entrada essencial | Resultado seguro |
|---|---|---|
| `GET /api/roadmaps` | organização ativa, filtros paginados | resumo de trilhas publicadas e progresso do ator |
| `GET /api/roadmaps/:id/topics` | identificador e escopo | tópicos, dependências, estado liberado e versão pública |
| `GET /api/topics/:id/lessons` | tópico/version | conteúdo publicado e progresso; sem dados editoriais privados |
| `PUT /api/progress/:topicVersionId` | estado pretendido e versão do cliente | estado atualizado ou conflito/version mismatch |
| `POST /api/assessments/:versionId/attempts` | identificador de versão | tentativa criada ou tentativa elegível existente, sem gabarito |
| `PUT /api/attempts/:id/answers/:itemId` | alternativa, revisão do cliente | resposta salva se tentativa está aberta e item pertence ao snapshot |
| `POST /api/attempts/:id/submit` | idempotency key | tentativa final e feedback permitido |
| `POST /api/questions` | enunciado, opções, chave, explicação, tópicos | rascunho criado no escopo, com versão inicial |
| `POST /api/assessments` | configuração e itens publicados | rascunho validado, sem expor gabarito a alunos |

## Contrato de erros

Erros usam código estável e mensagem acionável sem expor detalhes internos. Exemplos: `UNAUTHENTICATED`, `FORBIDDEN_SCOPE`, `NOT_FOUND`, `VALIDATION_FAILED`, `CONFLICT_VERSION`, `ASSESSMENT_CLOSED`, `ATTEMPT_ALREADY_FINAL`, `RATE_LIMITED`, `DEPENDENCY_UNAVAILABLE`.

Resposta de validação pode indicar campos e regras, nunca ecoar segredo ou texto privado. Não revelar se um recurso de outro tenant existe; responder como ausente ou negado segundo política consistente.

## Idempotência e concorrência

- `submit` requer chave opaca por tentativa e usuário. Persistir unicidade; repetir a mesma chave responde com o mesmo resultado.
- Salvar resposta usa chave natural `(attempt_id, assessment_item_id)` e atualização condicionada ao estado `in_progress`.
- Jobs de IA usam idempotency key da solicitação + estado persistido para não duplicar resultados em retentativa.
- Publicação compara versão esperada (`If-Match` ou token equivalente); conflito orienta recarregar ou reconciliar.
- Relógio é dependência injetada nas regras para validar janelas e testar prazos sem depender do relógio global.

## Fluxo de recomendação inicial

1. Carregar a versão publicada do DAG e o progresso que pertence ao ator.
2. Encontrar tópicos com todos os pré-requisitos satisfeitos e não concluídos.
3. Ordenar por prioridade editorial, posição e sinais de avaliação disponíveis.
4. Selecionar o primeiro e informar o motivo (`pré-requisitos concluídos`, `tópico pendente`, ou `revisão sugerida`).
5. Se não houver candidato, exibir estado de trilha concluída ou sem conteúdo elegível.

Complexidade da validação/topological sort é `O(V + E)`. Evitar pontuação opaca no MVP. Se houver sinal de desempenho, definir a regra com professores e registrar explicação junto do resultado.

## Conteúdo gerado por IA

`POST /api/ai/question-drafts` cria job e retorna `jobId`; `GET /api/ai/jobs/:id` informa `queued`, `running`, `succeeded`, `failed` ou `cancelled`. O payload recebido do provedor valida-se com schema, sanitiza-se para persistência e vincula-se ao prompt/model version. Saída inválida ou indisponibilidade fica visível ao professor e não publica nada. Retenção de prompt e dados enviados ao provedor exige política de privacidade antes de habilitar com usuários reais.

## Paginação e limites

Listas têm ordenação estável, cursor/limite máximo e filtros autorizados no servidor. Definir limites com o esquema e o protótipo: tamanho de enunciado, quantidade de opções, itens por avaliação, tentativas, uploads e frequência. Respostas de API não retornam coleções ilimitadas.
