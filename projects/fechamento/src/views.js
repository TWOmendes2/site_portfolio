import { ROLE_LABELS, SAMPLE_ASSESSMENTS, SAMPLE_QUESTIONS, TOPICS } from './data.js';
import { getEligibleTopicIds } from './domain.js';
import { getAssessments, getQuestions } from './store.js';

export function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]);
}

export function button(label, action, style = 'primary', extra = '') {
  return `<button class="button button-${style}" type="button" data-action="${escapeHtml(action)}" ${extra}>${label}</button>`;
}

export function link(label, route, style = 'primary', extra = '') {
  return `<a class="button button-${style}" href="#${escapeHtml(route)}" ${extra}>${label}</a>`;
}

export function pageHeader(eyebrow, title, description, actions = '') {
  return `<header class="page-heading"><div><span class="eyebrow eyebrow-green">${escapeHtml(eyebrow)}</span><h1>${escapeHtml(title)}</h1><p>${escapeHtml(description)}</p></div>${actions ? `<div class="page-actions">${actions}</div>` : ''}</header>`;
}

export function badge(label, kind = '') {
  return `<span class="pill ${kind ? `pill-${escapeHtml(kind)}` : ''}">${escapeHtml(label)}</span>`;
}

export function progressBar(value, max, label) {
  return `<progress class="progress-meter" max="${Math.max(1, Number(max) || 1)}" value="${Math.max(0, Number(value) || 0)}" aria-label="${escapeHtml(label)}">${Math.max(0, Number(value) || 0)} de ${Math.max(1, Number(max) || 1)}</progress>`;
}

function getTopicStatus(topic, completedIds, eligibleIds) {
  if (completedIds.includes(topic.id)) return { key: 'complete', label: 'Concluído' };
  if (eligibleIds.includes(topic.id)) return { key: 'available', label: 'Disponível' };
  return { key: 'locked', label: 'Aguardando pré-requisito' };
}

function assessmentQuestions(state, assessment) {
  if (assessment.questionSnapshots?.length) return assessment.questionSnapshots;
  return getQuestions(state).filter((question) => assessment.questionIds.includes(question.id));
}

function attemptQuestions(state, attempt) {
  if (attempt.questionSnapshots?.length) return attempt.questionSnapshots;
  return attempt.questionIds.map((id) => getQuestions(state).find((question) => question.id === id)).filter(Boolean);
}

function topicRows(state, { compact = false } = {}) {
  const eligibleIds = getEligibleTopicIds(TOPICS, state.completedTopicIds);
  return TOPICS.map((topic, index) => {
    const status = getTopicStatus(topic, state.completedTopicIds, eligibleIds);
    const isLinked = status.key !== 'locked';
    const content = `<span class="topic-step-number">${String(index + 1).padStart(2, '0')}</span><span class="topic-row-copy"><strong>${escapeHtml(topic.title)}</strong><small>${escapeHtml(topic.summary)}</small></span><span class="topic-row-meta">${escapeHtml(topic.duration)}${badge(status.label, status.key === 'complete' ? 'green' : status.key === 'available' ? 'amber' : '')}</span>`;
    return `<li class="topic-row ${status.key}">${isLinked ? `<a href="#/aula/${escapeHtml(topic.id)}" aria-label="Abrir ${escapeHtml(topic.title)}">${content}</a>` : `<div aria-label="${escapeHtml(topic.title)} bloqueado">${content}</div>`}</li>`;
  }).join('');
}

export function renderStudentHome(state) {
  const completed = state.completedTopicIds.length;
  const eligibleIds = getEligibleTopicIds(TOPICS, state.completedTopicIds);
  const nextId = eligibleIds[0];
  const next = TOPICS.find((topic) => topic.id === nextId) ?? TOPICS[TOPICS.length - 1];
  const latestAttempt = [...state.attempts].sort((a, b) => b.submittedAt.localeCompare(a.submittedAt))[0];

  const topicList = TOPICS.map((topic) => {
    const status = getTopicStatus(topic, state.completedTopicIds, eligibleIds);
    const content = `<span class="home-topic-number">${String(topic.order).padStart(2, '0')}</span><span class="home-topic-title">${escapeHtml(topic.shortTitle)}</span><span class="home-topic-status">${escapeHtml(status.label)}</span>`;
    const item = status.key === 'locked' ? `<span>${content}</span>` : `<a href="#/aula/${escapeHtml(topic.id)}">${content}</a>`;
    return `<li class="home-topic ${status.key}">${item}</li>`;
  }).join('');

  return `${pageHeader('SEU PERCURSO', 'Continue de onde parou.', 'Um passo de cada vez. Veja o próximo tópico, entenda o percurso e escolha como seguir.', link('Ver trilha completa', '/trilha/fundamentos', 'secondary'))}
    <section class="student-home-layout" aria-label="Resumo da aprendizagem">
      <article class="learning-focus">
        <div class="learning-focus-top"><span class="eyebrow">TRILHA 01 · FUNDAMENTOS</span>${badge(nextId ? 'EM ANDAMENTO' : 'CONCLUÍDA', 'green')}</div>
        <div class="learning-focus-body">
          <div class="learning-focus-copy"><span class="learning-focus-kicker">${nextId ? 'PRÓXIMO TÓPICO' : 'PERCURSO CONCLUÍDO'}</span><h2>${nextId ? escapeHtml(next.title) : 'Você concluiu esta trilha.'}</h2><p>${nextId ? escapeHtml(next.summary) : 'Você pode revisar o percurso ou escolher outra trilha.'}</p><div class="learning-focus-actions">${link(nextId ? 'Continuar aprendendo' : 'Revisar trilha', nextId ? `/aula/${next.id}` : '/trilha/fundamentos', 'primary')}<span>${escapeHtml(next.duration)} de estudo</span></div></div>
          <div class="learning-progress" aria-label="${completed} de ${TOPICS.length} tópicos concluídos"><span class="learning-progress-label">PROGRESSO</span><strong>${String(completed).padStart(2, '0')}<span> / ${String(TOPICS.length).padStart(2, '0')}</span></strong>${progressBar(completed, TOPICS.length, `${completed} de ${TOPICS.length} tópicos concluídos`)}<small>tópicos concluídos</small></div>
        </div>
      </article>
      <section class="home-roadmap" aria-labelledby="home-roadmap-title"><div class="home-roadmap-heading"><span class="eyebrow">MAPA DA TRILHA</span><a class="inline-link" href="#/trilha/fundamentos">Abrir mapa <span aria-hidden="true">→</span></a></div><h2 id="home-roadmap-title">Fundamentos de programação</h2><p>As etapas liberam conforme você conclui os pré-requisitos.</p><ol class="home-topic-list">${topicList}</ol></section>
    </section>
    <section class="home-bottom-grid" aria-label="Outras atividades">
      <article class="home-practice"><span class="eyebrow">PRÁTICA RECOMENDADA · 8 MIN</span><h2>Diagnóstico da trilha</h2><p>Confira sua compreensão com questões sobre lógica, coleções e dependências.</p>${link('Ver avaliação', '/avaliacao/diagnostic', 'secondary')}</article>
      <div class="home-history"><div><span class="eyebrow">AVALIAÇÕES ENVIADAS</span><strong>${state.attempts.length}</strong></div><div><span class="eyebrow">ÚLTIMO RESULTADO</span><strong>${latestAttempt ? `${latestAttempt.result.percentage}%` : '—'}</strong><small>${latestAttempt ? escapeHtml(latestAttempt.title) : 'Ainda não há tentativas.'}</small></div><a class="inline-link" href="#/evolucao">Acompanhar evolução <span aria-hidden="true">→</span></a></div>
    </section>`;
}

