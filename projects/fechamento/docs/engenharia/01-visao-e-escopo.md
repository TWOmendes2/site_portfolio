# 01 — Visão do produto e escopo

## Visão

Construir uma plataforma educacional em que uma pessoa progrida por trilhas de aprendizagem, estude módulos curtos, pratique e demonstre o que aprendeu por avaliações. Professores organizam conteúdo e questões; coordenação acompanha a evolução por turma e matéria.

## Problema

Conteúdos, questões, simulados e resultados frequentemente ficam separados em documentos e ferramentas diferentes. Isso dificulta saber o que estudar, acompanhar a aprendizagem e transformar resultados em uma próxima ação pedagógica.

## Proposta de valor

Uma jornada única liga trilha, tópico, aula/prática, avaliação, feedback, progresso e próximo tópico sugerido.

## Usuários

| Usuário | Necessidade principal |
|---|---|
| Aluno | Entender o que estudar, concluir atividades e acompanhar sua evolução |
| Professor | Organizar conteúdo, revisar questões e avaliar alunos dentro do seu escopo |
| Coordenação | Criar turmas, acompanhar indicadores e identificar tópicos com dificuldade |
| Administrador da organização | Gerenciar membros, permissões, matérias e configurações |
| Operador da plataforma | Monitorar integridade e operação global, com acesso auditado |

## Objetivos do protótipo

1. Exibir uma trilha com tópicos, dependências e estados de progresso.
2. Permitir estudar uma aula curta e marcar o progresso.
3. Criar questões de múltipla escolha e agrupá-las em avaliações.
4. Permitir iniciar, salvar, concluir e corrigir uma avaliação.
5. Relacionar resultados a tópicos para destacar dificuldades e indicar uma próxima etapa.
6. Proteger conteúdo e dados por organização e papel.
7. Fornecer uma experiência visual original e utilizável em celular e desktop.

## Fora do primeiro protótipo

- Execução de código arbitrário em navegador ou servidor.
- Marketplace público de cursos, pagamentos e assinatura.
- Rede social, chat entre alunos e gamificação complexa.
- Recomendação por modelo de IA sem critérios pedagógicos avaliados.
- Migração de conteúdo protegido dos repositórios de referência.
- Microserviços, event bus, CQRS completo ou infraestrutura multi-região.

## Critérios de sucesso

- Um aluno consegue abrir uma trilha, estudar um tópico, responder uma avaliação e ver o resultado sem ajuda de administrador.
- Um professor consegue criar ou revisar conteúdo e publicar uma avaliação dentro de sua organização.
- O sistema não revela respostas corretas antes do encerramento permitido.
- Alterações de uma organização não ficam visíveis para outra.
- A recomendação de próximo tópico é explicável a partir de pré-requisitos e resultados.
- O protótipo atende a navegação por teclado, rótulos acessíveis, foco visível e estados claros de carregamento, vazio e erro.
- Toda questão gerada por IA passa por revisão humana antes de ser publicada.

## Suposições a confirmar

- O primeiro público é uma instituição educacional com organizações, matérias, turmas e papéis.
- O formato inicial de questão é múltipla escolha, com explicação e dificuldade.
- Uma avaliação pode ser associada a uma ou mais matérias e turmas, conforme a regra pedagógica.
- Os dados reais do projeto anterior não serão migrados para desenvolvimento sem anonimização e confirmação de autorização.
- O nome público e a marca serão definidos depois da validação do protótipo.

