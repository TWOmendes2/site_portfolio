export function getEligibleTopicIds(topics, completedIds) {
  const completed = new Set(completedIds);
  return [...topics]
    .filter((topic) => !completed.has(topic.id))
    .filter((topic) => topic.prerequisites.every((id) => completed.has(id)))
    .sort((left, right) => left.order - right.order)
    .map((topic) => topic.id);
}

export function calculateAssessmentResult(questions, answers) {
  const breakdown = questions.map((question) => {
    const selectedIndex = Number.isInteger(answers[question.id])
      ? answers[question.id]
      : null;
    return {
      questionId: question.id,
      selectedIndex,
      isCorrect: selectedIndex === question.correctIndex,
    };
  });
  const correct = breakdown.filter((item) => item.isCorrect).length;

  return {
    correct,
    total: questions.length,
    percentage: questions.length ? Math.round((correct / questions.length) * 100) : 0,
    breakdown,
  };
}

export function createQuestionDraft(input) {
  const prompt = String(input.prompt ?? '').trim();
  const explanation = String(input.explanation ?? '').trim();
  const topicId = String(input.topicId ?? '').trim();
  const choices = Array.isArray(input.choices)
    ? input.choices.map((choice) => String(choice ?? '').trim())
    : [];

  if (prompt.length < 12) throw new Error('Escreva um enunciado com pelo menos 12 caracteres.');
  if (choices.length < 2 || choices.length > 6) {
    throw new Error('Use entre 2 e 6 alternativas.');
  }
  if (choices.some((choice) => !choice)) throw new Error('Não deixe alternativas vazias.');
  if (new Set(choices.map((choice) => choice.toLocaleLowerCase('pt-BR'))).size !== choices.length) {
    throw new Error('As alternativas precisam ser diferentes.');
  }
  if (!Number.isInteger(input.correctIndex) || input.correctIndex < 0 || input.correctIndex >= choices.length) {
    throw new Error('Selecione uma resposta correta válida.');
  }
  if (explanation.length < 8) throw new Error('Inclua uma explicação curta para a resposta.');
  if (!topicId) throw new Error('Associe a questão a um tópico.');

  return {
    prompt,
    choices,
    correctIndex: input.correctIndex,
    explanation,
    topicId,
    status: 'draft',
  };
}