export function renderRoadmaps(state) {
  const completed = state.completedTopicIds.length;
  return `${pageHeader('APRENDIZAGEM', 'Trilhas', 'Percursos curtos conectam conceitos, prática e avaliações.')}
    <section class="grid grid-two roadmap-list">
      <article class="card roadmap-card-main"><div class="roadmap-card-top"><div class="roadmap-mark" aria-hidden="true">01</div>${badge('Em andamento', 'green')}</div><span class="eyebrow">PROGRAMAÇÃO · INICIANTE</span><h2>Fundamentos de programação</h2><p>Da lógica e tomada de decisão até estruturas e relações de dependência.</p><div class="roadmap-metrics"><span>${TOPICS.length} tópicos</span><span>•</span><span>aprox. 65 min</span><span>•</span><span>${completed} concluídos</span></div>${progressBar(completed, TOPICS.length, `${completed} de ${TOPICS.length} tópicos concluídos`)}<div class="roadmap-card-actions">${link('Abrir trilha', '/trilha/fundamentos', 'primary')}${link('Retomar aula', `/aula/${getEligibleTopicIds(TOPICS, state.completedTopicIds)[0] ?? TOPICS.at(-1).id}`, 'secondary')}</div></article>
      <article class="card roadmap-side-card"><span class="eyebrow">COMO FUNCIONA</span><h2>Uma ordem que faz sentido</h2><p>Os tópicos aparecem com pré-requisitos explícitos. Um conteúdo bloqueado só é liberado quando os conceitos anteriores estão concluídos.</p><ul class="check-list"><li>Conteúdo dividido em etapas curtas</li><li>Progresso salvo no navegador</li><li>Recomendação com motivo explicado</li></ul><div class="roadmap-side-rule"><span class="rule-dot"></span><span>Sem ciclo de dependências</span></div></article>
    </section>
    <section class="card roadmap-outline"><div class="card-heading"><div><h2>Estrutura curricular</h2><p>Selecione um tópico liberado para abrir sua aula.</p></div>${badge(`${completed}/${TOPICS.length} concluídos`, 'outline')}</div><ol class="topic-list">${topicRows(state)}</ol></section>`;
}

export function renderRoadmapDetail(state) {
  const completed = state.completedTopicIds.length;
  return `${pageHeader('TRILHA · FUNDAMENTOS', 'Fundamentos de programação', 'Entenda o percurso completo e como cada tópico se conecta.', link('Voltar às trilhas', '/trilhas', 'secondary'))}
    <section class="grid grid-three roadmap-summary-stats"><article class="card stat-card"><span class="stat-label">Tópicos</span><div class="stat-value">${TOPICS.length}</div><div class="stat-note">com pré-requisitos identificados</div></article><article class="card stat-card"><span class="stat-label">Seu progresso</span><div class="stat-value">${completed}/${TOPICS.length}</div><div class="stat-note">salvo neste navegador</div></article><article class="card stat-card"><span class="stat-label">Tempo estimado</span><div class="stat-value">65<span class="stat-unit"> min</span></div><div class="stat-note">estudo e prática</div></article></section>
    <section class="card roadmap-outline"><div class="card-heading"><div><h2>Mapa de tópicos</h2><p>O próximo tópico é calculado a partir do que você já concluiu.</p></div>${badge('Trilha publicada', 'green')}</div><ol class="topic-list">${topicRows(state)}</ol></section>
    <p class="info-line"><span class="info-icon" aria-hidden="true">i</span> A ordem respeita dependências: lógica → vetores → grafos. Se uma dependência formar ciclo, a trilha precisa ser corrigida antes da publicação.</p>`;
}

