// Datos del test diagnóstico del Módulo 1 (curso de inglés B2).
// Estructura de cada pregunta:
//   q      — enunciado (en español) sobre la frase escuchada
//   audio  — frase en inglés que lee el navegador (voz en-GB)
//   options— cuatro opciones
//   answer — letra de la opción correcta (A-D)
window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA.modulo1 = [
  {
    q: 'Escucha la frase. ¿Qué expresa?',
    audio: 'If I had known, I would have called you.',
    options: ['Una condición real en presente', 'Una hipótesis irreal sobre el pasado', 'Una petición formal', 'Una predicción sobre el futuro'],
    answer: 'B'
  },
  {
    q: '¿Qué estructura has oído?',
    audio: 'The report is being reviewed right now.',
    options: ['Presente continuo en voz pasiva', 'Presente simple en voz activa', 'Futuro con "going to"', 'Un imperativo'],
    answer: 'A'
  },
  {
    q: '¿Cuál es la versión correcta en estilo indirecto de "I have already finished the essay"?',
    audio: 'She said she had already finished the essay.',
    options: ['She said she has already finished the essay.', 'She said she had already finished the essay.', 'She says she has finished already the essay.', 'She said she would already finish the essay.'],
    answer: 'B'
  },
  {
    q: 'El hablante…',
    audio: 'He must have missed the train.',
    options: ['Está seguro de que perdió el tren', 'Sabe que cogió el tren', 'Supone que perdió el tren', 'Niega que perdiera el tren'],
    answer: 'C'
  },
  {
    q: '¿Qué opción significa lo mismo que la frase escuchada?',
    audio: 'Despite the rain, we walked to the museum.',
    options: ['In spite the rain, we walked to the museum.', 'Because of the rain, we avoided the museum.', 'Although it was raining, we walked to the museum.', 'Even although it rained, we visited the museum.'],
    answer: 'C'
  },
  {
    q: 'La frase expresa…',
    audio: 'I wish I had studied harder.',
    options: ['Un deseo sobre el presente', 'Una queja sobre un hábito', 'Una predicción', 'Un arrepentimiento sobre el pasado'],
    answer: 'D'
  },
  {
    q: '¿Qué tiempo verbal has oído?',
    audio: 'The project will have been completed by Friday.',
    options: ['Futuro perfecto en voz pasiva', 'Presente perfecto en voz activa', 'Condicional compuesto', 'Pasado perfecto en voz pasiva'],
    answer: 'A'
  },
  {
    q: "La estructura \"You'd better\" expresa…",
    audio: "You'd better take an umbrella.",
    options: ['Una prohibición', 'Una capacidad pasada', 'Una posibilidad remota', 'Un consejo fuerte'],
    answer: 'D'
  },
  {
    q: 'La frase significa…',
    audio: "I'm used to working at night.",
    options: ['Solía trabajar de noche', 'Estoy acostumbrado a trabajar de noche', 'Trabajaré de noche esta vez', 'Prefiero no trabajar de noche'],
    answer: 'B'
  },
  {
    q: 'Sobre la estructura "no sooner… than", es cierto que…',
    audio: 'No sooner had we arrived than it started to snow.',
    options: ['Invierte el orden sujeto-auxiliar tras una negación inicial', 'Solo se usa en preguntas', "Es una forma informal de 'as soon as'", 'Exige verbo en presente simple'],
    answer: 'A'
  }
];
