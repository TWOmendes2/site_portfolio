# 09 - Decisões, pendências e próximos passos

## Decisões confirmadas nesta base

- A composição pretendida é freeCodeCamp (#3) + Developer Roadmap (#7) + projeto público do usuário **Sistema_quest-esIA**, cujo README apresenta o nome **Nexo Avalia**.
- **Fechamento** é um nome de trabalho interno; o nome público será decidido depois.
- O produto deve ser maior e integrado, com nova identidade visual e novo design.
- As referências ajudam a estudar arquitetura e capacidades. A documentação assume conteúdo, textos, telas e ativos visuais originais.

## Decisões técnicas propostas para revisar

| ID | Proposta | Benefício | Custo/risco | Pergunta para a fase de implementação |
|---|---|---|---|---|
| ADR-01 | Next.js + TypeScript em monólito modular | Usa experiência e base do Nexo; um deploy e fluxo full-stack | Módulos exigem disciplina para não virar camada informal | A interface e autenticação continuam no stack atual? |
| ADR-02 | Supabase/PostgreSQL como banco e auth inicial | Reaproveita conhecimento e serviço já utilizado | RLS e service role exigem revisão cuidadosa; custo/limites mudam | Qual projeto/ambiente isolado usaremos? |
| ADR-03 | DAG + recomendação por regras | Explicável, testável, baixo custo e alinhado à trilha | Regras pedagógicas precisam de validação dos professores | Quais condições liberam/concluem tópico? |
| ADR-04 | Versionamento + snapshot de avaliação | Preserva reprodutibilidade e histórico | Aumenta schema e fluxo de publicação | O aluno pode ter retentativas e feedback em quais janelas? |
| ADR-05 | IA apenas para rascunho, aprovação humana obrigatória | Dá apoio sem delegar decisão pedagógica | Quota, privacidade e variação de qualidade | Qual provedor e quais dados podem ser enviados? |
| ADR-06 | Sem execução de código arbitrário no primeiro protótipo | Reduz risco e deixa validar jornada central | Não entrega o modo de desafio executável do freeCodeCamp | Essa capacidade será uma fase separada? |

## Pendências de produto

1. Escolher público inicial, matéria/curso e objetivo de aprendizagem para a primeira trilha curta.
2. Definir papéis finais e quem publica/edita/reabre avaliação.
3. Decidir se aluno pertence a uma turma por vez, várias turmas, ou acesso direto a trilha.
4. Definir formatos de questão do MVP e regras de pontuação, duração, tentativas e feedback.
5. Definir se pergunta e explicação podem ser apresentadas antes do encerramento geral da avaliação.
6. Definir nome, identidade visual, linguagem de interface e conteúdo de demonstração.
7. Definir tratamento de menores de idade, dados pessoais, prazo de retenção, exportação e exclusão conforme público e jurisdição.
8. Definir custo aceitável, ambiente de protótipo e restrições de serviços externos.

## Pendências técnicas antes do primeiro código

- Baixar/abrir o clone atualizado dos três repositórios no ambiente de trabalho e revisar os arquivos completos dos módulos candidatos; a inspeção desta rodada foi seletiva via GitHub.
- Conferir dependências, licenças transitivas, versões suportadas e compatibilidade atual do stack.
- Propor schema físico e políticas RLS; revisar relações multi-tenant com migrations e testes.
- Selecionar conteúdo de demonstração original, anonimizando qualquer dado que eventualmente venha do projeto existente.
- Montar wireframes e testar com uma pessoa que representa aluno e professor; o desenho final permanece em aberto.
- Escrever threat model focado em sessão, isolamento de tenant, exposição de gabarito, IA, upload e exportação.

## Próximo incremento de trabalho

Depois de confirmar pendências 1 a 5, elaborar especificação do MVP com uma trilha demonstrativa, conteúdo e critérios de avaliação. Em seguida, abrir o repositório novo, implementar a fundação de tenancy e o fluxo de trilha em fatias pequenas e validar os critérios listados em `07-plano-prototipo-e-validacao.md`.

## Limites do pacote atual

Este pacote documenta a arquitetura e o processo propostos; não altera repositórios, não importa código, não executa build/teste e não publica o projeto. As fontes foram observadas em snapshots de branches/commits registrados no documento 00. Confirmar o estado atualizado antes de iniciar implementação ou decidir reaproveitamento de código.