export function renderLesson(state, topicId) {
  const topic = TOPICS.find((item) => item.id === topicId);
  if (!topic) return renderNotFound();
  const isDone = state.completedTopicIds.includes(topic.id);
  const isAvailable = getEligibleTopicIds(TOPICS, state.completedTopicIds).includes(topic.id) || isDone;
  const lesson = topic.lessons[0];
  if (!isAvailable) {
    return `${pageHeader('TÓPICO BLOQUEADO', topic.title, 'Este tópico depende da conclusão de etapas anteriores.', link('Ver trilha', '/trilha/fundamentos', 'secondary'))}<article class="card empty-state"><strong>Conclua os pré-requisitos para abrir esta aula.</strong><p>O percurso mostra qual tópico precisa ser concluído antes desta etapa.</p>${link('Abrir mapa de tópicos', '/trilha/fundamentos', 'primary')}</article>`;
  }
  const previous = TOPICS.find((item) => item.order === topic.order - 1);
  const next = TOPICS.find((item) => item.order === topic.order + 1);
  return `${pageHeader(`TÓPICO ${String(topic.order).padStart(2, '0')} · ${escapeHtml(topic.duration)}`, topic.title, topic.summary, link('Voltar ao mapa', '/trilha/fundamentos', 'secondary'))}
    <div class="lesson-layout"><article class="card lesson-content"><div class="lesson-intro"><span class="eyebrow">${escapeHtml(lesson.eyebrow)}</span><h2>${escapeHtml(lesson.title)}</h2></div>${lesson.paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join('')}<section class="lesson-example"><span class="eyebrow">EXEMPLO GUIADO</span><h3>${escapeHtml(lesson.exampleTitle)}</h3><p>${escapeHtml(lesson.example)}</p></section><section class="reflection-card"><span class="eyebrow">PARA CONFERIR</span><p>${escapeHtml(lesson.check)}</p></section><div class="lesson-footer">${previous ? link(`← ${escapeHtml(previous.shortTitle)}`, `/aula/${previous.id}`, 'quiet') : '<span></span>'}${isDone ? badge('Aula concluída', 'green') : button('Marcar aula como concluída', 'complete-topic', 'primary', `data-topic-id="${escapeHtml(topic.id)}"`)}${next ? link(`${escapeHtml(next.shortTitle)} →`, `/aula/${next.id}`, 'quiet') : ''}</div></article>
      <aside class="lesson-aside"><article class="card lesson-aside-card"><span class="eyebrow">NESTA TRILHA</span><ol class="lesson-side-list">${TOPICS.map((item) => `<li class="${item.id === topic.id ? 'current' : state.completedTopicIds.includes(item.id) ? 'complete' : ''}"><a href="#/aula/${escapeHtml(item.id)}"><span>${String(item.order).padStart(2, '0')}</span>${escapeHtml(item.shortTitle)}</a></li>`).join('')}</ol></article><article class="card lesson-aside-card"><span class="eyebrow">APRENDIZAGEM</span><p class="small muted">O progresso é seu e pode ser reiniciado nas preferências deste protótipo.</p><a class="inline-link" href="#/evolucao">Ver minha evolução →</a></article></aside></div>`;
}

export function renderAssessments(state) {
  const assessments = getAssessments(state).filter((assessment) => assessment.status === 'published');
  return `${pageHeader('PRÁTICA E VERIFICAÇÃO', 'Avaliações', 'Responda, envie e confira o resultado da sua tentativa.')}
    <section class="grid grid-two assessment-list">${assessments.map((assessment) => {
      const attempts = state.attempts.filter((attempt) => attempt.assessmentId === assessment.id);
      return `<article class="card assessment-card"><div class="card-heading"><div><span class="eyebrow">FUNDAMENTOS DE PROGRAMAÇÃO</span><h2>${escapeHtml(assessment.title)}</h2></div>${badge(`${assessment.durationMinutes} min`, 'outline')}</div><p>${escapeHtml(assessment.description)}</p><div class="assessment-meta"><span>${assessment.questionIds.length} questões</span><span>•</span><span>feedback ao enviar</span></div><div class="assessment-card-footer">${attempts.length ? badge(`${attempts.length} tentativa(s)`, 'green') : badge('Ainda não realizada', 'outline')}${link('Ver detalhes', `/avaliacao/${escapeHtml(assessment.id)}`, 'secondary')}</div></article>`;
    }).join('') || `<article class="card empty-state"><strong>Nenhuma avaliação publicada.</strong><p>Quando uma avaliação estiver disponível, ela aparecerá aqui.</p></article>`}</section>
    <p class="info-line"><span class="info-icon" aria-hidden="true">i</span> As questões deste protótipo são exemplos autorais. O gabarito só aparece depois do envio.</p>`;
}

export function renderAssessmentDetails(state, assessmentId) {
  const assessment = getAssessments(state).find((item) => item.id === assessmentId);
  if (!assessment || (state.role === 'student' && assessment.status !== 'published')) return renderNotFound();
  const attempts = state.attempts.filter((attempt) => attempt.assessmentId === assessment.id);
  const questions = assessmentQuestions(state, assessment);
  return `${pageHeader('AVALIAÇÃO', assessment.title, assessment.description, link('Voltar às avaliações', '/avaliacoes', 'secondary'))}
    <div class="detail-layout"><article class="card assessment-instructions"><span class="eyebrow">ANTES DE COMEÇAR</span><h2>Uma tentativa para organizar suas ideias</h2><p>Você pode voltar entre as questões antes do envio. O resultado é calculado depois que confirmar a entrega.</p><ul class="check-list"><li>${questions.length} questões de múltipla escolha</li><li>Tempo sugerido: ${assessment.durationMinutes} minutos</li><li>Explicações liberadas após o envio</li><li>Respostas ficam guardadas neste navegador</li></ul>${link('Começar avaliação', `/avaliacao/${escapeHtml(assessment.id)}/tentar`, 'primary')}</article>
      <aside class="stack"><article class="card"><span class="eyebrow">HISTÓRICO PESSOAL</span><div class="detail-number">${attempts.length}</div><p class="muted small">tentativas enviadas</p>${attempts.length ? link('Ver último resultado', `/resultado/${escapeHtml(attempts.at(-1).id)}`, 'secondary') : '<span class="small muted">Nenhuma tentativa registrada.</span>'}</article><article class="card assessment-integrity"><span class="eyebrow">TRANSPARÊNCIA</span><p>Esta avaliação guarda uma cópia local das respostas e usa o mesmo conjunto de questões durante a tentativa.</p></article></aside></div>`;
}

