const preguntas = [
  {
    pregunta: "¿Qué porcentaje de los RSU en México se dispone en rellenos sanitarios?",
    opciones: ["45.2%", "58.3%", "73.8%", "81.5%"],
    correcta: 2,
    dato: "💡 El 73.8% de los RSU se dispone en rellenos sanitarios, siendo la forma más común de disposición final en México."
  },
  {
    pregunta: "¿Cuántos municipios en México contaban con función de separación de materiales en estaciones de transferencia en 2022?",
    opciones: ["23", "43", "67", "89"],
    correcta: 1,
    dato: "💡 De las 132 estaciones de transferencia, 43 contaban con función de separación de materiales en 2022."
  },
  {
    pregunta: "¿Qué cantidad promedio diaria se separó en estaciones de transferencia en 2022?",
    opciones: ["854 toneladas", "1,254 toneladas", "1,890 toneladas", "2,100 toneladas"],
    correcta: 1,
    dato: "💡 La cantidad promedio diaria separada en estaciones de transferencia fue de 1,254 toneladas en 2022."
  },
  {
    pregunta: "¿Qué estado tiene el mayor número de sitios de disposición final de RSU?",
    opciones: ["Jalisco", "Chihuahua", "Oaxaca", "Veracruz"],
    correcta: 2,
    dato: "💡 Oaxaca tiene 432 sitios de disposición final, siendo el estado con mayor número en todo México."
  },
  {
    pregunta: "¿Cuánto representa el Combustible Derivado de Residuos (CDR) del total separado en plantas de tratamiento?",
    opciones: ["39.3%", "45.8%", "54.6%", "62.1%"],
    correcta: 2,
    dato: "💡 El CDR representa el 54.6% del total separado en plantas de tratamiento, siendo el material más aprovechado."
  },
  {
    pregunta: "¿Qué política ambiental regula el manejo de RSU en México?",
    opciones: [
      "Ley General de Residuos Peligrosos",
      "Ley General para la Prevención y Gestión Integral de los Residuos",
      "Ley Federal de Protección al Ambiente",
      "Ley de Reciclaje Nacional"
    ],
    correcta: 1,
    dato: "💡 La LGPGIR establece las bases para el manejo integral de residuos sólidos urbanos, de manejo especial y peligrosos en México."
  },
  {
    pregunta: "¿Qué porcentaje de materia orgánica se genera en México como RSU según datos 2022?",
    opciones: ["75.4%", "83.2%", "88.6%", "91.1%"],
    correcta: 3,
    dato: "💡 El 91.1% de los RSU en México es materia orgánica, lo que representa una gran oportunidad para el compostaje a gran escala."
  },
  {
    pregunta: "¿Cuál es el principal impacto ambiental de los rellenos sanitarios?",
    opciones: [
      "Contaminación del aire por polvo",
      "Generación de lixiviados y biogás",
      "Reducción de la biodiversidad local",
      "Aumento de la temperatura ambiental"
    ],
    correcta: 1,
    dato: "💡 Los lixiviados pueden contaminar mantos freáticos y el biogás (principalmente metano) contribuye al efecto invernadero si no se captura."
  },
  {
    pregunta: "¿Qué tres entidades concentran una tercera parte de la recolección de RSU en México?",
    opciones: [
      "Jalisco, Nuevo León y Puebla",
      "CDMX, Estado de México y Jalisco",
      "CDMX, Veracruz y Chihuahua",
      "Estado de México, Puebla y Guanajuato"
    ],
    correcta: 1,
    dato: "💡 CDMX con 15,557t, Estado de México con 11,227t y Jalisco con 8,814t concentran una tercera parte de toda la recolección nacional."
  },
  {
    pregunta: "¿Qué es la economía circular en el contexto del manejo de residuos?",
    opciones: [
      "Un sistema económico basado en la venta de basura",
      "Un modelo que busca eliminar residuos reutilizando materiales en ciclos continuos",
      "Una política para reducir impuestos a empresas recicladoras",
      "Un programa de recolección puerta a puerta"
    ],
    correcta: 1,
    dato: "💡 La economía circular busca que los materiales permanezcan en uso el mayor tiempo posible, reduciendo la extracción de recursos naturales y la generación de residuos."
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