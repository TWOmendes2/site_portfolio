import test from 'node:test';
import assert from 'node:assert/strict';
import {
  answerCurrentQuestion,
  completeTopic,
  moveAttempt,
  startAssessmentAttempt,
  submitAssessmentAttempt,
} from '../src/application.js';
import { SAMPLE_ASSESSMENTS, SAMPLE_QUESTIONS, TOPICS } from '../src/data.js';
import { createInitialState } from '../src/store.js';

test('topic completion only accepts a currently eligible topic', () => {
  const state = createInitialState();
  assert.equal(completeTopic(state, 'arrays'), false);
  assert.equal(completeTopic(state, 'logic'), true);
  assert.deepEqual(state.completedTopicIds, ['logic']);
});

test('assessment attempts keep question snapshots when the source question changes', () => {
  const state = createInitialState();
  const assessment = SAMPLE_ASSESSMENTS[0];
  const catalog = SAMPLE_QUESTIONS.map((question) => ({ ...question, choices: [...question.choices] }));
  const attempt = startAssessmentAttempt(state, assessment, catalog);
  const originalPrompt = attempt.questionSnapshots[0].prompt;
  catalog[0].prompt = 'Changed only in this test';
  assert.equal(attempt.questionSnapshots[0].prompt, originalPrompt);
});

test('answers validate item membership and option bounds before saving', () => {
  const state = createInitialState();
  startAssessmentAttempt(state, SAMPLE_ASSESSMENTS[0], SAMPLE_QUESTIONS);
  assert.equal(answerCurrentQuestion(state, 'q-algorithm', 0), true);
  assert.equal(answerCurrentQuestion(state, 'q-algorithm', 8), false);
  assert.equal(answerCurrentQuestion(state, 'not-in-this-attempt', 0), false);
  assert.equal(moveAttempt(state, 99), true);
  assert.equal(state.currentAttempt.currentIndex, 4);
});

test('submission is terminal and creates one stored result', () => {
  const state = createInitialState();
  startAssessmentAttempt(state, SAMPLE_ASSESSMENTS[0], SAMPLE_QUESTIONS);
  for (const question of SAMPLE_QUESTIONS) answerCurrentQuestion(state, question.id, question.correctIndex);
  const result = submitAssessmentAttempt(state);
  assert.equal(result.result.percentage, 100);
  assert.equal(state.attempts.length, 1);
  assert.equal(state.currentAttempt, null);
  assert.equal(submitAssessmentAttempt(state), null);
  assert.equal(state.attempts.length, 1);
});
