const preguntas = [
  {
    pregunta: "¿De qué color es el contenedor para reciclar papel y cartón?",
    opciones: ["Azul", "Verde", "Amarillo", "Rojo"],
    correcta: 0,
    dato: "💡 El contenedor azul es exclusivo para papel y cartón. Reciclar una tonelada de papel salva aproximadamente 17 árboles."
  },
  {
    pregunta: "¿Cuál de estos materiales tarda más en degradarse?",
    opciones: ["Papel", "Vidrio", "Cáscara de fruta", "Cartón"],
    correcta: 1,
    dato: "💡 El vidrio puede tardar más de 4,000 años en degradarse, pero puede reciclarse infinitas veces sin perder calidad."
  },
  {
    pregunta: "¿Qué significa RSU?",
    opciones: ["Residuos Sólidos Urbanos", "Reciclaje Social Urbano", "Residuos Sin Uso", "Recolección Sólida Urbana"],
    correcta: 0,
    dato: "💡 En México se generan más de 108,000 toneladas de RSU al día, según datos del INEGI 2022."
  },
  {
    pregunta: "¿Cuánto tiempo tarda una bolsa de plástico en degradarse?",
    opciones: ["10 años", "50 años", "100 a 400 años", "1,000 años"],
    correcta: 2,
    dato: "💡 Una bolsa de plástico tarda entre 100 y 400 años en degradarse. En México se usan alrededor de 35 millones de bolsas al día."
  },
  {
    pregunta: "¿Qué es el compostaje?",
    opciones: [
      "Quemar basura orgánica",
      "Transformar residuos orgánicos en abono natural",
      "Separar plásticos del vidrio",
      "Enterrar la basura"
    ],
    correcta: 1,
    dato: "💡 El compostaje reduce hasta un 30% los residuos que van al relleno sanitario y produce un abono natural muy nutritivo para las plantas."
  },
  {
    pregunta: "¿Cuál de estos NO es reciclable?",
    opciones: ["Botella de vidrio", "Lata de aluminio", "Papel mojado con grasa", "Periódico"],
    correcta: 2,
    dato: "💡 El papel con grasa o humedad no puede reciclarse porque contamina el proceso. Ejemplos: cajas de pizza sucias o servilletas usadas."
  },
  {
    pregunta: "¿Cuántas veces se puede reciclar el aluminio?",
    opciones: ["Solo una vez", "Máximo 5 veces", "Hasta 10 veces", "Infinitas veces"],
    correcta: 3,
    dato: "💡 El aluminio es 100% reciclable de forma indefinida. Reciclar una lata ahorra energía suficiente para ver televisión 3 horas."
  },
  {
    pregunta: "¿Cuál es el primer paso para reciclar correctamente en casa?",
    opciones: [
      "Lavar toda la basura",
      "Separar los residuos por tipo",
      "Compactar todo junto",
      "Esperar al camión de basura"
    ],
    correcta: 1,
    dato: "💡 La separación en origen es clave. Divide en: orgánicos, papel/cartón, plástico, vidrio y metal para facilitar el reciclaje."
  },
  {
    pregunta: "¿Qué símbolo indica que un producto es reciclable?",
    opciones: [
      "Una hoja verde",
      "Tres flechas formando un triángulo",
      "Un círculo azul",
      "Una estrella"
    ],
    correcta: 1,
    dato: "💡 El símbolo de tres flechas en triángulo se llama 'Möbius loop'. Si tiene un número dentro (del 1 al 7) indica el tipo de plástico."
  },
  {
    pregunta: "¿Qué porcentaje de los residuos en México es materia orgánica según datos 2022?",
    opciones: ["50%", "70%", "91.1%", "35%"],
    correcta: 2,
    dato: "💡 El 91.1% de los RSU en México es materia orgánica. Esto significa que casi toda nuestra basura podría convertirse en composta."
  }
];

let actual = 0;
let puntaje = 0;

const preguntaEl   = document.getElementById('pregunta');
const opcionesEl   = document.getElementById('opciones');
const datoExtraEl  = document.getElementById('dato-extra');
const btnSiguiente = document.getElementById('btnSiguiente');
const numeroEl     = document.getElementById('numeroPregunta');
const quizBox      = document.getElementById('quiz-box');
const resultadoEl  = document.getElementById('resultado');
const puntuacionEl = document.getElementById('puntuacion');

function cargarPregunta() {
  const p = preguntas[actual];
  preguntaEl.textContent = p.pregunta;
  opcionesEl.innerHTML = '';
  datoExtraEl.classList.add('oculto');
  datoExtraEl.textContent = '';
  btnSiguiente.classList.add('oculto');
  numeroEl.textContent = `Pregunta ${actual + 1} de ${preguntas.length}`;

  p.opciones.forEach((op, i) => {
    const btn = document.createElement('button');
    btn.textContent = op;
    btn.classList.add('opcion');
    btn.onclick = () => seleccionar(i, btn);
    opcionesEl.appendChild(btn);
  });
}

function seleccionar(indice, btnSeleccionado) {
  const p = preguntas[actual];
  const botones = opcionesEl.querySelectorAll('.opcion');

  botones.forEach(b => b.disabled = true);

  if (indice === p.correcta) {
    btnSeleccionado.classList.add('correcta');
    puntaje++;
    datoExtraEl.textContent = p.dato;
    datoExtraEl.classList.remove('oculto');
    datoExtraEl.classList.add('correcto');
  } else {
    btnSeleccionado.classList.add('incorrecta');
    botones[p.correcta].classList.add('correcta');
    datoExtraEl.textContent = `❌ Incorrecto. ${p.dato}`;
    datoExtraEl.classList.remove('oculto');
    datoExtraEl.classList.remove('correcto');
  }

  btnSiguiente.classList.remove('oculto');
}

btnSiguiente.onclick = () => {
  actual++;
  if (actual < preguntas.length) {
    cargarPregunta();
  } else {
    mostrarResultado();
  }
};

function mostrarResultado() {
  quizBox.classList.add('oculto');
  resultadoEl.classList.remove('oculto');

  if (puntaje === 10) {
    puntuacionEl.textContent = `¡Perfecto! Obtuviste ${puntaje} de ${preguntas.length}. ¡Eres un experto en reciclaje! ♻️`;
  } else if (puntaje >= 7) {
    puntuacionEl.textContent = `¡Muy bien! Obtuviste ${puntaje} de ${preguntas.length}. ¡Casi perfecto!`;
  } else if (puntaje >= 5) {
    puntuacionEl.textContent = `Obtuviste ${puntaje} de ${preguntas.length}. ¡Puedes mejorar, sigue aprendiendo!`;
  } else {
    puntuacionEl.textContent = `Obtuviste ${puntaje} de ${preguntas.length}. ¡No te rindas, vuelve a intentarlo!`;
  }
}

cargarPregunta();