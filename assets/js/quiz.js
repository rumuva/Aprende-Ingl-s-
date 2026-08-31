// quiz.js — motor de test accesible (Fase 3 del rediseño).
// Uso: Quiz('#selector', preguntas, { title: 'Test diagnóstico', id: 'modulo1' })
// Pregunta: { q: '...', options: ['..','..'], answer: 'A', audio: 'frase en inglés (opcional)' }
// Mantiene la API del motor original: window.Quiz(contenedor, preguntas).
(function () {
  'use strict';

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  const letter = i => String.fromCharCode(65 + i);

  // beep.wav como refuerzo sonoro al corregir (se resuelve respecto a quiz.js).
  let beepUrl = null;
  try {
    const tag = document.querySelector('script[src$="quiz.js"]');
    if (tag) beepUrl = new URL('../audio/beep.wav', tag.src).href;
  } catch (e) { beepUrl = null; }

  function playBeep() {
    if (!beepUrl) return;
    try {
      const audio = new Audio(beepUrl);
      audio.volume = 0.4;
      audio.play().catch(() => {});
    } catch (e) { /* sin sonido si el navegador lo impide */ }
  }

  window.Quiz = function (containerSelector, questions, opts) {
    const host = document.querySelector(containerSelector);
    if (!host || !Array.isArray(questions) || !questions.length) return null;
    opts = opts || {};

    const form = el('form', 'card');
    form.setAttribute('novalidate', '');
    form.appendChild(el('div', 'h2', opts.title || 'Test diagnóstico'));

    // Controles de audio: velocidad y parada (solo con soporte de TTS).
    const ttsOk = window.ttsSupported ? window.ttsSupported() : false;
    const controls = el('div', 'audio-controls');
    if (ttsOk) {
      const rateId = 'quiz-rate-' + (opts.id || '1');
      const rateLabel = el('label', null, 'Velocidad: ');
      rateLabel.setAttribute('for', rateId);
      const rate = document.createElement('select');
      rate.id = rateId;
      [['0.85', 'Lenta (0,85x)'], ['1', 'Normal (1x)'], ['1.15', 'Rápida (1,15x)']].forEach(pair => {
        const o = document.createElement('option');
        o.value = pair[0];
        o.textContent = pair[1];
        if (pair[0] === '1') o.selected = true;
        rate.appendChild(o);
      });
      rate.addEventListener('change', () => { if (window.setSpeechRate) window.setSpeechRate(rate.value); });
      rateLabel.appendChild(rate);
      controls.appendChild(rateLabel);

      const stop = el('button', 'button', 'Detener audio');
      stop.type = 'button';
      stop.addEventListener('click', () => { if (window.speakStop) window.speakStop(); });
      controls.appendChild(stop);
    } else {
      controls.appendChild(el('p', 'quiz-tts-notice', 'Tu navegador no admite síntesis de voz: el audio no estará disponible.'));
    }
    form.appendChild(controls);

    // Preguntas: fieldset + legend + radios + feedback por pregunta.
    const items = [];
    questions.forEach((q, idx) => {
      const fs = el('fieldset', 'quiz-question');
      fs.appendChild(el('legend', null, (idx + 1) + '. ' + q.q));

      if (q.audio) {
        const play = el('button', 'button quiz-play');
        play.type = 'button';
        const icon = el('span', null, '🔊');
        icon.setAttribute('aria-hidden', 'true');
        play.appendChild(icon);
        play.appendChild(document.createTextNode(' Escuchar (en-GB)'));
        play.addEventListener('click', () => { if (window.speak) window.speak(q.audio, 'en-GB'); });
        fs.appendChild(play);
      }

      const box = el('div', 'quiz-options');
      const radios = [];
      (q.options || []).forEach((opt, oidx) => {
        const id = 'q' + idx + '_opt' + oidx;
        const label = el('label');
        label.setAttribute('for', id);
        const input = document.createElement('input');
        input.type = 'radio';
        input.name = 'q' + idx;
        input.value = letter(oidx);
        input.id = id;
        label.appendChild(input);
        label.appendChild(document.createTextNode(' ' + letter(oidx) + ') ' + opt));
        box.appendChild(label);
        radios.push(input);
      });
      fs.appendChild(box);

      const fb = el('div', 'quiz-feedback');
      fb.hidden = true;
      fs.appendChild(fb);

      form.appendChild(fs);
      items.push({ radios: radios, fb: fb, question: q });
    });

    const submit = el('button', 'button quiz-submit', 'Enviar respuestas');
    submit.type = 'button';
    form.appendChild(submit);

    const retry = el('button', 'button quiz-retry', 'Reintentar');
    retry.type = 'button';
    retry.hidden = true;
    form.appendChild(retry);

    const scoreEl = el('div', 'quiz-score');
    scoreEl.setAttribute('role', 'status');
    scoreEl.setAttribute('aria-live', 'polite');
    scoreEl.tabIndex = -1;
    form.appendChild(scoreEl);

    submit.addEventListener('click', () => {
      let score = 0;
      items.forEach(item => {
        const q = item.question;
        let chosen = null;
        item.radios.forEach(r => { if (r.checked) chosen = r.value; });
        const ok = chosen === q.answer;
        if (ok) score++;
        const correctIdx = (q.answer || 'A').charCodeAt(0) - 65;
        const correctText = (q.options && q.options[correctIdx] !== undefined) ? q.options[correctIdx] : '';
        item.fb.hidden = false;
        item.fb.className = 'quiz-feedback ' + (ok ? 'ok' : 'bad');
        if (ok) {
          item.fb.textContent = '✔ Correcta.';
        } else if (!chosen) {
          item.fb.textContent = 'Sin responder. La correcta es ' + q.answer + ') ' + correctText + '.';
        } else {
          item.fb.textContent = '✘ Incorrecta. La correcta es ' + q.answer + ') ' + correctText + '.';
        }
      });
      scoreEl.textContent = 'Resultado: ' + score + ' de ' + questions.length + ' correctas.';
      submit.hidden = true;
      retry.hidden = false;
      playBeep();
      scoreEl.focus();
    });

    retry.addEventListener('click', () => {
      items.forEach(item => {
        item.radios.forEach(r => { r.checked = false; });
        item.fb.hidden = true;
        item.fb.textContent = '';
      });
      scoreEl.textContent = '';
      retry.hidden = true;
      submit.hidden = false;
      const first = form.querySelector('.quiz-question input');
      if (first) first.focus();
    });

    host.appendChild(form);
    return form;
  };
})();