export function renderAssessmentAttempt(state, assessmentId) {
  const attempt = state.currentAttempt;
  const assessment = getAssessments(state).find((item) => item.id === assessmentId);
  if (!assessment || !attempt || attempt.assessmentId !== assessmentId) return renderNotFound();
  const questions = attemptQuestions(state, attempt);
  const index = Math.min(Math.max(0, attempt.currentIndex), questions.length - 1);
  const question = questions[index];
  if (!question) return renderNotFound();
  const selected = attempt.answers[question.id];

  return `${pageHeader('AVALIAÇÃO EM ANDAMENTO', assessment.title, `Questão ${index + 1} de ${questions.length}. Você pode revisar antes de enviar.`)}
    <section class="assessment-run-layout"><article class="card question-card"><div class="question-card-top"><span class="eyebrow">QUESTÃO ${String(index + 1).padStart(2, '0')}</span>${badge(`${assessment.durationMinutes} min sugeridos`, 'outline')}</div><div class="question-progress-label"><span>Progresso da avaliação</span><strong>${index + 1}/${questions.length}</strong></div>${progressBar(index + 1, questions.length, `Questão ${index + 1} de ${questions.length}`)}<h2 tabindex="-1">${escapeHtml(question.prompt)}</h2><div class="answer-options" role="group" aria-label="Alternativas da questão ${index + 1}">${question.choices.map((choice, choiceIndex) => `<button type="button" class="answer-option ${selected === choiceIndex ? 'selected' : ''}" data-action="answer" data-question-id="${escapeHtml(question.id)}" data-choice-index="${choiceIndex}" aria-pressed="${selected === choiceIndex}"><span class="answer-letter">${String.fromCharCode(65 + choiceIndex)}</span><span>${escapeHtml(choice)}</span></button>`).join('')}</div><div class="attempt-navigation">${button('← Anterior', 'attempt-prev', 'secondary', index === 0 ? 'disabled' : '')}<span class="muted small">As respostas são salvas localmente</span>${index < questions.length - 1 ? button('Próxima →', 'attempt-next', 'primary') : button('Revisar e enviar', 'open-submit-modal', 'primary')}</div></article>
      <aside class="card question-map-card"><div class="card-heading"><div><h2>Questões</h2><p>Selecione uma para revisar.</p></div></div><div class="question-number-grid">${questions.map((item, itemIndex) => `<button type="button" class="question-number ${itemIndex === index ? 'current' : ''} ${Number.isInteger(attempt.answers[item.id]) ? 'answered' : ''}" data-action="go-to-question" data-question-index="${itemIndex}" aria-label="Ir para questão ${itemIndex + 1}${Number.isInteger(attempt.answers[item.id]) ? ', respondida' : ', sem resposta'}" aria-current="${itemIndex === index ? 'step' : 'false'}">${itemIndex + 1}</button>`).join('')}</div><div class="question-map-legend"><span><i class="legend-dot answered"></i>Respondida</span><span><i class="legend-dot"></i>Em branco</span></div>${button('Enviar avaliação', 'open-submit-modal', 'secondary full-width')}</aside></section>`;
}

export function renderAttemptResult(state, attemptId) {
  const attempt = state.attempts.find((item) => item.id === attemptId);
  if (!attempt) return renderNotFound();
  const questions = attemptQuestions(state, attempt);
  const result = attempt.result;
  return `${pageHeader('RESULTADO DA TENTATIVA', attempt.title, `Enviada em ${new Date(attempt.submittedAt).toLocaleString('pt-BR', { dateStyle: 'medium', timeStyle: 'short' })}.`)}
    <section class="result-overview"><article class="card result-score-card"><span class="eyebrow">SEU RESULTADO</span><div class="result-score">${result.percentage}<span>%</span></div><p>${result.correct} de ${result.total} respostas corretas</p>${progressBar(result.correct, result.total, `${result.correct} de ${result.total} respostas corretas`)}<div class="result-score-actions">${link('Voltar às avaliações', '/avaliacoes', 'primary')}${link('Revisar trilha', '/trilha/fundamentos', 'secondary')}</div></article><article class="card result-note-card"><span class="eyebrow">PRÓXIMA AÇÃO</span><h2>Use o resultado como ponto de partida</h2><p>A avaliação indica assuntos que podem merecer revisão. Ela não substitui outras evidências de aprendizagem.</p>${link('Ver minha evolução', '/evolucao', 'quiet')}</article></section>
    <section class="stack result-breakdown"><div class="card-heading"><div><h2 class="section-title">Correção comentada</h2><p class="muted small">As explicações são exibidas depois do envio.</p></div></div>${result.breakdown.map((item, index) => {
      const question = questions.find((entry) => entry.id === item.questionId);
      if (!question) return '';
      const chosen = Number.isInteger(item.selectedIndex) ? question.choices[item.selectedIndex] : 'Sem resposta';
      return `<article class="card result-question ${item.isCorrect ? 'correct' : 'incorrect'}"><div class="result-question-heading"><span class="eyebrow">QUESTÃO ${String(index + 1).padStart(2, '0')}</span>${badge(item.isCorrect ? 'Correta' : 'Revisar', item.isCorrect ? 'green' : 'amber')}</div><h3>${escapeHtml(question.prompt)}</h3><p class="result-answer"><strong>Sua resposta:</strong> ${escapeHtml(chosen ?? 'Resposta inválida')}</p>${!item.isCorrect ? `<p class="result-answer"><strong>Resposta indicada:</strong> ${escapeHtml(question.choices[question.correctIndex])}</p>` : ''}<p class="result-explanation">${escapeHtml(question.explanation)}</p></article>`;
    }).join('')}</section>`;
}

