# 08 - Matriz de rastreabilidade

A matriz liga motivação e requisito a caso de uso, módulo e evidência planejada. “Planejada” significa que ainda não há código nem execução de teste neste pacote.

| Requisito | Caso(s) | Módulo(s) | Verificação de implementação |
|---|---|---|---|
| RF-01, RF-02 | UC-01 | identity-tenancy | Sessão inválida; matriz de permissões; dois tenants |
| RF-03 | UC-02 | curriculum | Unidade de DAG; ciclo, referência inválida e ordenação |
| RF-04, RF-05 | UC-02 | curriculum, learning | Integração de publicação e progresso; retomada E2E |
| RF-06 | UC-03 | authoring | Validação de schema e workflow de revisão |
| RF-07 | UC-04 | assessment, authoring | Snapshot, publicação, janela e autorização |
| RF-08 | UC-05 | assessment | Integração transacional e repetição idempotente |
| RF-09 | UC-05 | assessment | Cálculo no servidor, imutabilidade e política de feedback |
| RF-10 | UC-02 | curriculum, insights | Casos de elegibilidade, motivo e ausência de próximo tópico |
| RF-11 | UC-07 | ai-authoring, authoring | Contrato do adapter, quota, falha, retentativa e aprovação humana |
| RF-12 | UC-06 | insights, identity-tenancy | Agregação por escopo e exportação autorizada |
| RF-13 | UC-03, UC-06, UC-07 | audit-operations | Eventos de publicação, exportação e aprovação |
| RF-14 | UC-08 | authoring, identity-tenancy | Importação com erros por linha e reprocessamento |
| RF-15 | Fora dos UCs P0 | Módulo de execução futuro | Threat model, isolamento e limites antes de qualquer protótipo |
| RNF-SEC-01…03 | UC-01…07 | todos os módulos de servidor | Matriz de permissão, validação, IDOR, segredo, rate limit |
| RNF-DAT-01…02 | UC-01…07 | identity-tenancy, adapters/db | Constraints cross-tenant, migração limpa e recuperação |
| RNF-REL-01 | UC-05, UC-07 | assessment, ai-authoring | Falha/retry sem duplicação; atomicidade |
| RNF-UX-01, RNF-ACC-01 | UC-02…06 | features, app | E2E em viewport estreito, teclado, foco e estados |
| RNF-PERF-01, RNF-OBS-01 | UC-02, UC-05, UC-06 | insights, observability | Benchmark representativo; inspeção de logs e p95 |
| RNF-OPS-01 | transversal | adapters/db, audit-operations | Restauração de backup, runbook e alertas |
| RNF-MAINT-01 | transversal | módulos e adapters | Verificação estática, testes no seam e revisão de interface |

## Traceabilidade de princípios dos livros

| Princípio aplicado | Decisão/artefato | Evidência futura |
|---|---|---|
| Algoritmos e complexidade explícita (Knuth) | DAG, ordenação e recomendação explicável | Análise de complexidade e casos-limite |
| Módulos e adapters pequenos (Gilbert; Jansen) | Arquitetura modular e contratos de aplicação | Dependências apontam para dentro; unit tests no seam |
| Contrato, qualidade e linhagem (Reis/Housley) | Versionamento, snapshots, audit e jobs rastreáveis | Schema checks, histórico de origem, idempotência |
| Full-stack incremental (Hoque) | Etapas verticais com saída demonstrável | Fluxos funcionais por incremento |
| UX e acessibilidade (Deacon) | Critérios de aceite e estados de interface | Teste com tarefas, teclado e leitor de tela |
| Segurança por projeto (McDonald; Santos/Greene; Sathnur) | RLS, autorização, menor privilégio e threat model | Testes de tenant, revisão de segurança e runbook |
| Confiabilidade de integração (Ferreira) | Quota, retentativa e idempotência para IA e importação | Falhas controladas e sem duplicação |

## Critérios para encerrar uma entrega

- requisito implementado está ligado a um caso de uso e a uma checagem;
- regra de negócio alterada atualiza o modelo, os diagramas e a política de dados;
- migração tem revisão, constraints e plano de recuperação;
- logs e erros não contêm segredo, gabarito prematuro ou PII evitável;
- nenhuma fonte de conteúdo de referência foi incorporada sem autorização/licença compatível.
