// app.js — navegación activa del menú y síntesis de voz (TTS) del curso.
// El motor de quiz vive en assets/js/quiz.js (Fase 3 del rediseño).

// Enlace activo del menú lateral
document.querySelectorAll('.sidebar nav a').forEach(a => {
  if (a.href === window.location.href) a.classList.add('active');
});

// ---- Web Speech API (TTS) ----
// En Chrome, getVoices() llega vacío en la primera llamada: la lista de voces
// se refresca con el evento voiceschanged.
const tts = {
  supported: 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window,
  rate: 1,
  voice: null
};

const normLang = l => (l || '').toLowerCase().replace('_', '-');

function pickVoice(hint) {
  const voices = speechSynthesis.getVoices();
  if (!voices.length) return null;
  const wanted = (hint || 'en-GB').toLowerCase();
  return voices.find(v => normLang(v.lang).indexOf(wanted) === 0)
    || voices.find(v => normLang(v.lang).indexOf('en-gb') === 0)
    || voices.find(v => normLang(v.lang).indexOf('en') === 0)
    || voices[0];
}

function refreshVoice(hint) { tts.voice = pickVoice(hint); }

if (tts.supported) {
  refreshVoice();
  speechSynthesis.onvoiceschanged = () => refreshVoice();
  // Cancelar la lectura al abandonar la página.
  window.addEventListener('pagehide', () => speechSynthesis.cancel());
}

// Lee un texto en voz alta: speak('Hello', 'en-GB') o speak('Hello', {lang:'en-GB', rate:1.15}).
// Devuelve true si la lectura ha empezado; false si el navegador no lo soporta.
window.speak = function (text, opts) {
  if (!tts.supported) {
    console.warn('Speech Synthesis is not available in this browser.');
    return false;
  }
  if (!text) return false;
  const hint = (opts && typeof opts === 'object') ? opts.lang : opts;
  if (opts && typeof opts === 'object' && opts.rate) tts.rate = opts.rate;
  const utter = new SpeechSynthesisUtterance(text);
  refreshVoice(hint);
  if (tts.voice) utter.voice = tts.voice;
  utter.rate = tts.rate;
  utter.pitch = 1;
  speechSynthesis.cancel();
  speechSynthesis.speak(utter);
  return true;
};

// Indica si el navegador soporta sintesis de voz.
window.ttsSupported = () => tts.supported;

// Cambia la velocidad global de lectura (0.85, 1, 1.15...).
window.setSpeechRate = function (rate) {
  const r = Number(rate);
  if (!isFinite(r) || r <= 0) return false;
  tts.rate = r;
  return true;
};

// Detiene la lectura en curso.
window.speakStop = function () {
  if (tts.supported) speechSynthesis.cancel();
};

// Botones con data-say: leen el texto indicado con la voz en-GB.
document.addEventListener('click', e => {
  const btn = e.target.closest('[data-say]');
  if (btn && window.speak) window.speak(btn.dataset.say, 'en-GB');
});
