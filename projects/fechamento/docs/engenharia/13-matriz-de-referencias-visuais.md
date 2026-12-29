# 13 — Matriz de referências para o redesenho

**Estado:** referência verificada e identidade aplicada ao protótipo  
**Projeto:** Fechamento / plataforma educacional  
**Base observada:** 26/12/2026

## O que estava registrado antes

Os documentos de estudo já existentes dizem com clareza que foram consultados sumários, capítulos selecionados, conclusões e amostras, e não lidas integralmente todas as páginas de cada obra. Portanto, não é correto afirmar que todos os livros foram estudados de capa a capa. Esta revisão usa o índice consolidado da base técnica, o guia mestre de design e trechos de fonte dos livros diretamente ligados à interface, arquitetura e dados.

## Inventário de obras disponíveis

O inventário atual da Library contém 22 obras bibliográficas distintas. A contagem considera uma só obra para as edições em português e inglês de Cialdini e não duplica os arquivos idênticos de Sathnur e Trump. Um EPUB chamado `Web Security for Developers(1).epub` tem o título interno *Product Design for the Web*; usar o título interno ao catalogar. O arquivo de Knuth foi enviado em PDF e entrou nesta contagem.

| Obra | Papel nesta revisão |
|---|---|
| *UX and UI Strategy* — Pamala Deacon | Jornada, pesquisa, wireframe e protótipo antes do acabamento visual |
| *CSS: The Definitive Guide* — Eric A. Meyer e Estelle Weyl | Cascata previsível, layout com Grid/Flexbox, tipografia e media queries |
| *Web Standards Creativity* — Dan Rubin e colaboradores | Estrutura semântica, composição por grid, teclado e progressive enhancement |
| *Responsive Web Design by Example* — Frahaan Hussain | Layout que muda quando o conteúdo precisa, não por redução automática do desktop |
| *Typography 33* — Type Directors Club | Repertório para contrastar tipografia expressiva e tipografia de leitura; testar português e números |
| *The Web Designer’s Idea Book* — Patrick McNeil | O propósito do site orienta hierarquia; cor é repertório e escolha de direção, não uma regra universal |
| *Product Design for the Web* — Randy J. Hunt | Produto como tarefas, estados, feedback, prototipação e aprendizado iterativo |
| *Software Architecture Patterns for Serverless Systems* — John Gilbert | Fronteiras de módulos por responsabilidades e razões de mudança; adotar eventos/serviços quando justificarem custo |
| *Fundamentals of Data Engineering* — Joe Reis e Matt Housley | Contratos de dados, qualidade, ciclo de vida, rastreabilidade e privacidade |
| *TypeScript: Modern JavaScript Development* — Remo H. Jansen | Interfaces explícitas, validação em runtime, módulos pequenos, testes e medição |
| *Full-Stack React Projects* — Shama Hoque | Evolução incremental e separação de interface, API, domínio e persistência |
| *The Art of Computer Programming, vol. 1* — Donald Knuth | Estruturas e análise de algoritmo para a dependência entre tópicos e regras de progresso |
| *Web Security for Developers* — Malcolm McDonald | Segurança de aplicação, autorização no servidor e tratamento seguro de entrada/saída |
| *Developing Cybersecurity Programs and Policies* — Omar Santos e Sari Greene | Controles, resposta a incidente, recuperação e governança proporcionais ao risco |
| *The Business of Cybersecurity* — Ashwini Sathnur | Segurança e privacidade ligadas a risco e confiança, sem adotar tecnologia por moda |
| *Google Apps Script* — James Ferreira | Integrações futuras: quotas, duplicidade, logs e falhas explícitas |
| *As Armas da Persuasão* — Robert B. Cialdini | Comunicação transparente e persuasão sem urgência falsa |
| *The Copywriter’s Toolkit* — Margo Berman | Briefing, audiência, benefício, hierarquia e CTA |
| *Kickass Copywriting in 10 Easy Steps* — Susan M. Gunelius | Clareza da proposta, benefício comprovável e revisão |
| *Instagram Business* — Jonathan Moore | Contexto de canal e conteúdo, com validação de práticas atuais |
| *Direito Tributário I* — Eduardo Sabbag | Conceitos fiscais para domínio; não define UI nem regra tributária vigente |
| *How to Get Rich* — Donald Trump | Não define interface ou arquitetura; relatos de negócio não substituem evidência técnica |

## Verificação de fonte, não só de títulos

