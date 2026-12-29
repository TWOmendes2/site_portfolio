# 10 - Segurança e privacidade

Este é um threat model inicial e proporcional ao protótipo, guiado pelos livros de segurança do acervo e sujeito a revisão com stack e público definidos. Os itens são riscos a controlar, não afirmações de que já exista uma vulnerabilidade.

## Ativos e limites de confiança

| Ativo | Impacto de exposição/alteração | Fronteira principal |
|---|---|---|
| Contas, sessões e vínculos | Acesso indevido, sequestro de conta ou privilégio | navegador / servidor de identidade |
| Dados de alunos, progresso e turma | Privacidade e confiança; uso indevido de dados educacionais | usuário / organização / operador |
| Questões, chaves e avaliações | Fraude, perda de integridade e invalidação de resultado | professor / backend / aluno |
| Dados de IA e prompts | Vazamento de contexto, custo, conteúdo ruim | aplicação / fornecedor externo |
| Segredos, tokens e logs | Comprometimento de banco ou serviço | runtime servidor / observabilidade |
| Importação e exportação | Injeção, sobrescrita, exfiltração ou duplicidade | arquivo do usuário / aplicação |

## Ameaças e controles propostos

| Ameaça | Exemplo de abuso | Controles de projeto |
|---|---|---|
| Spoofing | Sessão inválida ou conta assumida | Provedor de identidade, sessão segura, renovação/revogação e proteção contra abuso de login |
| Tampering | Alterar nota, gabarito ou resposta por requisição direta | Regras no backend, validação, constraints, transações, imutabilidade de versão, auditoria |
| Repudiation | Negar publicação ou mudança de papel | Eventos append-only com ator, ação, recurso, instante e correlation ID; acesso a logs limitado |
| Information disclosure | IDOR entre organizações ou gabarito no payload | Escopo resolvido por servidor; RLS; consultas por tenant; DTO público separado de chave privada |
| Denial of service | Respostas/arquivos enormes, tentativas e jobs sem limite | Limites por endpoint e escopo, quota, paginação, timeout e backpressure |
| Elevation of privilege | Aluno chamar função de admin/professor | Negar por padrão; matriz de autorização no backend; permissões testadas por ator e recurso |
| Injeção | Texto usado como SQL, HTML ou instrução a modelo | Queries parametrizadas, codificação contextual, schemas de entrada, isolamento de prompt e saída validada |
| Abuso de provedor | Dados pessoais enviados à IA sem necessidade | Minimização, política de dados, adapter, quota, log de modelo sem conteúdo sensível e possibilidade de desligar |
| Arquivo malicioso | Upload ativa conteúdo ou esgota recursos | Tipos permitidos, tamanho, validação, armazenamento privado e processamento sem executar arquivo |
| Dado incorreto ou desatualizado | Resultado calculado a partir de versão alterada | Snapshot por avaliação; idempotência; linhagem de versões e revisão editorial |

## Matriz inicial de permissões

| Ação | Aluno | Professor | Coordenação | Admin da org. | Operador plataforma |
|---|---:|---:|---:|---:|---:|
| Ver trilha e conteúdo publicado acessível | Sim | Sim | Sim | Conforme escopo | Não por padrão |
| Gerenciar próprio progresso | Próprio | Não | Não | Não | Não |
| Criar/revisar questão | Não | No escopo | Se concedido | Se concedido | Não por padrão |
| Publicar avaliação | Não | No escopo | Se concedido | Se concedido | Não por padrão |
| Ver tentativas/resultados | Próprio | Alunos no escopo | Turmas no escopo | Relatórios da organização | Somente tarefa operacional autorizada |
| Gerenciar membros e papéis | Não | Não | Se concedido | Sim | Não, exceto tarefa auditada |
| Exportar dados | Próprio quando permitido | Escopo permitido | Escopo permitido | Organização | Excepcional e justificado |

O sistema deve calcular a permissão a partir do membership ativo, do recurso e da relação com turma/matéria. O nome do papel no token ou um campo enviado pelo cliente não é autoridade suficiente.

## Privacidade e ciclo de dados

- Coletar somente dados necessários para autenticação, aprendizagem, suporte e operação definida.
- Evitar incluir e-mail, telefone, nomes, resposta correta ou conteúdo privado em logs e métricas.
- Definir finalidade, base apropriada, consentimento quando aplicável, retenção, exportação e exclusão antes de usar alunos reais. Público com menores exige validação especializada antes do lançamento.
- Manter dados de demonstração sintéticos. Não copiar banco ou planilha real para ambiente de protótipo.
- Documentar quais campos vão a provedores externos, prazo de retenção, região e opção de não enviar conteúdo.
- Definir plano de incidente, canal de contato, preservação de evidências e responsável; testar backup e restauração.

## Gate de segurança antes de produção

1. Threat model atualizado e proprietário definido.
2. Matriz de papéis implementada e verificada em API e banco, inclusive com dois tenants.
3. Gabarito, sessão, credenciais e dados pessoais revistos em payloads, logs e exportações.
4. Dependências e migrations revisadas; segredos fora do repositório e do navegador.
5. Rate limit, monitoramento, backup/restauração, retenção e resposta a incidente operacionais.
6. Uso de IA, dados de menores e termos/avisos revisados para público e jurisdição reais.

## Relação com as obras

McDonald orienta controles de aplicação e fronteiras de requisição; Santos e Greene orientam políticas, inventário, acesso, logs e resposta; Sathnur orienta integrar segurança e privacidade ao ciclo e ao risco do negócio. A lista acima é a síntese aplicada ao produto. Padrões e requisitos regulatórios atuais devem ser consultados no momento da implementação.
