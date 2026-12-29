# 00 — Contexto, fontes e fundamentos

## 1. Origem do projeto

O produto proposto combina:

- **freeCodeCamp:** currículo organizado em módulos, desafios interativos, certificações e uma plataforma com cliente, API, currículo, pacotes compartilhados e testes.
- **Developer Roadmap:** estrutura de trilhas e tópicos. O repositório público consultado mantém principalmente conteúdo Markdown por tópico e scripts de sincronização com a base do roadmap.sh; não contém o código completo do site.
- **Nexo Avalia:** repositório público do usuário, atualmente chamado **Sistema_quest-esIA** no GitHub e **Nexo Avalia** no README. Ele descreve uma plataforma multi-tenant de simulados, banco de questões, geração pedagógica com IA, resultados e indicadores.

O nome interno **Fechamento** foi fornecido pelo usuário. A identidade pública do produto novo não está definida.

## 2. Snapshot técnico consultado

| Fonte | Branch e commit consultado | Observações verificadas |
|---|---|---|
| [freeCodeCamp/freeCodeCamp](https://github.com/freeCodeCamp/freeCodeCamp) | main, fc95b2bdd686c9667ebf1261e890185c6d9bdf7f | Monorepo pnpm/Turborepo; client Gatsby/React; API Fastify/Prisma; currículo e pacotes separados; scripts Vitest e Playwright |
| [nilbuild/developer-roadmap](https://github.com/nilbuild/developer-roadmap) | master, 27ec4d87599f5684305bee9a3ee41f9a1da9bb50 | Conteúdo por trilha/tópico e scripts de sincronização entre arquivos Markdown e banco; workflows do GitHub |
| [TWOmendes2/Sistema_quest-esIA](https://github.com/TWOmendes2/Sistema_quest-esIA) | main, 4428cd26ae8d0d9dca06ad6fbd9563ec15087db4 | Next.js App Router, React, TypeScript, Supabase, PostgreSQL, RLS, IA e avaliações |

Os repositórios externos estavam ativos na data de consulta. O último commit observado no projeto Nexo Avalia era de setembro de 2026. O branch público possui README, package.json, documentação de arquitetura, rotas, módulos de dados e migrações SQL.

## 3. Leitura arquitetural das referências

### freeCodeCamp

O código separa cliente, API, currículo, pacotes comuns e testes. O cliente consultado usa Gatsby e React; a API usa Fastify e Prisma; o currículo tem scripts próprios para construir, filtrar e validar desafios. A lição aplicável é separar conteúdo, experiência de aprendizagem e execução de avaliações.

O tamanho e a infraestrutura do repositório inteiro são maiores do que o necessário para um protótipo próprio. A decisão é estudar os módulos e os fluxos, não importar a plataforma como dependência.

### Developer Roadmap

Os arquivos seguem o padrão de trilha, conteúdo por tópico e identificador de nó. Scripts sincronizam conteúdo do banco para o repositório e de PRs do repositório para o banco. Há também limpeza de conteúdo órfão. Isso sugere um fluxo de autoria e versionamento, mas não fornece o front-end completo da aplicação.

O conteúdo e as imagens da licença do projeto têm restrições explícitas de reutilização fora do repositório. O novo produto usará uma estrutura conceitual equivalente, com textos e materiais próprios.

### Nexo Avalia

O código próprio já tem separação por autenticação, gestão, experiência do aluno, API, dados, IA, auditoria, segurança e migrações. O domínio inclui organizações, memberships, turmas, matérias, questões, simulados, tentativas, respostas, resultados e trabalhos de IA.

Pontos a preservar como conhecimento de domínio: isolamento por organização; RLS mais autorização no servidor; aprovação humana de questões geradas por IA; escopo de professores por matéria/turma; validação de dados externos.

Pontos para redesenhar na nova base: o arquivo de dados administrativos é extenso; algumas telas de gestão concentram muitas responsabilidades; o rate limit observado usa memória local; e o package.json público não declara suíte de testes, embora declare verificações próprias. Esses pontos devem ser tratados como hipóteses de refatoração, não como defeitos confirmados em execução.

## 4. Licenças e conteúdo

- O software do freeCodeCamp declara BSD-3-Clause, mas o README separa os recursos do currículo, que têm direitos autorais próprios.
- O arquivo de licença do Developer Roadmap restringe o uso externo de textos e imagens.
- O arquivo LICENSE do projeto próprio declara MIT.

Para manter a nova obra independente, o plano não importa código, layout, componentes, imagens, textos de curso ou questões desses repositórios. A autoria do novo conteúdo será própria e cada dependência será registrada com licença.

## 5. Livros e critérios de engenharia

Esta matriz usa a base técnica construída com os livros enviados. Ela transforma princípios em verificações para o projeto; não atribui aos livros decisões específicas de produto.

A lista foi conferida com `Base_Tecnica_Felipe_Mendes.md`, versão 0.2. O próprio índice registra consulta a títulos, sumários, introduções, conclusões e trechos selecionados; não pressupõe leitura integral de todas as obras. Esta documentação aplica os conceitos úteis e deixa temas atuais (frameworks, padrões e regulação) para validação em fontes atuais na implementação.

| Referência | Aplicação e evidência de engenharia |
|---|---|
| Donald Knuth, The Art of Computer Programming, v. 1 | Definir e analisar estruturas para o grafo de pré-requisitos, ordenação topológica, pontuação e recomendações; considerar complexidade e casos-limite |
| John Gilbert, Software Architecture Patterns for Serverless Systems | Fronteiras de módulos, adapters para fornecedores, eventos, idempotência, compensações e entrega incremental; iniciar sem serviços distribuídos desnecessários |
| Joe Reis e Matt Housley, Fundamentals of Data Engineering | Contratos e qualidade de dados, ingestão, versionamento, rastreabilidade, segurança, retenção e reprocessamento |
| Remo H. Jansen, TypeScript: Modern JavaScript Development | Tipos explícitos, validação em runtime, tratamento de erro, composição, testes e superfícies pequenas entre módulos |
| Shama Hoque, Full-Stack React Projects | Separar fluxo de interface, domínio, persistência e integrações; evoluir funcionalidades full-stack de forma incremental |
| Pamala Deacon, UX and UI Strategy | Fluxos centrados em tarefas, hierarquia, responsividade, acessibilidade, estados de erro/vazio/carregamento/sucesso e validação com usuários |
| Malcolm McDonald, Web Security for Developers | Proteção contra injeção, XSS e CSRF; autenticação e autorização por recurso; validação de entrada e proteção de sessões |
| Omar Santos e Sari Greene, *Developing Cybersecurity Programs and Policies*; Ashwini Sathnur, *The Business of Cybersecurity* | Threat modeling proporcional, inventário, menor privilégio, resposta a incidentes, auditoria, recuperação e segurança desde o planejamento |
| James Ferreira, Google Apps Script | Para futuras integrações: quotas, retentativas, deduplicação, logs, idempotência e falhas explícitas |
| Robert Cialdini, *As Armas da Persuasão*; Margo Berman, *The Copywriter's Toolkit*; Susan M. Gunelius, *Kickass Copywriting in 10 Easy Steps* | Se houver onboarding ou comunicação de produto: benefícios reais, textos claros e sem manipulação ou escassez artificial |

## 6. Limite de evidência

A inspeção foi remota e seletiva por conexão GitHub. O clone local falhou por resolução DNS de github.com. Não foram executados testes, builds, migrações ou código dos repositórios. Antes da implementação, revalidar as versões oficiais das ferramentas e conferir arquivos completos dos módulos que serão reaproveitados do código próprio.

