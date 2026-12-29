# 12 - Pré-requisitos para iniciar a implementação

Este gate converte as orientações do acervo em evidências que devem existir antes de escrever o protótipo. Livros ajudam a raciocinar; o projeto valida bibliotecas, requisitos e controles em fontes atuais quando iniciar.

## Gate A — problema e escopo

- [ ] Escolher o público e o primeiro contexto real de aprendizagem.
- [ ] Escolher uma matéria, objetivo pedagógico e trilha curta de demonstração.
- [ ] Definir aluno, professor, coordenação e administrador; registrar permissões e exceções.
- [ ] Definir formatos de questão, pontuação, duração, tentativas, janela e momento de feedback.
- [ ] Definir o que significa tópico liberado, iniciado, concluído e retomado.
- [ ] Registrar o que fica fora do MVP (IA, importação, relatórios extensos, execução de código, assinatura etc.).
- [ ] Definir critérios de sucesso observáveis para aluno e professor.

**Base:** Gilbert (valor e fronteiras), Reis/Housley (necessidade e ciclo de dados), Hoque (escopo full-stack incremental), Deacon (tarefas e contexto de usuário).

## Gate B — arquitetura e dependências

- [ ] Confirmar se Next.js/TypeScript e PostgreSQL/Supabase continuam adequados ao público, equipe, custo e ambiente.
- [ ] Registrar ADRs de stack, autenticação, isolamento multi-tenant, versionamento e IA.
- [ ] Fazer diagrama de módulos e definir quem é dono de cada regra e tabela.
- [ ] Descrever contratos dos casos de uso e adapters sem importar SDK de fornecedor para o domínio.
- [ ] Revalidar versões de runtime, framework, banco e bibliotecas em documentação oficial.
- [ ] Checar licenças e dependências antes de reaproveitar código do projeto próprio.
- [ ] Manter caminho de mudança reversível e justificar qualquer serviço, fila ou padrão distribuído adicional.

**Base:** Gilbert (fronteiras, entrega incremental e custo operacional), Jansen (interfaces, composição e testes), Hoque (separação de camadas, atualizando ferramentas dos exemplos à realidade atual).

## Gate C — dados, privacidade e segurança

- [ ] Modelar `organization_id`, membership, papel e escopo de turma/matéria com constraints.
- [ ] Escrever políticas RLS junto de operações de servidor e matriz de autorização.
- [ ] Definir DTOs de aluno sem chave correta e testar exposição em rotas, logs e exportações.
- [ ] Definir versionamento de trilha, questão e avaliação; explicitar o snapshot da tentativa.
- [ ] Escolher dados sintéticos para seed e proibir importação de PII real ao protótipo.
- [ ] Definir finalidade, minimização, retenção, exclusão, exportação e uso de fornecedor de IA antes de usuários reais.
- [ ] Fazer threat model de sessão, IDOR, privilégio, abuso de recursos, upload, IA, segredos e logs.
- [ ] Documentar backup e recuperação, gestão de segredos, rate limits e responsável por incidente.

**Base:** Reis/Housley (contrato, qualidade, linhagem e governança), McDonald (segurança web), Santos/Greene (programa, controle de acesso e incidente), Sathnur (risco, privacidade e ciclo de desenvolvimento).

## Gate D — experiência e conteúdo

- [ ] Criar mapa de jornada aluno/professor com estados e erros.
- [ ] Escrever conteúdo original mínimo, critérios de conclusão e uma avaliação representativa.
- [ ] Fazer wireframes de telas P0 sem copiar interface ou ativos dos repositórios de referência.
- [ ] Criar convenções de conteúdo e estados: rascunho, revisão, publicado, arquivado.
- [ ] Definir navegação por teclado, foco, rótulos, contraste, reflow e leitor de tela para os fluxos críticos.
- [ ] Rodar uma sessão de validação de tarefas com pessoa representativa e registrar problemas.
- [ ] Se houver copy de onboarding/oferta, comprovar alegações e evitar prova social ou escassez inventada.

**Base:** Deacon (pesquisa, wireframe e validação), Hoque (progressão de experiência full-stack), Berman/Gunelius e Cialdini (mensagem clara e comunicação ética; não são referência de regra técnica).

## Gate E — qualidade e manutenção

- [ ] Criar migrations com constraints, índices por consultas conhecidas e plano de recuperação.
- [ ] Definir schemas de runtime para toda entrada externa e códigos de erro estáveis.
- [ ] Definir testes unitários das regras puras, integrações de banco/RLS e E2E dos UCs P0.
- [ ] Definir seed repetível, ambiente local e workflow de CI, sem credenciais reais.
- [ ] Criar logs estruturados com correlation ID e lista do que não pode ser registrado.
- [ ] Definir critérios de performance com carga representativa; manter metas como hipóteses até medir.
- [ ] Garantir operação idempotente em envio de avaliação e tarefas que possam ser repetidas.
- [ ] Adicionar revisão de acessibilidade, segurança, conteúdo e licenças ao checklist de merge.

**Base:** Jansen (tipos, testes e complexidade), Ferreira (idempotência e limites em integrações), Reis/Housley (qualidade e observabilidade), Gilbert (testes e entrega incremental).

## Evidências mínimas para abrir o repositório novo

O trabalho pode começar quando Gates A e B estiverem aprovados e os itens críticos dos Gates C e D estiverem especificados. A fundação técnica já deve incluir RLS/isolamento e validação, mesmo que o fluxo de aluno venha logo depois. Gates de operação e produção não precisam ser totalmente implementados para desenhar o protótipo, mas devem entrar no plano antes de dados reais ou lançamento.

### Ordem recomendada

1. Fechar Gate A e escolher a trilha demonstrativa.
2. Atualizar ADRs com decisões de Gate B e preparar diagramas/schema inicial.
3. Definir risco e permissões antes de criar endpoints; criar os testes de isolamento na fundação.
4. Validar wireframes e conteúdo do fluxo aluno/professor.
5. Implementar primeiro tenancy e jornada de trilha; depois autoria e avaliação.
6. Só então adicionar IA, importação e relatórios se o protótipo provar necessidade.

## Critério de reabertura

Voltar a um gate quando o público, a política de dados, o modelo de avaliação, a organização multi-tenant, o fornecedor de IA ou uma dependência importante mudar. Atualizar requisito, arquitetura, risco, diagramas e critérios de teste juntos.
