# 07 - Plano de protótipo e validação

## Princípio de entrega

Entrega vertical e revisável: cada incremento conecta interface, regra, persistência e critério de aceite. Começar com dados sintéticos e uma organização de demonstração. Cada PR referencia requisitos e casos de uso. Não tratar deploy como parte do protótipo sem definir ambiente, domínio, custo e dados.

## Etapas propostas

| Etapa | Escopo | Saída revisável | Pronto quando |
|---|---|---|---|
| 0. Descoberta | Validar público, matéria, papéis, jornada, questão e regra de conclusão | Decisões respondidas e conteúdo original mínimo | Professor e aluno confirmam fluxo e vocabulário |
| 1. Fundação | Projeto, lint/types, migrations, sessão, membership, organização, RLS | Login e isolamento com dados sintéticos | Testes de autorização mostram isolamento entre duas organizações |
| 2. Jornada de trilha | Roadmap, versão, DAG, tópico, aula, progresso | Aluno percorre uma trilha curta | Ciclo bloqueado; progresso retoma e recomendação explica por quê |
| 3. Banco editorial | Questão, versão, autor, revisão, publicação | Professor cria e publica questões | Gabarito não vaza; mudanças mantêm versão referenciada |
| 4. Avaliação | Publicação, snapshot, tentativa, resposta, correção | Fluxo ponta a ponta do aluno | Envio idempotente, tentativa final imutável, cálculo no servidor |
| 5. Insights e UX | Resumo de turma, estados de interface e acessibilidade | Protótipo navegável validado com pessoas | Tarefas principais concluídas em desktop e celular, achados registrados |
| 6. IA e operação | Job de rascunho, auditoria, observabilidade e recuperação | IA opcional para professor e runbook | Revisão humana obrigatória; erro e retentativa tratados |

## Verificação planejada

Ainda não executada. A execução começa quando houver implementação.

- **Unidade:** invariantes de DAG, elegibilidade, transições de tentativa, scoring e sanitização.
- **Integração:** repositórios com PostgreSQL de teste; transaction boundaries; policies RLS com pelo menos dois tenants.
- **Contrato:** schemas de entrada/saída e adapters de IA/e-mail por mocks de fronteira.
- **E2E:** UC-01 a UC-05 com aluno e professor; verificar estados visuais de sucesso/erro/vazio.
- **Segurança:** matriz de autorização por papel e tenant; acesso direto a IDs de outro tenant; IDOR; gabarito; sessão; rate limit; logs sem dados proibidos.
- **Acessibilidade:** teclado, foco, nomes acessíveis, contraste, reflow, leitor de tela nos fluxos críticos.
- **Dados:** migrations em banco vazio e upgrade; rollback/recuperação; constraints; exclusão/arquivamento.
- **Desempenho:** massa representativa para trilhas, relatórios e avaliações; validar meta p95 provisória antes de prometer.

O pipeline deve rodar verificações rápidas por mudança e E2E nos caminhos críticos. Seeds são repetíveis e não contêm dados reais. Falha de teste bloqueia merge se a equipe adotar CI como regra do repositório.

## Critérios de aceite do primeiro protótipo

1. Aluno entra em uma organização de demonstração, abre trilha, conclui aula e retoma progresso após sair.
2. O sistema rejeita ciclo de pré-requisitos e explica tópicos bloqueados.
3. Professor cria/revisa/publica questão e avaliação; aluno realiza avaliação e vê feedback permitido.
4. Um envio repetido não cria uma segunda correção; tentativas encerradas não são editáveis.
5. Usuário de uma organização não consegue ler ou alterar dados de outra por UI, API ou consulta direta permitida ao papel.
6. Resposta correta não aparece em tráfego antes da liberação definida.
7. Fluxos principais funcionam por teclado e em viewport estreito; erros orientam uma ação.
8. Materiais, textos, marca e interface são originais; dados de demonstração são sintéticos.

## Riscos e mitigação

| Risco | Consequência | Mitigação inicial |
|---|---|---|
| Escopo amplo demais | Protótipo demora e valida pouco | Fechar trilha curta + questão objetiva + avaliação antes de IA e relatórios |
| Regras de tenant inconsistentes | Exposição de dados educacionais | Contexto/escopo central, constraints compostas, RLS e testes cruzados |
| Questão sem qualidade pedagógica | Feedback e recomendação ruins | Checklist editorial, metadados e revisão humana |
| Alteração de questão muda histórico | Resultados deixam de ser reproduzíveis | Versionamento e snapshot por publicação |
| Serviço de IA indisponível/caro | Interrompe autoria e aumenta custo | Adapter, quota, job assíncrono, fallback manual, budget e métricas |
| Recomendação opaca | Aluno/professor não confiam | Regra simples, determinística e com motivo exibido |
| Execução de código em sandbox insuficiente | Comprometimento do sistema | Manter fora do MVP; avaliar isolamento e threat model à parte |
| Mudança do estado das referências | Especificação baseada em snapshot antigo | Revalidar branches e versões antes de escolher código ou dependências |

## Plano de migração do projeto próprio

O Nexo Avalia é fonte de conhecimento e candidato a reaproveitamento seletivo, não base automática do produto novo. Antes de copiar ou mover código: abrir clone atualizado; mapear módulos, licença/dependências, migrações e dados; escolher funções de domínio úteis; revisar boundaries; preservar autoria e histórico; registrar origem; rodar checks próprios. Não portar layout. Não migrar dados reais neste protótipo.
