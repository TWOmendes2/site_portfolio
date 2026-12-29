import { ROLE_LABELS, TOPICS } from './data.js';
import { createQuestionDraft } from './domain.js';
import {
  answerCurrentQuestion,
  completeTopic,
  moveAttempt,
  startAssessmentAttempt,
  submitAssessmentAttempt,
} from './application.js';
import { createId, createInitialState, getQuestions, loadState, saveState, STORAGE_KEY } from './store.js';
import {
  getAssessmentById,
  renderAssessmentAttempt,
  renderAssessmentDetails,
  renderAssessmentForm,
  renderAssessmentStudio,
  renderAssessments,
  renderActiveAttemptNotice,
  renderAttemptResult,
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
} from './views.js';

const state = loadState();
const appView = document.querySelector('#app-view');
const modalRoot = document.querySelector('#modal-root');
const toastRegion = document.querySelector('#toast-region');
const roleSelect = document.querySelector('#role-select');
const navGroups = {
  student: [
    { section: 'Aprendizagem', items: [
      { label: 'Início', route: '/inicio', code: '01' },
      { label: 'Trilhas', route: '/trilhas', code: '02' },
      { label: 'Avaliações', route: '/avaliacoes', code: '03' },
      { label: 'Minha evolução', route: '/evolucao', code: '04' },
    ] },
  ],
  teacher: [
    { section: 'Espaço de ensino', items: [
      { label: 'Visão geral', route: '/inicio', code: '01' },
      { label: 'Trilhas', route: '/trilhas', code: '02' },
      { label: 'Questões', route: '/questoes', code: '03' },
      { label: 'Avaliações', route: '/avaliacoes', code: '04' },
      { label: 'Turmas', route: '/turmas', code: '05' },
    ] },
  ],
  coordinator: [
    { section: 'Coordenação', items: [
      { label: 'Visão geral', route: '/inicio', code: '01' },
      { label: 'Trilhas', route: '/trilhas', code: '02' },
      { label: 'Avaliações', route: '/avaliacoes', code: '03' },
      { label: 'Turmas', route: '/turmas', code: '04' },
      { label: 'Minha evolução', route: '/evolucao', code: '05' },
    ] },
  ],
};

const pageTitles = {
  '/inicio': 'Visão geral',
  '/trilhas': 'Trilhas',
  '/trilha/fundamentos': 'Fundamentos de programação',
  '/avaliacoes': 'Avaliações',
  '/evolucao': 'Minha evolução',
  '/estudio': 'Espaço de ensino',
  '/questoes': 'Banco de questões',
  '/questoes/nova': 'Nova questão',
  '/avaliacoes/nova': 'Montar avaliação',
  '/turmas': 'Turmas',
  '/configuracoes': 'Configurações',
};

function routeParts() {
  const hash = window.location.hash.slice(1) || '/inicio';
  const separator = hash.indexOf('?');
  const pathname = separator >= 0 ? hash.slice(0, separator) : hash;
  const query = separator >= 0 ? hash.slice(separator + 1) : '';
  return { pathname: pathname || '/inicio', query: new URLSearchParams(query) };
}

function currentRoute() {
  return routeParts().pathname;
}

function navigate(route) {
  const target = `#${route}`;
  if (window.location.hash === target) render();
  else window.location.hash = target;
}

function persist() {
  const saved = saveState(state);
  const indicator = document.querySelector('.local-indicator');
  if (indicator) {
    indicator.classList.toggle('save-failed', !saved);
    indicator.setAttribute('title', saved ? 'Alterações salvas neste navegador' : 'O navegador não permitiu salvar os dados');
  }
  return saved;
}

function renderNavigation(route) {
  const groups = navGroups[state.role] ?? navGroups.student;
  document.querySelector('#primary-nav').innerHTML = `${groups.map((group) => `<div class="nav-section-label">${group.section}</div>${group.items.map((item) => {
    const active = route === item.route || (item.route === '/trilhas' && route.startsWith('/trilha/')) || (item.route === '/avaliacoes' && route.startsWith('/avaliacao/')) || (item.route === '/questoes' && route.startsWith('/questoes/'));
    return `<a class="nav-link ${active ? 'active' : ''}" href="#${item.route}" ${active ? 'aria-current="page"' : ''}><span class="nav-index" aria-hidden="true">${item.code}</span>${item.label}</a>`;
  }).join('')}`).join('')}<a class="nav-link nav-link-mobile-settings ${route === '/configuracoes' ? 'active' : ''}" href="#/configuracoes" ${route === '/configuracoes' ? 'aria-current="page"' : ''}><span class="nav-index" aria-hidden="true">•••</span>Preferências</a>`;
}