export function renderProgress(state) {
  const completed = state.completedTopicIds.length;
  const totalQuestions = state.attempts.reduce((sum, attempt) => sum + attempt.result.total, 0);
  const correctAnswers = state.attempts.reduce((sum, attempt) => sum + attempt.result.correct, 0);
  const average = totalQuestions ? Math.round((correctAnswers / totalQuestions) * 100) : 0;
  return `${pageHeader('ACOMPANHAMENTO PESSOAL', 'Minha evolução', 'Veja o que você concluiu e retome uma etapa quando quiser.')}
    <section class="grid grid-three progress-summary"><article class="card stat-card"><span class="stat-label">Progresso da trilha</span><div class="stat-value">${Math.round((completed / TOPICS.length) * 100)}%</div><div class="stat-note">${completed} de ${TOPICS.length} tópicos concluídos</div>${progressBar(completed, TOPICS.length, `${completed} de ${TOPICS.length} tópicos concluídos`)}</article><article class="card stat-card"><span class="stat-label">Questões respondidas</span><div class="stat-value">${totalQuestions}</div><div class="stat-note">em ${state.attempts.length} tentativas</div></article><article class="card stat-card"><span class="stat-label">Taxa de acerto</span><div class="stat-value">${state.attempts.length ? `${average}%` : '—'}</div><div class="stat-note">considerando as tentativas enviadas</div></article></section>
    <section class="grid grid-two progress-detail-grid"><article class="card"><div class="card-heading"><div><h2>Tópicos do percurso</h2><p>Estado e próxima etapa disponível.</p></div></div><ol class="topic-list compact-topic-list-full">${topicRows(state)}</ol></article><article class="card"><div class="card-heading"><div><h2>Histórico de avaliações</h2><p>As tentativas ficam neste navegador.</p></div></div>${state.attempts.length ? `<ul class="list">${[...state.attempts].reverse().map((attempt) => `<li class="list-row"><div><strong>${escapeHtml(attempt.title)}</strong><div class="small muted">${new Date(attempt.submittedAt).toLocaleDateString('pt-BR')}</div></div><div class="row">${badge(`${attempt.result.percentage}%`, attempt.result.percentage >= 60 ? 'green' : 'amber')}${link('Abrir', `/resultado/${escapeHtml(attempt.id)}`, 'quiet', 'aria-label="Abrir resultado"')}</div></li>`).join('')}</ul>` : `<div class="empty-state"><strong>Seu histórico começa com a primeira avaliação.</strong><p>As tentativas enviadas aparecerão aqui com resultado e data.</p>${link('Ver avaliações', '/avaliacoes', 'secondary')}</div>`}</article></section>`;
}

export function renderStaffHome(state) {
  const questions = getQuestions(state);
  const assessments = getAssessments(state);
  const pending = questions.filter((question) => question.status === 'draft').length;
  const published = assessments.filter((assessment) => assessment.status === 'published').length;
  const attempts = state.attempts.length;
  return `${pageHeader('ESPAÇO DE ENSINO', 'Visão geral', 'Organize conteúdo, avaliações e acompanhamento pedagógico.', link('Abrir questões', '/questoes/nova', 'primary'))}
    <section class="grid grid-four overview-stats"><article class="card stat-card"><span class="stat-label">Questões no banco</span><div class="stat-value">${questions.length}</div><div class="stat-note">${questions.filter((question) => question.status === 'published').length} publicadas</div></article><article class="card stat-card"><span class="stat-label">Aguardando revisão</span><div class="stat-value">${pending}</div><div class="stat-note">rascunhos precisam de decisão</div></article><article class="card stat-card"><span class="stat-label">Avaliações disponíveis</span><div class="stat-value">${published}</div><div class="stat-note">publicadas no protótipo</div></article><article class="card stat-card"><span class="stat-label">Tentativas enviadas</span><div class="stat-value">${attempts}</div><div class="stat-note">dados locais de demonstração</div></article></section>
    <section class="grid grid-two staff-home-grid"><article class="card"><div class="card-heading"><div><h2>Revisão editorial</h2><p>Questões passam por revisão humana antes da publicação.</p></div>${badge(`${pending} pendentes`, pending ? 'amber' : 'green')}</div>${pending ? `<ul class="list">${questions.filter((question) => question.status === 'draft').slice(0, 3).map((question) => `<li class="list-row"><div><strong>${escapeHtml(question.prompt)}</strong><div class="small muted">${escapeHtml(TOPICS.find((topic) => topic.id === question.topicId)?.shortTitle ?? 'Sem tópico')}</div></div>${link('Revisar', '/questoes', 'quiet')}</li>`).join('')}</ul>` : `<div class="empty-state"><strong>Fila de revisão vazia.</strong><p>Novas questões podem ser criadas como rascunho.</p>${link('Criar uma questão', '/questoes/nova', 'secondary')}</div>`}</article><article class="card"><div class="card-heading"><div><h2>Turmas</h2><p>Visão de demonstração, sem contas de alunos reais.</p></div>${link('Gerenciar', '/turmas', 'quiet')}</div><div class="classroom-mini-list">${state.classrooms.map((classroom) => `<div class="classroom-mini"><span class="classroom-mini-mark">${escapeHtml(classroom.name.slice(-1))}</span><div><strong>${escapeHtml(classroom.name)}</strong><small>${escapeHtml(classroom.subject)} · ${classroom.learners} estudantes</small></div></div>`).join('')}</div></article></section>
    <section class="card staff-quick-actions"><div class="card-heading"><div><h2>Ações de autoria</h2><p>Comece por uma tarefa pequena e publique quando estiver pronta.</p></div></div><div class="quick-action-grid"><a href="#/questoes/nova"><span class="quick-action-number">01</span><strong>Criar questão</strong><small>Salvar um rascunho revisável</small></a><a href="#/avaliacoes/nova"><span class="quick-action-number">02</span><strong>Montar avaliação</strong><small>Escolher questões publicadas</small></a><a href="#/turmas"><span class="quick-action-number">03</span><strong>Organizar turma</strong><small>Manter dados fictícios no protótipo</small></a></div></section>`;
}

