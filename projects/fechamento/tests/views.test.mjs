import test from 'node:test';
import assert from 'node:assert/strict';
import { createInitialState } from '../src/store.js';
import { startAssessmentAttempt, submitAssessmentAttempt } from '../src/application.js';
import {
  escapeHtml,
  renderAssessmentAttempt,
  renderAssessmentDetails,
  renderAssessmentForm,
  renderAssessmentStudio,
  renderAssessments,
  renderAttemptResult,
  renderActiveAttemptNotice,
  renderClassrooms,
  renderLesson,
  renderNotFound,
  renderProgress,
  renderQuestionForm,
  renderQuestions,
  renderRoadmapDetail,
  renderRoadmaps,
  renderSearch,
  renderSettings,
  renderStaffHome,
  renderStudentHome,
} from '../src/views.js';

test('student pages expose a clear next step and prerequisite state', () => {
  const state = createInitialState();
  const home = renderStudentHome(state);
  assert.match(home, /Continuar aprendendo/);
  assert.match(home, /student-home-layout/);
  assert.match(home, /home-topic-list/);
  assert.match(renderRoadmapDetail(state), /Aguardando pré-requisito/);
  assert.match(renderLesson(state, 'arrays'), /Conclua os pré-requisitos/);
});

test('completing the first topic makes the next lesson available', () => {
  const state = createInitialState();
  state.completedTopicIds.push('logic');
  const lesson = renderLesson(state, 'arrays');
  assert.match(lesson, /Marcar aula como concluída/);
  assert.match(lesson, /data-topic-id="arrays"/);
});

test('assessment attempt view includes answer controls and review navigation', () => {
  const state = createInitialState();
  state.currentAttempt = {
    id: 'attempt-test',
    assessmentId: 'diagnostic',
    questionIds: ['q-algorithm', 'q-condition'],
    answers: { 'q-algorithm': 0 },
    currentIndex: 0,
    startedAt: '2026-12-25T12:00:00.000Z',
  };
  const page = renderAssessmentAttempt(state, 'diagnostic');
  assert.match(page, /data-action="answer"/);
  assert.match(page, /Próxima →/);
  assert.match(page, /Enviar avaliação/);
  assert.match(page, /aria-pressed="true"/);
  state.currentAttempt.currentIndex = 1;
  assert.match(renderAssessmentAttempt(state, 'diagnostic'), /Revisar e enviar/);
});

test('teacher pages have working forms and escape user-provided question text', () => {
  const state = createInitialState();
  assert.match(renderQuestionForm(), /id="question-form"/);
  assert.match(renderAssessmentForm(state), /id="assessment-form"/);
  assert.match(renderClassrooms(state), /id="classroom-form"/);
  state.customQuestions.push({
    id: 'q-html',
    prompt: '<img src=x onerror=alert(1)>',
    choices: ['A', 'B'],
    correctIndex: 0,
    explanation: 'Conteúdo local.',
    topicId: 'logic',
    status: 'draft',
  });
  const bank = renderQuestions(state);
  assert.doesNotMatch(bank, /<img src=x/);
  assert.match(bank, /&lt;img/);
  assert.equal(escapeHtml('A & B'), 'A &amp; B');
});

test('every implemented page renderer returns a heading and its route content', () => {
  const state = createInitialState();
  const activeState = createInitialState();
  startAssessmentAttempt(activeState, { id: 'diagnostic', status: 'published', title: 'Diagnóstico', durationMinutes: 8, questionIds: ['q-algorithm'] });
  const activeAttemptPage = renderActiveAttemptNotice(activeState);
  const assessmentAttempt = renderAssessmentAttempt(activeState, 'diagnostic');
  const submitted = submitAssessmentAttempt(activeState);
  const pages = [
    renderStudentHome(state), renderRoadmaps(state), renderRoadmapDetail(state), renderLesson(state, 'logic'),
    renderAssessments(state), renderAssessmentDetails(state, 'diagnostic'), renderProgress(state),
    renderStaffHome(state), renderQuestions(state), renderQuestionForm(), renderAssessmentStudio(state),
    renderAssessmentForm(state), renderClassrooms(state), renderSettings(state), renderSearch(state, 'lógica'),
    renderAttemptResult(activeState, submitted.id), renderNotFound(), activeAttemptPage, assessmentAttempt,
  ];
  for (const page of pages) {
    assert.match(page, /<h1>/);
    assert.doesNotMatch(page, /undefined|null/);
  }
});