function setTopbar(route) {
  const pathLabel = pageTitles[route] ?? (route.startsWith('/aula/') ? 'Aula' : route.startsWith('/avaliacao/') ? 'Avaliação' : route.startsWith('/resultado/') ? 'Resultado' : route.startsWith('/buscar') ? 'Busca' : 'Espaço de aprendizagem');
  document.querySelector('#topbar-title').textContent = pathLabel;
  document.querySelector('#topbar-context').textContent = state.role === 'student' ? 'ESPAÇO DE APRENDIZAGEM' : 'ESPAÇO DE ENSINO';
  document.querySelector('#profile-role').textContent = ROLE_LABELS[state.role] ?? 'Aluno';
  document.querySelector('#profile-avatar').textContent = state.role === 'teacher' ? 'P' : state.role === 'coordinator' ? 'C' : 'F';
  roleSelect.value = state.role;
}

function ensureAttempt(assessmentId) {
  const assessment = getAssessmentById(state, assessmentId);
  const before = state.currentAttempt;
  const attempt = startAssessmentAttempt(state, assessment, getQuestions(state));
  if (attempt && attempt !== before) persist();
  return attempt;
}

function render() {
  const { pathname, query } = routeParts();
  renderNavigation(pathname);
  setTopbar(pathname);
  const parts = pathname.split('/').filter(Boolean);
  let content;

  if (pathname === '/inicio' || pathname === '/') {
    content = state.role === 'student' ? renderStudentHome(state) : renderStaffHome(state);
  } else if (pathname === '/trilhas') {
    content = renderRoadmaps(state);
  } else if (pathname === '/trilha/fundamentos') {
    content = renderRoadmapDetail(state);
  } else if (parts[0] === 'aula' && parts.length === 2) {
    content = renderLesson(state, parts[1]);
  } else if (pathname === '/avaliacoes') {
    content = state.role === 'student' ? renderAssessments(state) : renderAssessmentStudio(state);
  } else if (parts[0] === 'avaliacao' && parts[2] === 'tentar') {
    if (state.currentAttempt && state.currentAttempt.assessmentId !== parts[1]) {
      content = renderActiveAttemptNotice(state);
    } else if (!ensureAttempt(parts[1])) {
      content = renderNotFound();
    } else {
      content = renderAssessmentAttempt(state, parts[1]);
    }
  } else if (parts[0] === 'avaliacao' && parts.length === 2) {
    content = renderAssessmentDetails(state, parts[1]);
  } else if (parts[0] === 'resultado' && parts.length === 2) {
    content = renderAttemptResult(state, parts[1]);
  } else if (pathname === '/evolucao') {
    content = renderProgress(state);
  } else if (pathname === '/questoes') {
    content = renderQuestions(state);
  } else if (pathname === '/questoes/nova') {
    content = renderQuestionForm();
  } else if (pathname === '/avaliacoes/nova') {
    content = renderAssessmentForm(state);
  } else if (pathname === '/turmas') {
    content = renderClassrooms(state);
  } else if (pathname === '/configuracoes') {
    content = renderSettings(state);
  } else if (pathname === '/buscar') {
    content = renderSearch(state, query.get('q') ?? '');
  } else {
    content = renderNotFound();
  }

  appView.innerHTML = content;
  if (window.location.hash) document.title = `${pageTitles[pathname] ?? 'Fechamento'} · fechamento`;
}

function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  toastRegion.append(toast);
  window.setTimeout(() => toast.remove(), 2800);
}

function showModal({ title, message, confirmLabel, confirmAction, confirmStyle = 'primary', extraData = '' }) {
  modalRoot.innerHTML = `<div class="modal-backdrop" data-action="close-modal"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" aria-describedby="modal-message"><h2 id="modal-title">${title}</h2><p id="modal-message">${message}</p><div class="modal-actions"><button class="button button-secondary" type="button" data-action="close-modal">Voltar</button><button class="button button-${confirmStyle}" type="button" data-action="${confirmAction}" ${extraData}>${confirmLabel}</button></div></section></div>`;
  modalRoot.querySelector('[data-action="close-modal"]:not(.modal-backdrop)')?.focus();
}

function closeModal() {
  modalRoot.innerHTML = '';
}

function submitAttempt() {
  const attempt = submitAssessmentAttempt(state);
  if (!attempt) return;
  persist();
  closeModal();
  navigate(`/resultado/${attempt.id}`);
}

