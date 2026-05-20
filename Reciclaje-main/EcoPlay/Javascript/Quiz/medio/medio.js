const preguntas = [
  {
    pregunta: "¿Qué porcentaje de RSU en México se recolecta casa por casa?",
    opciones: ["45.2%", "66.7%", "80.1%", "55.3%"],
    correcta: 1,
    dato: "💡 El 66.7% de los RSU se recolecta mediante el sistema casa por casa, según datos del INEGI 2022."
  },
  {
    pregunta: "¿Cuántas estaciones de transferencia de RSU había en México en 2022?",
    opciones: ["89", "110", "132", "156"],
    correcta: 2,
    dato: "💡 En 2022 había 132 estaciones de transferencia distribuidas en 123 municipios del país."
  },
  {
    pregunta: "¿Qué material representa el 40.8% de lo que se separa en estaciones de transferencia?",
    opciones: ["PET", "Vidrio", "Papel y cartón", "Aluminio"],
    correcta: 2,
    dato: "💡 El papel y cartón es el material más separado en estaciones de transferencia con un 40.8% del total."
  },
  {
    pregunta: "¿Qué es el PET?",
    opciones: [
      "Un tipo de papel reciclado",
      "Polietileno Tereftalato, usado en botellas de plástico",
      "Un gas contaminante",
      "Un tipo de vidrio"
    ],
    correcta: 1,
    dato: "💡 El PET es uno de los plásticos más reciclados del mundo. Una botella de PET tarda hasta 500 años en degradarse."
  },
  {
    pregunta: "¿Cuántas toneladas promedio diarias de RSU se recolectaron en México en 2022?",
    opciones: ["75,000", "90,500", "108,146", "120,000"],
    correcta: 2,
    dato: "💡 En 2022 se recolectaron 108,146 toneladas diarias de RSU en México, siendo CDMX, Estado de México y Jalisco los principales generadores."
  },
  {
    pregunta: "¿Qué porcentaje del PET separado en estaciones de transferencia corresponde al total?",
    opciones: ["1.0%", "2.5%", "4.7%", "6.9%"],
    correcta: 1,
    dato: "💡 El PET representa el 2.5% del total separado en estaciones de transferencia de RSU en México."
  },
  {
    pregunta: "¿Qué es un relleno sanitario?",
    opciones: [
      "Una planta de reciclaje",
      "Un lugar donde se quema la basura",
      "Un sitio controlado para depositar residuos sólidos",
      "Una estación de transferencia"
    ],
    correcta: 2,
    dato: "💡 Un relleno sanitario es la forma más común de disposición final en México. Oaxaca tiene el mayor número de sitios con 432."
  },
  {
    pregunta: "¿Cuál de estos estados genera más RSU al día en México?",
    opciones: ["Jalisco", "Nuevo León", "Ciudad de México", "Puebla"],
    correcta: 2,
    dato: "💡 La Ciudad de México genera 15,557 toneladas diarias de RSU, siendo la entidad con mayor generación del país."
  },
  {
    pregunta: "¿Qué porcentaje de RSU se recolecta en puntos de recolección establecidos?",
    opciones: ["8.4%", "15.2%", "24.9%", "30.1%"],
    correcta: 2,
    dato: "💡 El 24.9% de los RSU se recolecta en puntos establecidos, mientras que el 8.4% se hace mediante contenedores."
  },
  {
    pregunta: "¿Qué es el Combustible Derivado de Residuos (CDR)?",
    opciones: [
      "Un gas generado por la basura",
      "Residuos procesados para usarse como combustible industrial",
      "Un tipo de contenedor de reciclaje",
      "Un químico para tratar residuos"
    ],
    correcta: 1,
    dato: "💡 El CDR representa el 54.6% de los materiales separados en plantas de tratamiento. Se usa como combustible en cementeras e industrias."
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