export function renderQuestions(state) {
  const questions = getQuestions(state);
  const drafts = questions.filter((question) => question.status === 'draft').length;
  return `${pageHeader('AUTORIA E REVISÃO', 'Banco de questões', 'Crie, revise e publique questões próprias para as avaliações.', link('Nova questão', '/questoes/nova', 'primary'))}
    <section class="grid grid-three question-stats"><article class="card stat-card"><span class="stat-label">Total no banco</span><div class="stat-value">${questions.length}</div><div class="stat-note">conteúdo original de demonstração</div></article><article class="card stat-card"><span class="stat-label">Publicadas</span><div class="stat-value">${questions.filter((question) => question.status === 'published').length}</div><div class="stat-note">disponíveis para compor avaliações</div></article><article class="card stat-card"><span class="stat-label">Rascunhos</span><div class="stat-value">${drafts}</div><div class="stat-note">requerem revisão humana</div></article></section>
    <section class="card question-bank"><div class="card-heading"><div><h2>Questões e status</h2><p>Publicar uma questão exige uma decisão explícita.</p></div><label class="filter-control"><span class="visually-hidden">Filtrar por status</span><select id="question-filter"><option value="all">Todos os status</option><option value="draft">Rascunho</option><option value="published">Publicada</option><option value="rejected">Rejeitada</option></select></label></div><div class="question-bank-list">${questions.map((question) => {
      const topic = TOPICS.find((item) => item.id === question.topicId);
      const statusKind = question.status === 'published' ? 'green' : question.status === 'rejected' ? 'danger' : 'amber';
      const statusText = question.status === 'published' ? 'Publicada' : question.status === 'rejected' ? 'Rejeitada' : 'Rascunho';
      return `<article class="bank-question" data-question-status="${escapeHtml(question.status)}"><div class="bank-question-main"><div class="bank-question-meta">${badge(statusText, statusKind)}<span>${escapeHtml(topic?.shortTitle ?? 'Sem tópico')}</span><span>${question.choices.length} alternativas</span></div><h3>${escapeHtml(question.prompt)}</h3><p>${escapeHtml(question.explanation)}</p></div><div class="bank-question-actions">${question.status === 'draft' ? `${button('Publicar', 'review-question', 'primary button-small', `data-question-id="${escapeHtml(question.id)}" data-next-status="published"`)}${button('Rejeitar', 'review-question', 'secondary button-small', `data-question-id="${escapeHtml(question.id)}" data-next-status="rejected"`)}` : question.status === 'rejected' ? button('Reabrir rascunho', 'review-question', 'secondary button-small', `data-question-id="${escapeHtml(question.id)}" data-next-status="draft"`) : badge('Pronta para uso', 'green')}</div></article>`;
    }).join('')}</div></section>`;
}

export function renderQuestionForm() {
  return `${pageHeader('AUTORIA', 'Nova questão', 'Crie um rascunho. A publicação acontece depois de revisar o conteúdo.', link('Voltar ao banco', '/questoes', 'secondary'))}
    <form id="question-form" class="card authoring-form form-grid" novalidate><div class="form-intro"><span class="eyebrow">QUESTÃO DE MÚLTIPLA ESCOLHA</span><h2>Conteúdo e resposta</h2><p>Escreva uma pergunta objetiva e uma explicação que ajude a pessoa a aprender.</p></div><div class="form-field"><label for="question-prompt">Enunciado</label><textarea id="question-prompt" name="prompt" required minlength="12" placeholder="Escreva a pergunta"></textarea><span class="form-help">Evite depender de imagens ou contexto que não está descrito.</span></div><div class="choices-form-grid">${[0, 1, 2, 3].map((index) => `<div class="form-field"><label for="choice-${index}">Alternativa ${String.fromCharCode(65 + index)}</label><input id="choice-${index}" name="choice-${index}" required placeholder="Escreva a alternativa"></div>`).join('')}</div><div class="grid grid-two"><div class="form-field"><label for="correct-index">Resposta correta</label><select id="correct-index" name="correctIndex" required>${[0, 1, 2, 3].map((index) => `<option value="${index}">Alternativa ${String.fromCharCode(65 + index)}</option>`).join('')}</select></div><div class="form-field"><label for="question-topic">Tópico da trilha</label><select id="question-topic" name="topicId" required>${TOPICS.map((topic) => `<option value="${topic.id}">${escapeHtml(topic.title)}</option>`).join('')}</select></div></div><div class="form-field"><label for="question-explanation">Explicação da resposta</label><textarea id="question-explanation" name="explanation" required minlength="8" placeholder="Explique por que a resposta está correta"></textarea></div><p id="question-form-error" class="form-error" role="alert" tabindex="-1" hidden></p><div class="form-actions">${link('Cancelar', '/questoes', 'secondary')}<button class="button button-primary" type="submit">Salvar como rascunho</button></div></form>`;
}

