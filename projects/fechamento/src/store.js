import { SAMPLE_ASSESSMENTS, SAMPLE_CLASSROOMS, SAMPLE_QUESTIONS } from './data.js';

export const STORAGE_KEY = 'fechamento-prototipo-local-v01';

export function createInitialState() {
  return {
    role: 'student',
    completedTopicIds: [],
    customQuestions: [],
    assessments: [],
    attempts: [],
    classrooms: SAMPLE_CLASSROOMS.map((classroom) => ({ ...classroom })),
    currentAttempt: null,
    savedAt: null,
  };
}

function isRecord(value) {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function isQuestion(value) {
  return isRecord(value)
    && typeof value.id === 'string'
    && typeof value.prompt === 'string'
    && value.prompt.trim().length > 0
    && Array.isArray(value.choices)
    && value.choices.length >= 2
    && value.choices.length <= 6
    && value.choices.every((choice) => typeof choice === 'string' && choice.trim().length > 0)
    && Number.isInteger(value.correctIndex)
    && value.correctIndex >= 0
    && value.correctIndex < value.choices.length
    && typeof value.explanation === 'string'
    && typeof value.topicId === 'string'
    && ['draft', 'published', 'rejected'].includes(value.status);
}

function isAssessment(value) {
  return isRecord(value)
    && typeof value.id === 'string'
    && typeof value.title === 'string'
    && typeof value.description === 'string'
    && Number.isInteger(value.durationMinutes)
    && value.durationMinutes >= 1
    && value.durationMinutes <= 180
    && Array.isArray(value.questionIds)
    && value.questionIds.length >= 2
    && value.questionIds.every((id) => typeof id === 'string')
    && (value.questionSnapshots === undefined || (
      Array.isArray(value.questionSnapshots)
      && value.questionSnapshots.length === value.questionIds.length
      && value.questionSnapshots.every((question, index) => isQuestion(question) && question.id === value.questionIds[index])
    ))
    && ['draft', 'published'].includes(value.status);
}

function isAttempt(value) {
  return isRecord(value)
    && typeof value.id === 'string'
    && typeof value.assessmentId === 'string'
    && Array.isArray(value.questionIds)
    && value.questionIds.every((id) => typeof id === 'string')
    && isRecord(value.answers)
    && isRecord(value.result)
    && Number.isInteger(value.result.correct)
    && Number.isInteger(value.result.total)
    && Number.isInteger(value.result.percentage)
    && Array.isArray(value.result.breakdown)
    && typeof value.submittedAt === 'string';
}

function isCurrentAttempt(value) {
  return isRecord(value)
    && typeof value.id === 'string'
    && typeof value.assessmentId === 'string'
    && Array.isArray(value.questionIds)
    && value.questionIds.length > 0
    && value.questionIds.every((id) => typeof id === 'string')
    && isRecord(value.answers)
    && Number.isInteger(value.currentIndex)
    && value.currentIndex >= 0
    && value.currentIndex < value.questionIds.length
    && Array.isArray(value.questionSnapshots)
    && value.questionSnapshots.length === value.questionIds.length
    && value.questionSnapshots.every((question, index) => isQuestion(question) && question.id === value.questionIds[index])
    && Object.entries(value.answers).every(([id, choiceIndex]) => {
      const question = value.questionSnapshots.find((item) => item.id === id);
      return question && Number.isInteger(choiceIndex) && choiceIndex >= 0 && choiceIndex < question.choices.length;
    });
}

export function loadState(storage = globalThis.localStorage) {
  const fresh = createInitialState();
  if (!storage) return fresh;

  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) return fresh;
    const parsed = JSON.parse(raw);
    if (!isRecord(parsed)) return fresh;
    return {
      ...fresh,
      ...parsed,
      role: ['student', 'teacher', 'coordinator'].includes(parsed.role) ? parsed.role : 'student',
      completedTopicIds: Array.isArray(parsed.completedTopicIds) ? parsed.completedTopicIds.filter((id) => typeof id === 'string') : [],
      customQuestions: Array.isArray(parsed.customQuestions) ? parsed.customQuestions.filter(isQuestion) : [],
      assessments: Array.isArray(parsed.assessments) ? parsed.assessments.filter(isAssessment) : [],
      attempts: Array.isArray(parsed.attempts) ? parsed.attempts.filter(isAttempt) : [],
      classrooms: Array.isArray(parsed.classrooms)
        ? parsed.classrooms.filter((classroom) => isRecord(classroom) && typeof classroom.id === 'string' && typeof classroom.name === 'string' && typeof classroom.subject === 'string' && Number.isInteger(classroom.learners) && classroom.learners >= 0 && classroom.learners <= 200)
        : fresh.classrooms,
      currentAttempt: isCurrentAttempt(parsed.currentAttempt) ? parsed.currentAttempt : null,
    };
  } catch {
    return fresh;
  }
}

export function saveState(state, storage = globalThis.localStorage) {
  if (!storage) return false;
  try {
    const next = { ...state, savedAt: new Date().toISOString() };
    storage.setItem(STORAGE_KEY, JSON.stringify(next));
    return true;
  } catch {
    return false;
  }
}

export function getQuestions(state) {
  return [...SAMPLE_QUESTIONS, ...state.customQuestions];
}

export function getAssessments(state) {
  return [...SAMPLE_ASSESSMENTS, ...state.assessments];
}

export function createId(prefix = 'id') {
  const uuid = globalThis.crypto?.randomUUID?.();
  return `${prefix}-${uuid ?? `${Date.now()}-${Math.random().toString(16).slice(2)}`}`;
}
