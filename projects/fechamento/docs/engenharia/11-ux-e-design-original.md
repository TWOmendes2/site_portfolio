# 11 - UX e design original

## Diretriz

O sistema terá identidade visual e interface próprias. freeCodeCamp, Developer Roadmap e Nexo Avalia são referências funcionais para estudar capacidades; o protótipo não copia layout, telas, componentes, cores, redação ou ativos deles. O design será decidido a partir das tarefas, público e conteúdo definidos para a primeira trilha.

## Princípios de experiência

1. **Próxima ação clara:** aluno entende o que já concluiu, o que está liberado e por que um tópico está bloqueado.
2. **Avaliação previsível:** instruções, duração, tentativa, salvamento e feedback ficam visíveis antes do aluno começar.
3. **Autoria segura:** professor distingue rascunho, revisão e publicação; conteúdo gerado por IA é sempre identificado como rascunho.
4. **Resultado compreensível:** pontuação e próximos passos têm contexto; não sugerir que uma métrica representa toda a aprendizagem.
5. **Interface utilizável:** navegação por teclado, foco visível, nomes acessíveis, contraste e reflow verificados; controles não dependem apenas de cor.
6. **Estados honestos:** cada fluxo prevê carregando, vazio, sucesso, falha, sem permissão e conflito.

## Mapa mínimo de telas

### Aluno

- Início: retomar trilha e atividades próximas.
- Trilha: lista/grafo acessível com dependências e estado em texto.
- Tópico: aula, materiais, atividade e botão de registrar progresso.
- Avaliação: regras antes do início; execução com progresso, salvamento e envio; confirmação final.
- Resultado: pontuação, respostas liberadas conforme regra e próxima recomendação explicável.
- Histórico: tentativas e progresso pessoais, sem comparação pública por padrão.

### Professor e coordenação

- Visão de turma: resumo filtrado por turma/matéria/período.
- Autoria: lista de questões por status e filtros.
- Editor de questão: enunciado, opções, gabarito, explicação e associação curricular.
- Avaliação: montagem, configuração, prévia de aluno e publicação versionada.
- Revisão de IA: comparar rascunho e editar; ação explícita para aprovar ou rejeitar.
- Relatório: indicadores e explicação do escopo de dados exibidos/exportados.

## Direção visual aprovada e aplicada

A identidade usa a paleta enviada por Felipe junto da pasta pública [Exemplo site](https://br.pinterest.com/MendesTWO/exemplo-site/): Midnight Purple `#0F032D`, Purple Heart `#4E2BCC`, Lavender Indigo `#905BF4` e Seashell `#EFEFEF`. Midnight Purple estrutura navegação e texto; Purple Heart sinaliza ação principal; Lavender Indigo indica foco e progresso; Seashell organiza a área de leitura. Tons claros derivados são usados apenas em fundos sutis. Sucesso, aviso e erro mantêm cores semânticas próprias e rótulos que não dependem só da cor.

A composição aplicada ao protótipo prioriza a próxima atividade e o mapa de percurso, usa listas para etapas, tabelas para histórico e blocos de informação sem transformar cada trecho em um cartão igual. O layout reduz a duas colunas quando há espaço e empilha os conteúdos no celular. A tipografia mantém título proporcional e texto corrido confortável. A página `direcao-visual.html` registra os quatro códigos e mostra a aplicação; a interface principal em `index.html` usa a mesma identidade.

## Pesquisa e validação

- Escolher uma tarefa de aluno e outra de professor que caibam em sessões curtas.
- Testar wireframes primeiro; observar se a pessoa encontra a próxima etapa, entende bloqueios, inicia e envia avaliação, e interpreta o resultado.
- Registrar dúvida, erro, tempo e necessidade de ajuda, sem conduzir a resposta.
- Repetir após mudanças de fluxo. Dados de protótipo devem ser sintéticos; gravação ou coleta de dados de participantes requer informação e consentimento apropriados.
- Validar navegação por teclado e leitor de tela nos fluxos críticos antes de fechar o visual.

## Saída esperada antes de codificar telas

1. mapa de fluxo para aluno e professor;
2. wireframes das telas P0;
3. inventário de estados e componentes;
4. tokens e regras visuais originais;
5. achados de pelo menos uma rodada de teste e decisões registradas.