export function renderAssessmentStudio(state) {
  const assessments = getAssessments(state);
  return `${pageHeader('AVALIAÇÕES', 'Avaliações', 'Monte snapshots com questões publicadas e acompanhe tentativas.', link('Criar avaliação', '/avaliacoes/nova', 'primary'))}
    <section class="assessment-studio-list">${assessments.map((assessment) => `<article class="card assessment-studio-card"><div class="assessment-studio-info"><span class="eyebrow">${assessment.questionIds.length} QUESTÕES · ${assessment.durationMinutes} MIN</span><h2>${escapeHtml(assessment.title)}</h2><p>${escapeHtml(assessment.description)}</p></div><div class="assessment-studio-status">${badge(assessment.status === 'published' ? 'Publicada' : 'Rascunho', assessment.status === 'published' ? 'green' : 'amber')}${assessment.id === 'diagnostic' ? button('Prévia do aluno', 'preview-assessment', 'secondary button-small', `data-assessment-id="${escapeHtml(assessment.id)}"`) : button(assessment.status === 'published' ? 'Despublicar' : 'Publicar', 'toggle-assessment', 'secondary button-small', `data-assessment-id="${escapeHtml(assessment.id)}"`)}</div></article>`).join('')}</section>
    <section class="card assessment-rules-note"><span class="eyebrow">REGRA DE VERSÃO</span><p>A publicação do protótipo representa um snapshot local. Alterações futuras na questão não reescrevem uma tentativa enviada.</p></section>`;
}

export function renderAssessmentForm(state) {
  const availableQuestions = getQuestions(state).filter((question) => question.status === 'published');
  return `${pageHeader('AUTORIA', 'Montar avaliação', 'Escolha questões já publicadas e defina as instruções.', link('Voltar às avaliações', '/avaliacoes', 'secondary'))}
    <form id="assessment-form" class="card authoring-form form-grid" novalidate><div class="form-intro"><span class="eyebrow">NOVA PUBLICAÇÃO</span><h2>Configuração</h2><p>Selecione pelo menos duas questões publicadas.</p></div><div class="form-field"><label for="assessment-title">Título</label><input id="assessment-title" name="title" required minlength="4" placeholder="Ex.: Revisão de lógica"></div><div class="form-field"><label for="assessment-description">Instruções</label><textarea id="assessment-description" name="description" required placeholder="Explique o objetivo da avaliação"></textarea></div><div class="form-field short-field"><label for="assessment-duration">Tempo sugerido (minutos)</label><input id="assessment-duration" name="durationMinutes" type="number" min="1" max="180" value="10" required></div><fieldset class="question-picker"><legend>Questões incluídas</legend>${availableQuestions.length ? availableQuestions.map((question) => `<label class="question-picker-row"><input type="checkbox" name="questionIds" value="${escapeHtml(question.id)}"><span><strong>${escapeHtml(question.prompt)}</strong><small>${escapeHtml(TOPICS.find((topic) => topic.id === question.topicId)?.shortTitle ?? 'Geral')}</small></span></label>`).join('') : '<p class="muted small">Publique uma questão antes de montar uma avaliação.</p>'}</fieldset><label class="checkbox-row"><input type="checkbox" name="publishNow" checked><span>Publicar ao salvar</span></label><p id="assessment-form-error" class="form-error" role="alert" tabindex="-1" hidden></p><div class="form-actions">${link('Cancelar', '/avaliacoes', 'secondary')}<button class="button button-primary" type="submit" ${availableQuestions.length < 2 ? 'disabled' : ''}>Salvar avaliação</button></div></form>`;
}

export function renderClassrooms(state) {
  return `${pageHeader('ORGANIZAÇÃO', 'Turmas', 'Dados de demonstração. Não há matrícula ou conta de aluno real.', button('Adicionar turma', 'focus-classroom-form', 'primary'))}
    <section class="grid grid-two classroom-grid"><article class="card"><div class="card-heading"><div><h2>Turmas cadastradas</h2><p>O protótipo permite criar e remover turmas locais.</p></div>${badge(`${state.classrooms.length} turmas`, 'outline')}</div>${state.classrooms.length ? `<ul class="list">${state.classrooms.map((classroom) => `<li class="classroom-row"><span class="classroom-mini-mark">${escapeHtml(classroom.name.slice(-1))}</span><span class="classroom-row-copy"><strong>${escapeHtml(classroom.name)}</strong><small>${escapeHtml(classroom.subject)} · ${classroom.learners} estudantes</small></span>${button('Remover', 'remove-classroom', 'quiet button-small', `data-classroom-id="${escapeHtml(classroom.id)}" aria-label="Remover ${escapeHtml(classroom.name)}"`)}</li>`).join('')}</ul>` : '<div class="empty-state"><strong>Sem turmas cadastradas.</strong><p>Crie uma turma fictícia para testar a tela.</p></div>'}</article><form id="classroom-form" class="card form-grid" novalidate><div class="form-intro"><span class="eyebrow">NOVA TURMA</span><h2>Adicionar grupo</h2><p>Os dados são guardados somente neste navegador.</p></div><div class="form-field"><label for="classroom-name">Nome da turma</label><input id="classroom-name" name="name" required minlength="3" placeholder="Ex.: Fundamentos • Grupo C"></div><div class="form-field"><label for="classroom-subject">Matéria</label><input id="classroom-subject" name="subject" required placeholder="Ex.: Lógica de programação"></div><div class="form-field short-field"><label for="classroom-learners">Quantidade fictícia de estudantes</label><input id="classroom-learners" name="learners" type="number" min="0" max="200" value="0" required></div><p id="classroom-form-error" class="form-error" role="alert" tabindex="-1" hidden></p><button class="button button-primary" type="submit">Salvar turma local</button></form></section>`;
}