function handleAction(buttonElement) {
  const action = buttonElement.dataset.action;
  if (!action) return;

  if (action === 'open-profile') navigate('/configuracoes');
  if (action === 'set-role') {
    const role = buttonElement.dataset.role;
    if (!ROLE_LABELS[role]) return;
    state.role = role;
    persist();
    navigate('/inicio');
    showToast(`Experiência de ${ROLE_LABELS[role].toLocaleLowerCase('pt-BR')} selecionada.`);
  }
  if (action === 'complete-topic') {
    const topicId = buttonElement.dataset.topicId;
    if (!completeTopic(state, topicId, TOPICS)) return;
    persist();
    render();
    showToast('Progresso salvo. A trilha foi atualizada.');
  }
  if (action === 'answer') {
    if (!state.currentAttempt) return;
    if (!answerCurrentQuestion(state, buttonElement.dataset.questionId, Number(buttonElement.dataset.choiceIndex))) return;
    persist();
    render();
    appView.querySelector(`[data-action="answer"][data-question-id="${CSS.escape(buttonElement.dataset.questionId)}"][data-choice-index="${buttonElement.dataset.choiceIndex}"]`)?.focus();
  }
  if (action === 'attempt-next' || action === 'attempt-prev' || action === 'go-to-question') {
    if (!state.currentAttempt) return;
    const length = state.currentAttempt.questionIds.length;
    const nextIndex = action === 'attempt-next' ? state.currentAttempt.currentIndex + 1
      : action === 'attempt-prev' ? state.currentAttempt.currentIndex - 1
        : Number(buttonElement.dataset.questionIndex);
    moveAttempt(state, Math.max(0, Math.min(length - 1, nextIndex)));
    persist();
    render();
    appView.querySelector('.question-card > h2')?.focus();
  }
  if (action === 'open-submit-modal') {
    const attempt = state.currentAttempt;
    if (!attempt) return;
    const missing = attempt.questionIds.filter((id) => !Number.isInteger(attempt.answers[id])).length;
    showModal({
      title: missing ? 'Enviar com questões em branco?' : 'Enviar avaliação?',
      message: missing ? `Você deixou ${missing} questão(ões) sem resposta. O envio encerra a tentativa e as questões em branco contam como incorretas.` : 'Depois de enviar, esta tentativa não poderá ser alterada. O resultado será calculado agora.',
      confirmLabel: 'Confirmar envio',
      confirmAction: 'confirm-submit',
    });
  }
  if (action === 'confirm-submit') submitAttempt();
  if (action === 'close-modal') {
    closeModal();
  }
  if (action === 'review-question') {
    const question = state.customQuestions.find((item) => item.id === buttonElement.dataset.questionId);
    if (!question) return;
    question.status = buttonElement.dataset.nextStatus;
    persist();
    render();
    showToast(question.status === 'published' ? 'Questão publicada e disponível para avaliações.' : question.status === 'rejected' ? 'Questão marcada como rejeitada.' : 'Questão reaberta como rascunho.');
  }
  if (action === 'toggle-assessment') {
    const assessment = state.assessments.find((item) => item.id === buttonElement.dataset.assessmentId);
    if (!assessment) return;
    assessment.status = assessment.status === 'published' ? 'draft' : 'published';
    persist();
    render();
    showToast(assessment.status === 'published' ? 'Avaliação publicada.' : 'Avaliação despublicada.');
  }
  if (action === 'preview-assessment') navigate(`/avaliacao/${buttonElement.dataset.assessmentId}`);
  if (action === 'focus-classroom-form') document.querySelector('#classroom-name')?.focus();
  if (action === 'remove-classroom') {
    showModal({
      title: 'Remover turma local?',
      message: 'A turma e sua contagem fictícia serão removidas deste navegador.',
      confirmLabel: 'Remover turma',
      confirmAction: 'confirm-remove-classroom',
      confirmStyle: 'danger',
      extraData: `data-classroom-id="${buttonElement.dataset.classroomId}"`,
    });
  }
  if (action === 'confirm-remove-classroom') {
    state.classrooms = state.classrooms.filter((item) => item.id !== buttonElement.dataset.classroomId);
    persist();
    closeModal();
    render();
    showToast('Turma removida deste navegador.');
  }
  if (action === 'open-reset-modal') {
    showModal({
      title: 'Limpar dados locais?',
      message: 'O progresso, as tentativas, as questões criadas, as avaliações e as turmas serão reiniciados.',
      confirmLabel: 'Limpar dados',
      confirmAction: 'reset-demo',
      confirmStyle: 'danger',
    });
  }
  if (action === 'reset-demo') {
    const fresh = createInitialState();
    Object.keys(state).forEach((key) => delete state[key]);
    Object.assign(state, fresh);
    try { globalThis.localStorage?.removeItem(STORAGE_KEY); } catch { /* local storage may be disabled */ }
    persist();
    closeModal();
    navigate('/inicio');
    showToast('Dados de demonstração reiniciados.');
  }
}

