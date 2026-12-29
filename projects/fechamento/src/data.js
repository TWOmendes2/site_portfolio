export const TOPICS = [
  {
    id: 'logic',
    slug: 'logica-e-algoritmos',
    title: 'Lógica e algoritmos',
    shortTitle: 'Lógica',
    summary: 'Transforme um problema em passos claros e verificáveis.',
    duration: '18 min',
    order: 1,
    prerequisites: [],
    lessons: [
      {
        title: 'De problema a algoritmo',
        eyebrow: 'IDEIA CENTRAL',
        paragraphs: [
          'Um algoritmo é uma sequência finita de passos que transforma uma entrada em um resultado. A sequência precisa ser clara o bastante para que outra pessoa execute os mesmos passos.',
          'Comece nomeando a entrada, o resultado esperado e as decisões que podem mudar o caminho. Essa decomposição evita misturar o objetivo com detalhes de implementação.',
        ],
        exampleTitle: 'Exemplo: decidir se uma inscrição pode ser confirmada',
        example: 'Receber idade e autorização. Se a pessoa tiver idade mínima ou autorização válida, confirmar a inscrição. Caso contrário, explicar o que falta.',
        check: 'Você consegue apontar qual é a entrada, qual decisão acontece e qual resultado cada caminho produz?',
      },
    ],
  },
  {
    id: 'arrays',
    slug: 'vetores-e-listas',
    title: 'Vetores e listas',
    shortTitle: 'Vetores',
    summary: 'Organize uma coleção e percorra os itens sem perder a ordem.',
    duration: '22 min',
    order: 2,
    prerequisites: ['logic'],
    lessons: [
      {
        title: 'Coleções com posição',
        eyebrow: 'ESTRUTURA DE DADOS',
        paragraphs: [
          'Um vetor guarda uma coleção ordenada. Cada item ocupa uma posição e a posição permite chegar diretamente ao elemento correspondente.',
          'Ao percorrer uma coleção, defina claramente o início, a condição de parada e o avanço do índice. Isso ajuda a evitar acessos fora dos limites.',
        ],
        exampleTitle: 'Exemplo: notas de uma turma',
        example: 'Para calcular uma média, some cada nota uma vez e divida pela quantidade de notas. A quantidade e o índice de cada elemento precisam permanecer consistentes.',
        check: 'Como você garantiria que o último item da coleção também fosse processado?',
      },
    ],
  },
  {
    id: 'graphs',
    slug: 'grafos-e-dependencias',
    title: 'Grafos e dependências',
    shortTitle: 'Grafos',
    summary: 'Modele relações e descubra uma ordem possível de aprendizagem.',
    duration: '25 min',
    order: 3,
    prerequisites: ['arrays'],
    lessons: [
      {
        title: 'Representar relações como grafo',
        eyebrow: 'MODELO',
        paragraphs: [
          'Um grafo reúne nós e relações entre nós. Um tópico pode depender de outro, uma rota pode ligar locais e uma recomendação pode apontar para a próxima etapa disponível.',
          'Quando as dependências não formam ciclos, uma ordenação topológica encontra uma sequência que respeita todas as relações. Se surgir um ciclo, não existe uma primeira etapa válida para aquele ciclo.',
        ],
        exampleTitle: 'Exemplo: trilha de aprendizagem',
        example: 'Lógica precede vetores, e vetores precedem grafos. A pessoa só vê o próximo tópico como liberado depois que seus pré-requisitos estão concluídos.',
        check: 'Se A depende de B e B depende de A, qual etapa poderia ser iniciada primeiro?',
      },
    ],
  },
];

export const SAMPLE_QUESTIONS = [
  {
    id: 'q-algorithm',
    prompt: 'Qual opção descreve melhor um algoritmo?',
    choices: [
      'Uma sequência finita de passos para resolver uma tarefa.',
      'Um arquivo que guarda apenas números.',
      'Uma tela que mostra o resultado final.',
      'Uma linguagem de programação específica.',
    ],
    correctIndex: 0,
    explanation: 'O algoritmo descreve os passos e decisões que levam da entrada ao resultado.',
    topicId: 'logic',
    status: 'published',
  },
  {
    id: 'q-condition',
    prompt: 'Quando uma condição é útil em um algoritmo?',
    choices: [
      'Quando todas as etapas sempre precisam repetir.',
      'Quando o próximo passo depende de uma verificação.',
      'Quando queremos remover a entrada do problema.',
      'Quando precisamos ordenar todo resultado.',
    ],
    correctIndex: 1,
    explanation: 'Uma condição seleciona um caminho com base em um valor ou regra verificada.',
    topicId: 'logic',
    status: 'published',
  },
  {
    id: 'q-array',
    prompt: 'O que facilita acessar um item em um vetor?',
    choices: [
      'O nome da última variável usada.',
      'A posição ou índice daquele item.',
      'A quantidade de telas abertas.',
      'A ordem em que o usuário digitou o código.',
    ],
    correctIndex: 1,
    explanation: 'A posição identifica o item na coleção ordenada e permite acessá-lo diretamente.',
    topicId: 'arrays',
    status: 'published',
  },
  {
    id: 'q-cycle',
    prompt: 'O que caracteriza um ciclo em um grafo de dependências?',
    choices: [
      'Um nó sem qualquer relação com os demais.',
      'Uma lista ordenada de itens independentes.',
      'Um caminho que volta a um nó já visitado.',
      'Uma relação que aponta sempre para fora do grafo.',
    ],
    correctIndex: 2,
    explanation: 'Ao seguir as relações, um ciclo leva de volta a um nó já encontrado.',
    topicId: 'graphs',
    status: 'published',
  },
  {
    id: 'q-dag',
    prompt: 'Por que uma trilha curricular evita ciclos de pré-requisitos?',
    choices: [
      'Para existir uma ordem possível de tópicos liberados.',
      'Para que todas as aulas tenham o mesmo tamanho.',
      'Para impedir que o aluno retome uma aula.',
      'Para eliminar o registro de progresso.',
    ],
    correctIndex: 0,
    explanation: 'Sem ciclos, é possível ordenar os tópicos respeitando as dependências.',
    topicId: 'graphs',
    status: 'published',
  },
];

export const SAMPLE_ASSESSMENTS = [
  {
    id: 'diagnostic',
    title: 'Diagnóstico da trilha',
    description: 'Cinco questões para praticar lógica, coleções e dependências.',
    durationMinutes: 8,
    questionIds: SAMPLE_QUESTIONS.map((question) => question.id),
    status: 'published',
    feedbackMode: 'immediate',
    createdAt: '2026-12-25T12:00:00.000Z',
  },
];

export const SAMPLE_CLASSROOMS = [
  { id: 'turma-a', name: 'Fundamentos • Grupo A', subject: 'Lógica de programação', learners: 18 },
  { id: 'turma-b', name: 'Fundamentos • Grupo B', subject: 'Lógica de programação', learners: 14 },
];

export const ROLE_LABELS = {
  student: 'Aluno',
  teacher: 'Professor',
  coordinator: 'Coordenação',
};