export function renderSearch(state, query) {
  const term = query.trim().toLocaleLowerCase('pt-BR');
  const topicHits = TOPICS.filter((topic) => `${topic.title} ${topic.summary}`.toLocaleLowerCase('pt-BR').includes(term));
  const assessmentHits = getAssessments(state).filter((assessment) => (state.role !== 'student' || assessment.status === 'published') && `${assessment.title} ${assessment.description}`.toLocaleLowerCase('pt-BR').includes(term));
  const questionHits = getQuestions(state).filter((question) => `${question.prompt} ${question.explanation}`.toLocaleLowerCase('pt-BR').includes(term));
  const result = (title, detail, route, kind) => `<a class="search-result" href="#${escapeHtml(route)}"><span class="search-result-kind">${escapeHtml(kind)}</span><span><strong>${escapeHtml(title)}</strong><small>${escapeHtml(detail)}</small></span><span aria-hidden="true">→</span></a>`;
  const total = topicHits.length + assessmentHits.length + questionHits.length;
  return `${pageHeader('BUSCA LOCAL', `Resultados para “${query}”`, `${total} resultado(s) encontrados no conteúdo de demonstração.`)}<section class="card search-results">${topicHits.map((topic) => result(topic.title, topic.summary, `/aula/${topic.id}`, 'Tópico')).join('')}${assessmentHits.map((assessment) => result(assessment.title, assessment.description, `/avaliacao/${assessment.id}`, 'Avaliação')).join('')}${questionHits.map((question) => result(question.prompt, question.explanation, '/questoes', 'Questão')).join('')}${total ? '' : '<div class="empty-state"><strong>Nenhum resultado.</strong><p>Tente buscar por lógica, vetores, grafo ou avaliação.</p></div>'}</section>`;
}

export function renderSettings(state) {
  const counts = {
    completed: state.completedTopicIds.length,
    attempts: state.attempts.length,
    questions: state.customQuestions.length,
    assessments: state.assessments.length,
    classrooms: state.classrooms.length,
  };
  return `${pageHeader('PREFERÊNCIAS LOCAIS', 'Configurações do protótipo', 'Controles de demonstração e armazenamento neste navegador.')}
    <section class="settings-grid"><article class="card"><span class="eyebrow">PAPEL DE DEMONSTRAÇÃO</span><h2>Alternar experiência</h2><p>Troque entre aluno, professor e coordenação para explorar os fluxos. Isso não representa autorização real.</p><div class="settings-role-actions">${Object.entries(ROLE_LABELS).map(([role, label]) => `<button class="button ${state.role === role ? 'button-primary' : 'button-secondary'}" type="button" data-action="set-role" data-role="${escapeHtml(role)}">${escapeHtml(label)}</button>`).join('')}</div></article><article class="card"><span class="eyebrow">DADOS NO NAVEGADOR</span><h2>O que está salvo</h2><ul class="settings-count-list"><li><span>Etapas concluídas</span><strong>${counts.completed}</strong></li><li><span>Tentativas enviadas</span><strong>${counts.attempts}</strong></li><li><span>Questões criadas</span><strong>${counts.questions}</strong></li><li><span>Avaliações criadas</span><strong>${counts.assessments}</strong></li><li><span>Turmas locais</span><strong>${counts.classrooms}</strong></li></ul></article><article class="card settings-reset-card"><span class="eyebrow">REINICIAR</span><h2>Limpar dados de demonstração</h2><p>Esta ação remove progresso, tentativas e itens criados neste navegador. O conteúdo inicial continua disponível.</p>${button('Limpar e reiniciar', 'open-reset-modal', 'danger')}</article><article class="card settings-about-card"><span class="eyebrow">ESTADO DO PROTÓTIPO</span><h2>Sem conexão externa</h2><p>O servidor atende apenas em localhost. Não há chamadas a banco, IA, autenticação ou arquivos remotos.</p>${badge('Dados fictícios', 'green')}</article></section>`;
}

export function renderActiveAttemptNotice(state) {
  const attempt = state.currentAttempt;
  if (!attempt) return renderNotFound();
  return `${pageHeader('AVALIAÇÃO EM ANDAMENTO', 'Retome sua tentativa antes de começar outra', 'Sua resposta parcial está salva neste navegador.', link('Retomar avaliação', `/avaliacao/${escapeHtml(attempt.assessmentId)}/tentar`, 'primary'))}<article class="card assessment-integrity"><span class="eyebrow">RESPOSTAS SALVAS</span><p>Ao voltar para a avaliação, você continuará na questão em que parou.</p></article>`;
}

export function renderNotFound() {
  return `${pageHeader('PÁGINA NÃO ENCONTRADA', 'Este caminho não existe', 'Volte à visão geral e escolha uma das páginas disponíveis.', link('Ir para o início', '/inicio', 'primary'))}`;
}

export function getAssessmentById(state, assessmentId) {
  return getAssessments(state).find((assessment) => assessment.id === assessmentId);
}

export function getQuestionById(state, questionId) {
  return getQuestions(state).find((question) => question.id === questionId);
}

export function getPublishedQuestionCount(state) {
  return getQuestions(state).filter((question) => question.status === 'published').length;
}

export function getSeedContentCounts() {
  return { topics: TOPICS.length, assessments: SAMPLE_ASSESSMENTS.length, questions: SAMPLE_QUESTIONS.length };
}