function setFormError(form, message) {
  const error = form.querySelector('[role="alert"]');
  if (!error) return;
  error.textContent = message;
  error.hidden = !message;
  if (message) error.focus?.();
}

function handleQuestionForm(form) {
  const values = new FormData(form);
  try {
    const draft = createQuestionDraft({
      prompt: values.get('prompt'),
      choices: [0, 1, 2, 3].map((index) => values.get(`choice-${index}`)),
      correctIndex: Number(values.get('correctIndex')),
      explanation: values.get('explanation'),
      topicId: values.get('topicId'),
    });
    state.customQuestions.push({ id: createId('questao'), ...draft });
    persist();
    navigate('/questoes');
    showToast('Rascunho criado. Revise antes de publicar.');
  } catch (error) {
    setFormError(form, error.message);
  }
}

function handleAssessmentForm(form) {
  const values = new FormData(form);
  const title = String(values.get('title') ?? '').trim();
  const description = String(values.get('description') ?? '').trim();
  const questionIds = values.getAll('questionIds').map(String);
  const durationMinutes = Number(values.get('durationMinutes'));
  const error = title.length < 4 ? 'Informe um título com pelo menos 4 caracteres.'
    : description.length < 8 ? 'Escreva instruções para a avaliação.'
      : questionIds.length < 2 ? 'Selecione pelo menos duas questões publicadas.'
        : !Number.isInteger(durationMinutes) || durationMinutes < 1 || durationMinutes > 180 ? 'Escolha um tempo entre 1 e 180 minutos.'
          : '';
  if (error) return setFormError(form, error);
  const questions = getQuestions(state).filter((question) => questionIds.includes(question.id) && question.status === 'published');
  if (questions.length < 2) return setFormError(form, 'As questões selecionadas precisam estar publicadas.');
  state.assessments.push({
    id: createId('avaliacao'),
    title,
    description,
    durationMinutes,
    questionIds: questions.map((question) => question.id),
    questionSnapshots: questions.map((question) => ({ ...question, choices: [...question.choices] })),
    status: values.has('publishNow') ? 'published' : 'draft',
    feedbackMode: 'immediate',
    createdAt: new Date().toISOString(),
  });
  persist();
  navigate('/avaliacoes');
  showToast(values.has('publishNow') ? 'Avaliação criada e publicada.' : 'Avaliação salva como rascunho.');
}

function handleClassroomForm(form) {
  const values = new FormData(form);
  const name = String(values.get('name') ?? '').trim();
  const subject = String(values.get('subject') ?? '').trim();
  const learners = Number(values.get('learners'));
  const error = name.length < 3 ? 'Informe um nome com pelo menos 3 caracteres.'
    : subject.length < 2 ? 'Informe a matéria da turma.'
      : !Number.isInteger(learners) || learners < 0 || learners > 200 ? 'Informe um número entre 0 e 200.'
        : '';
  if (error) return setFormError(form, error);
  state.classrooms.push({ id: createId('turma'), name, subject, learners });
  persist();
  render();
  showToast('Turma de demonstração adicionada.');
}

document.addEventListener('click', (event) => {
  const target = event.target instanceof Element ? event.target.closest('[data-action]') : null;
  if (target?.classList.contains('modal-backdrop') && event.target !== target) return;
  if (target) handleAction(target);
});

document.addEventListener('submit', (event) => {
  const form = event.target;
  if (!(form instanceof HTMLFormElement)) return;
  if (form.id === 'search-form') {
    event.preventDefault();
    const query = String(new FormData(form).get('q') ?? '').trim();
    if (query) navigate(`/buscar?q=${encodeURIComponent(query)}`);
  }
  if (form.id === 'question-form') {
    event.preventDefault();
    handleQuestionForm(form);
  }
  if (form.id === 'assessment-form') {
    event.preventDefault();
    handleAssessmentForm(form);
  }
  if (form.id === 'classroom-form') {
    event.preventDefault();
    handleClassroomForm(form);
  }
});

document.addEventListener('change', (event) => {
  const target = event.target;
  if (target === roleSelect) {
    state.role = target.value;
    persist();
    navigate('/inicio');
    showToast(`Experiência de ${ROLE_LABELS[state.role].toLocaleLowerCase('pt-BR')} selecionada.`);
  }
  if (target instanceof HTMLSelectElement && target.id === 'question-filter') {
    document.querySelectorAll('.bank-question').forEach((row) => {
      row.hidden = target.value !== 'all' && row.dataset.questionStatus !== target.value;
    });
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && modalRoot.firstElementChild) closeModal();
});

window.addEventListener('hashchange', render);
render();
