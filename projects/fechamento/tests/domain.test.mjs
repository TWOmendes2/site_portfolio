import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateAssessmentResult,
  createQuestionDraft,
  getEligibleTopicIds,
} from '../src/domain.js';

const topics = [
  { id: 'logic', order: 1, prerequisites: [] },
  { id: 'arrays', order: 2, prerequisites: ['logic'] },
  { id: 'graphs', order: 3, prerequisites: ['arrays'] },
];

test('only prerequisite-free topics are available at the start', () => {
  assert.deepEqual(getEligibleTopicIds(topics, []), ['logic']);
});

test('completing a topic unlocks the next eligible topic', () => {
  assert.deepEqual(getEligibleTopicIds(topics, ['logic']), ['arrays']);
  assert.deepEqual(getEligibleTopicIds(topics, ['logic', 'arrays']), ['graphs']);
});

test('assessment result ignores missing answers and calculates the percentage', () => {
  const questions = [
    { id: 'q1', correctIndex: 1 },
    { id: 'q2', correctIndex: 0 },
    { id: 'q3', correctIndex: 2 },
  ];

  assert.deepEqual(calculateAssessmentResult(questions, { q1: 1, q2: 3 }), {
    correct: 1,
    total: 3,
    percentage: 33,
    breakdown: [
      { questionId: 'q1', selectedIndex: 1, isCorrect: true },
      { questionId: 'q2', selectedIndex: 3, isCorrect: false },
      { questionId: 'q3', selectedIndex: null, isCorrect: false },
    ],
  });
});

test('question draft trims text and always starts as a draft', () => {
  const draft = createQuestionDraft({
    prompt: '  O que representa uma condição?  ',
    choices: ['Uma decisão lógica', 'Uma lista ordenada'],
    correctIndex: 0,
    explanation: '  Ela seleciona um caminho de execução.  ',
    topicId: 'logic',
  });

  assert.equal(draft.prompt, 'O que representa uma condição?');
  assert.equal(draft.explanation, 'Ela seleciona um caminho de execução.');
  assert.equal(draft.status, 'draft');
});

test('question draft rejects a blank option or an invalid correct answer', () => {
  assert.throws(() => createQuestionDraft({
    prompt: 'Qual opção representa uma sequência?',
    choices: ['Etapa A', ' '],
    correctIndex: 0,
    explanation: 'Cada etapa acontece na ordem definida.',
    topicId: 'logic',
  }), /alternativas vazias/i);

  assert.throws(() => createQuestionDraft({
    prompt: 'Qual opção representa uma sequência?',
    choices: ['Etapa A', 'Etapa B'],
    correctIndex: 4,
    explanation: 'Cada etapa acontece na ordem definida.',
    topicId: 'logic',
  }), /resposta correta/i);
});
