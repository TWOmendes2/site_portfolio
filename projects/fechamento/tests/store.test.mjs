import test from 'node:test';
import assert from 'node:assert/strict';
import { createInitialState, loadState, saveState, STORAGE_KEY } from '../src/store.js';

function memoryStorage(initialEntries = []) {
  const values = new Map(initialEntries);
  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, String(value)),
    removeItem: (key) => values.delete(key),
  };
}

test('state survives a local save and reload', () => {
  const storage = memoryStorage();
  const state = createInitialState();
  state.role = 'teacher';
  state.completedTopicIds.push('logic');
  assert.equal(saveState(state, storage), true);
  const restored = loadState(storage);
  assert.equal(restored.role, 'teacher');
  assert.deepEqual(restored.completedTopicIds, ['logic']);
  assert.equal(restored.savedAt.length > 0, true);
});

test('invalid stored JSON falls back to a usable clean state', () => {
  const storage = memoryStorage([[STORAGE_KEY, '{bad json']]);
  const restored = loadState(storage);
  assert.equal(restored.role, 'student');
  assert.deepEqual(restored.completedTopicIds, []);
});

test('malformed records are dropped without losing the rest of local progress', () => {
  const storage = memoryStorage([[STORAGE_KEY, JSON.stringify({
    role: 'owner',
    completedTopicIds: ['logic', 42],
    customQuestions: [{ id: 'bad' }],
    attempts: [null],
    classrooms: [{ id: 'ok', name: 'Grupo', subject: 'Lógica', learners: 12 }, { id: 3 }],
    currentAttempt: { id: 'broken' },
  })]]);
  const restored = loadState(storage);
  assert.equal(restored.role, 'student');
  assert.deepEqual(restored.completedTopicIds, ['logic']);
  assert.deepEqual(restored.customQuestions, []);
  assert.deepEqual(restored.attempts, []);
  assert.equal(restored.classrooms.length, 1);
  assert.equal(restored.currentAttempt, null);
});

test('stored questions need usable choices and attempts need matching snapshots', () => {
  const storage = memoryStorage([[STORAGE_KEY, JSON.stringify({
    customQuestions: [
      { id: 'blank-option', prompt: 'Pergunta?', choices: ['A', ' '], correctIndex: 0, explanation: 'Explicação', topicId: 'logic', status: 'draft' },
      { id: 'valid', prompt: 'Pergunta válida?', choices: ['A', 'B'], correctIndex: 1, explanation: 'Explicação', topicId: 'logic', status: 'draft' },
    ],
    currentAttempt: {
      id: 'attempt', assessmentId: 'diagnostic', questionIds: ['q-algorithm'], answers: {}, currentIndex: 0,
      questionSnapshots: [{ id: 'different-id', prompt: 'Pergunta?', choices: ['A', 'B'], correctIndex: 0, explanation: 'Explicação', topicId: 'logic', status: 'published' }],
    },
  })]]);
  const restored = loadState(storage);
  assert.deepEqual(restored.customQuestions.map((question) => question.id), ['valid']);
  assert.equal(restored.currentAttempt, null);
});
