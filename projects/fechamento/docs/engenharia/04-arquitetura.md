# 04 - Arquitetura de software

## 1. Estilo proposto

**Monólito modular**, aplicação web Next.js/TypeScript com PostgreSQL gerenciado pelo Supabase como hipótese inicial. Módulos de domínio têm APIs internas estreitas e propriedade explícita dos invariantes. A interface chama casos de uso do servidor; fornecedores e persistência ficam atrás de adapters. Separar um módulo em serviço só quando volume, isolamento operacional ou cadência de entrega justificarem essa fronteira.

Isso preserva uma entrega full-stack simples para o primeiro protótipo e permite evoluir sem acoplar regras pedagógicas a páginas, SQL ou fornecedor de IA. A proposta não fixa versões de dependências: validar versões e compatibilidade no início da implementação.

## 2. Visão de contêineres

```mermaid
flowchart TD
  Browser["Navegador: aluno e equipe"] --> Web["Web Next.js: rotas, componentes, ações"]
  Web --> App["Aplicação: casos de uso e políticas"]
  App --> Domain["Domínio: aprendizagem e avaliação"]
  App --> Adapters["Adapters: banco, auth, IA, e-mail"]
  Adapters --> DB[("PostgreSQL / Supabase")]
  Adapters --> Provider["Provedor de IA / entrega"]
```

## 3. Módulos e interfaces

| Módulo | Responsabilidade e invariantes | Interface conceitual |
|---|---|---|
| `identity-tenancy` | Usuário, organização, membership, papel, escopo e contexto ativo | `resolveActor(session, organizationId)`; `authorize(actor, action, resource)` |
| `curriculum` | Trilha, tópicos, versões, dependências, publicação e validação de DAG | `publishRoadmap(draft)`; `getNextEligibleTopic(actor, pathId)` |
| `learning` | Aula/atividade publicada e progresso pessoal por versão de conteúdo | `recordProgress(actor, topicVersion, action)` |
| `authoring` | Questões e revisão editorial; preserva histórico de versão | `saveDraft(actor, questionInput)`; `review(actor, questionVersion, decision)` |
| `assessment` | Composição publicada, tentativas, respostas, correção e feedback | `startAttempt(actor, assessmentVersion)`; `submitAttempt(actor, attemptId, key)` |
| `insights` | Agregação pedagógica e recomendação explicável | `summarizeProgress(actor, scope, period)`; `recommendNext(actor, pathId)` |
| `ai-authoring` | Job de geração; validação, quota e aprovação humana | `generateQuestionDrafts(actor, request)` |
| `audit-operations` | Eventos de segurança, editorial e operação | `appendAuditEvent(event)` |

Interfaces são contratos internos em TypeScript. Casos de uso recebem dependências (`QuestionRepository`, `Clock`, `AiQuestionGenerator`) e devolvem resultados tipados; não escondem escrita em efeitos implícitos. Cada módulo controla suas regras e expõe consultas necessárias, sem acesso geral às tabelas de outros módulos.

## 4. Estrutura de código sugerida

```text
src/
  app/                         # rotas e composição de UI
  features/                    # telas e componentes por fluxo
  server/
    application/               # casos de uso, comandos, consultas e DTOs
    domain/                    # entidades, políticas e regras puras
    modules/                   # módulos e suas interfaces
    adapters/
      db/                       # repositórios PostgreSQL/Supabase
      auth/                     # sessão e identidade
      ai/                       # provedores desacoplados
      email/                    # notificações
    security/                   # contexto, autorização, rate limit distribuído
    observability/              # logs, correlation IDs e métricas
  shared/                       # primitives realmente compartilhadas
supabase/
  migrations/                   # DDL, RLS, índices e funções
  seed/                         # dados fictícios de demonstração
```

Evitar `server/data/admin.ts` como módulo agregador. Dividir por capacidade e fluxo; componentes de página coordenam e renderizam, sem carregar regras de autorização ou correção. Não criar uma camada genérica antes de haver mais de um caso concreto que compartilhe contrato.

## 5. Dados e isolamento

- Entidades multi-tenant guardam `organization_id` de forma explícita quando útil à integridade e à consulta. Constraints compostas garantem que relações apontem para registros da mesma organização.
- Toda operação de servidor resolve o ator e o escopo. Policies RLS repetem o limite no banco; RLS é defesa adicional, não substitui autorização de caso de uso.
- Segredo `service_role` nunca chega ao bundle/browser. Acesso privilegiado fica em ambiente servidor e precisa de função que receba ator e motivo/escopo autorizado.
- Índices começam pelas consultas conhecidas: organização + turma, usuário + progresso, avaliação + estado/data e tentativa + estudante. Medir antes de otimizar.
- Snapshots versionados protegem resultados históricos quando questões ou trilhas mudarem.
- Dados de demonstração são sintéticos. Não importar dados pessoais do projeto atual sem finalidade, autorização, minimização e plano de retenção.

## 6. Fluxo de avaliação

1. UI solicita início; caso de uso autoriza membership, janela, limite de tentativa e status.
2. Repositório cria tentativa com versão imutável da avaliação e prazo calculado pelo relógio injetado.
3. Respostas passam pelo caso de uso, que valida pertencimento e salva com chave única por tentativa/questão.
4. Envio usa transação e chave de idempotência. A correção lê gabarito somente no servidor e grava resultado junto ao estado final.
5. A API retorna apenas os campos liberados pela política de feedback.

## 7. Segurança e operação

- Autenticação Supabase Auth é uma hipótese a validar; autorização própria diferencia papel, organização, turma e matéria.
- Rate limit em memória do processo não é suficiente em instâncias múltiplas. Usar limite no gateway/serviço compartilhado quando o protótipo tiver tráfego distribuído; não inventar dependência antes disso.
- Validar entrada com schemas runtime; escapar conteúdo exibido; proteger sessão e ações mutáveis; limitar tamanho, tentativas e upload.
- Logs estruturados incluem request/correlation ID, módulo, duração e código de falha. Excluir tokens, gabaritos, prompts sensíveis e dados pessoais desnecessários.
- Antes de produção: backup e restauração testados, rotação de segredos, alertas, resposta a incidente e retenção definidos.

## 8. Decisões de arquitetura (ADRs resumidas)

| ADR | Decisão proposta | Estado |
|---|---|---|
| ADR-01 | Monólito modular com Next.js/TypeScript para o protótipo | Proposta |
| ADR-02 | PostgreSQL/Supabase como persistência e autenticação inicial | Proposta; confirmar custo, políticas e ambiente |
| ADR-03 | Trilha como DAG validado; recomendações determinísticas e explicáveis | Proposta |
| ADR-04 | Questões e avaliações versionadas; tentativa aponta para snapshot | Proposta |
| ADR-05 | IA cria rascunho; pessoa aprova antes de publicação | Proposta |
| ADR-06 | Execução de código arbitrário fora do protótipo | Proposta de segurança e escopo |
| ADR-07 | Conteúdo e identidade visual originais | Diretriz confirmada pelo usuário |

## 9. Princípios de manutenção usados

Módulos profundos resolvem uma tarefa coesa atrás de interface pequena. Adaptadores traduzem contratos externos. O domínio não importa SDK do provedor. Mudança de banco ou IA deve afetar adapters e composição, não regras centrais. Testes focam invariantes por meio dos seams; evitar wrappers sem benefício, interfaces especulativas e distribuição prematura.