- Em *UX and UI Strategy*, foram conferidos trechos sobre a sequência UX → UI e sobre wireframes e protótipos. A jornada organiza a interface; a pele visual vem depois.
- Em *CSS: The Definitive Guide*, foram conferidos trechos sobre Grid e media queries. O layout deve ser uma relação entre conteúdo e eixos, e responsividade deve ser especificada por capacidades/conteúdo.
- Em *Web Standards Creativity*, foram conferidos trechos sobre markup semântico e progressive enhancement. Efeitos e JavaScript devem acrescentar capacidade a uma estrutura utilizável.
- Em *The Web Designer’s Idea Book*, foi conferido o sumário por tipo de site, estilo e cor, além de exemplos de hierarquia. A cor faz parte do repertório; não determina sozinha o resultado correto.
- Em *Responsive Web Design by Example*, foi conferida a seção de breakpoints. As mudanças de composição devem ocorrer quando o conteúdo deixa de funcionar.
- Em *Product Design for the Web*, foi confirmado o título interno do EPUB mal nomeado. O método precisa considerar tarefa, jornada, estados, feedback e avaliação de versões.
- Em Gilbert e Reis/Housley, trechos conferidos ligam fronteiras a razões de mudança e contratos de dados a responsabilidades claras. Em Knuth, usar o volume fornecido como referência para algoritmo/estrutura, sem transplantar um gráfico de curso como se fosse regra universal.

Os demais títulos possuem uma síntese consultável em `Base_Tecnica_Felipe_Mendes.md` e `Guia_Mestre_Design_UX_UI_Frontend.md`. Isso é uma base de consulta, não declaração de leitura integral das obras.

## Referência do Pinterest verificada

- O link curto enviado por Felipe redireciona à pasta pública [Exemplo site](https://br.pinterest.com/MendesTWO/exemplo-site/), identificada pelo Pinterest como **553 Pins**.
- Na amostra visível, os Pins incluem uma landing page responsiva/editorial, uma página escura de produto técnico (Postman), uma interface SaaS com métricas e uma peça visual de composição fotográfica. A pasta reúne mais de uma linguagem; a paleta anexada é a escolha cromática explícita para o Fechamento.
- Os Pins foram analisados como repertório de hierarquia, ritmo, composição e contraste. Layouts, imagens, textos e identidade de terceiros não foram copiados.

## Paleta confirmada pelo usuário

| Cor da referência | HEX | Aplicação no protótipo |
|---|---|---|
| Midnight Purple | `#0F032D` | navegação, texto forte e base escura da próxima ação |
| Purple Heart | `#4E2BCC` | ação principal, seleção e links prioritários |
| Lavender Indigo | `#905BF4` | foco, progresso e acentos de hierarquia |
| Seashell | `#EFEFEF` | fundo geral claro e área de leitura |

O protótipo usa exatamente esses quatro códigos como âncoras. Tons derivados claros apoiam superfícies e estados. O contraste calculado de branco sobre Purple Heart é 8,26:1; Midnight Purple sobre Seashell é 17,05:1. Branco sobre Lavender Indigo resulta em 4,21:1, por isso a interface usa Midnight Purple para texto quando esse tom aparece como fundo de ação. Estados semânticos de sucesso, aviso e erro continuam identificáveis também por texto.

## Regras que guiam o redesign

| Regra de interface | Evidência aplicada ao Fechamento |
|---|---|
| Tarefa antes de decoração | O estudante vê o tópico disponível, estado dos pré-requisitos e próxima ação |
| Hierarquia pela função | Retomada e progresso vêm antes de conteúdo secundário; avaliações e histórico ficam em seções próprias |
| Grid por relações | Lista para a trilha, tabela para histórico, bloco de resumo para o curso; não transformar tudo em cartões iguais |
| Tipografia proporcional | Título moderado, texto de suporte legível, metadados menores só quando continuam confortáveis |
| Estado explícito | Concluído, disponível e bloqueado têm rótulos e marcas diferentes; cor não é o único sinal |
| Responsividade por conteúdo | Navegação horizontal e colunas empilhadas quando o espaço deixa de comportar as relações |
| Interação semântica | Links para navegação e botões para ações; foco visível e estado anunciado |
| Confiança | Progresso e conteúdo são de demonstração; nenhuma prova social ou dado de aluno é inventado |
| Arquitetura preservada | O redesenho muda apresentação; regras, tentativas, snapshots e persistência ficam em seus módulos |

## Próximo passo

Validar a experiência visual do pacote atualizado em uma rodada manual no desktop e no celular, conferindo navegação, estados, foco de teclado e telas de estudante/professor. A suíte automatizada cobre rotas, renderização e recursos locais; ela não substitui a observação manual em dispositivo.
