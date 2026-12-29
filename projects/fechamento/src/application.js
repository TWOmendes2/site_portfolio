import { TOPICS } from './data.js';
import { calculateAssessmentResult, getEligibleTopicIds } from './domain.js';
import { createId, getQuestions } from './store.js';

function copyQuestion(question) {
  return {
    ...question,
    choices: [...question.choices],
  };
}

export function completeTopic(state, topicId, topics = TOPICS) {
  if (state.completedTopicIds.includes(topicId)) return false;
  if (!getEligibleTopicIds(topics, state.completedTopicIds).includes(topicId)) return false;
  state.completedTopicIds.push(topicId);
  return true;
}

export function startAssessmentAttempt(state, assessment, questions = getQuestions(state)) {
  if (assessment && state.currentAttempt?.assessmentId === assessment.id) return state.currentAttempt;
  if (state.currentAttempt || !assessment || assessment.status !== 'published') return null;
  const snapshots = assessment.questionSnapshots?.length
    ? assessment.questionSnapshots.map(copyQuestion)
    : assessment.questionIds
      .map((questionId) => questions.find((question) => question.id === questionId))
      .filter((question) => question?.status === 'published')
      .map(copyQuestion);
  if (!snapshots.length) return null;

  state.currentAttempt = {
    id: createId('tentativa'),
    assessmentId: assessment.id,
    title: assessment.title,
    questionIds: snapshots.map((question) => question.id),
    questionSnapshots: snapshots,
    answers: {},
    currentIndex: 0,
    startedAt: new Date().toISOString(),
  };
  return state.currentAttempt;
}

export function answerCurrentQuestion(state, questionId, choiceIndex) {
  const attempt = state.currentAttempt;
  if (!attempt?.questionIds.includes(questionId) || !Number.isInteger(choiceIndex)) return false;
  const question = attempt.questionSnapshots?.find((item) => item.id === questionId);
  if (!question || choiceIndex < 0 || choiceIndex >= question.choices.length) return false;
  attempt.answers[questionId] = choiceIndex;
  return true;
}

export function moveAttempt(state, targetIndex) {
  const attempt = state.currentAttempt;
  if (!attempt || !Number.isInteger(targetIndex)) return false;
  attempt.currentIndex = Math.max(0, Math.min(attempt.questionIds.length - 1, targetIndex));
  return true;
}

export function submitAssessmentAttempt(state) {
  const current = state.currentAttempt;
  if (!current || !current.questionSnapshots?.length) return null;
  const result = calculateAssessmentResult(current.questionSnapshots, current.answers);
  const attempt = {
    ...current,
    result,
    submittedAt: new Date().toISOString(),
  };
  state.attempts.push(attempt);
  state.currentAttempt = null;
  return attempt;
}
