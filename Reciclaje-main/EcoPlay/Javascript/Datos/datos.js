const datosEstados = [
  { estado: 'Ciudad de México', toneladas: 15557, color: '#8b0000' },
  { estado: 'México', toneladas: 11227, color: '#8b0000' },
  { estado: 'Jalisco', toneladas: 8814, color: '#8b0000' },
  { estado: 'Nuevo León', toneladas: 6500, color: '#c0392b' },
  { estado: 'Veracruz', toneladas: 5200, color: '#c0392b' },
  { estado: 'Puebla', toneladas: 4100, color: '#e74c3c' },
  { estado: 'Guanajuato', toneladas: 3800, color: '#e74c3c' },
  { estado: 'Chihuahua', toneladas: 2900, color: '#e74c3c' },
  { estado: 'Sonora', toneladas: 2700, color: '#f1948a' },
  { estado: 'Tamaulipas', toneladas: 2500, color: '#f1948a' },
  { estado: 'Baja California', toneladas: 2300, color: '#f1948a' },
  { estado: 'Coahuila', toneladas: 2100, color: '#f1948a' },
  { estado: 'Sinaloa', toneladas: 1900, color: '#fadbd8' },
  { estado: 'Oaxaca', toneladas: 1700, color: '#fadbd8' },
  { estado: 'Chiapas', toneladas: 1600, color: '#fadbd8' },
  { estado: 'Michoacán', toneladas: 1500, color: '#fadbd8' },
  { estado: 'Guerrero', toneladas: 1400, color: '#fadbd8' },
  { estado: 'Hidalgo', toneladas: 1300, color: '#fadbd8' },
  { estado: 'San Luis Potosí', toneladas: 1200, color: '#fadbd8' },
  { estado: 'Yucatán', toneladas: 1100, color: '#fadbd8' },
  { estado: 'Querétaro', toneladas: 1000, color: '#fadbd8' },
  { estado: 'Morelos', toneladas: 950, color: '#fadbd8' },
  { estado: 'Durango', toneladas: 900, color: '#fadbd8' },
  { estado: 'Zacatecas', toneladas: 850, color: '#fadbd8' },
  { estado: 'Tabasco', toneladas: 800, color: '#fadbd8' },
  { estado: 'Aguascalientes', toneladas: 790, color: '#fadbd8' },
  { estado: 'Campeche', toneladas: 780, color: '#fadbd8' },
  { estado: 'Nayarit', toneladas: 770, color: '#fadbd8' },
  { estado: 'Tlaxcala', toneladas: 760, color: '#fadbd8' },
  { estado: 'Quintana Roo', toneladas: 750, color: '#fadbd8' },
  { estado: 'Baja California Sur', toneladas: 745, color: '#fadbd8' },
  { estado: 'Colima', toneladas: 742, color: '#fadbd8' },
];

function getColor(toneladas) {
  if (toneladas > 8000) return '#8b0000';
  if (toneladas > 4500) return '#c0392b';
  if (toneladas > 3000) return '#e74c3c';
  if (toneladas > 1500) return '#e67e73';
  return '#fadbd8';
}

const tabla = document.getElementById('tablaEstados');
const tbody = tabla.querySelector('tbody');

datosEstados.forEach(item => {
  const color = getColor(item.toneladas);
  const tr = document.createElement('tr');
  tr.innerHTML = `
    <td style="background-color:${color}; width:20px;"></td>
    <td>${item.estado}</td>
    <td>${item.toneladas.toLocaleString()} t/día</td>
  `;
  tbody.appendChild(tr);
});

const ctx = document.getElementById('miGrafica');

new Chart(ctx, {
  type: 'pie',
  data: {
    labels: ['Materia orgánica', 'Otros', 'PET', 'Papel y cartón'],
    datasets: [{
      data: [91.1, 4.0, 2.5, 2.4],
      backgroundColor: [
        '#2ab5a5',
        '#e05c2a',
        '#1a2f5a',
        '#9b3a8c'
      ],
      borderWidth: 1,
      borderColor: '#fff'
    }]
  },
  options: {
    plugins: {
      legend: { position: 'right' },
      tooltip: {
        callbacks: {
          label: (item) => ` ${item.label}: ${item.raw}%`
        }
      }
    }
  }
});


const ctx2 = document.getElementById('miGrafica2');

new Chart(ctx2, {
  type: 'bar',
  data: {
    labels: [
      'Combustible Derivado de Residuos (CDR)',
      'Materia orgánica',
      'Otros',
      'PET',
      'Papel y cartón',
      'Vidrio',
      'Fierro, lámina, acero',
      'Otros plásticos',
      'Aluminio'
    ],
    datasets: [{
      data: [54.6, 39.3, 2.8, 1.0, 1.0, 0.5, 0.4, 0.3, 0.1],
      backgroundColor: '#2ab5a5',
      borderWidth: 0
    }]
  },
  options: {
    indexAxis: 'y',        // esto la hace horizontal
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (item) => ` ${item.raw}%`
        }
      },
      datalabels: {
        anchor: 'end',
        align: 'end',
        formatter: (value) => value,
        font: { weight: 'bold' }
      }
    },
    scales: {
      x: {
        display: false,    // oculta el eje X como en la imagen
        grid: { display: false }
      },
      y: {
        grid: { display: false },
        ticks: { color: '#333' }
      }
    }
  }
});
/*grafica 4*/
const datosDisposicion = [
  { estado: 'Oaxaca', sitios: 432, color: '#2d006e' },
  { estado: 'Chihuahua', sitios: 165, color: '#5b2d8e' },
  { estado: 'Jalisco', sitios: 150, color: '#5b2d8e' },
  { estado: 'Yucatán', sitios: 145, color: '#5b2d8e' },
  { estado: 'Sonora', sitios: 130, color: '#5b2d8e' },
  { estado: 'Chiapas', sitios: 125, color: '#5b2d8e' },
  { estado: 'Veracruz', sitios: 110, color: '#7b52ab' },
  { estado: 'Guerrero', sitios: 100, color: '#7b52ab' },
  { estado: 'Puebla', sitios: 95, color: '#7b52ab' },
  { estado: 'Coahuila', sitios: 90, color: '#7b52ab' },
  { estado: 'Durango', sitios: 85, color: '#7b52ab' },
  { estado: 'San Luis Potosí', sitios: 80, color: '#7b52ab' },
  { estado: 'Tamaulipas', sitios: 75, color: '#7b52ab' },
  { estado: 'Michoacán', sitios: 70, color: '#7b52ab' },
  { estado: 'Zacatecas', sitios: 65, color: '#7b52ab' },
  { estado: 'Guanajuato', sitios: 55, color: '#9b7fc7' },
  { estado: 'Hidalgo', sitios: 50, color: '#9b7fc7' },
  { estado: 'Nuevo León', sitios: 45, color: '#9b7fc7' },
  { estado: 'Sinaloa', sitios: 40, color: '#9b7fc7' },
  { estado: 'Querétaro', sitios: 35, color: '#9b7fc7' },
  { estado: 'México', sitios: 25, color: '#d4b8e0' },
  { estado: 'Baja California', sitios: 22, color: '#d4b8e0' },
  { estado: 'Nayarit', sitios: 20, color: '#d4b8e0' },
  { estado: 'Tabasco', sitios: 18, color: '#d4b8e0' },
  { estado: 'Morelos', sitios: 15, color: '#d4b8e0' },
  { estado: 'Quintana Roo', sitios: 12, color: '#d4b8e0' },
  { estado: 'Campeche', sitios: 10, color: '#d4b8e0' },
  { estado: 'Aguascalientes', sitios: 8, color: '#d4b8e0' },
  { estado: 'Tlaxcala', sitios: 6, color: '#d4b8e0' },
  { estado: 'Baja California Sur', sitios: 5, color: '#d4b8e0' },
  { estado: 'Ciudad de México', sitios: 0, color: '#cccccc' },
  { estado: 'Colima', sitios: 3, color: '#d4b8e0' },
];

function getColorDisposicion(sitios) {
  if (sitios === 432) return '#2d006e';
  if (sitios > 120) return '#5b2d8e';
  if (sitios > 60)  return '#7b52ab';
  if (sitios > 30)  return '#9b7fc7';
  if (sitios > 0)   return '#d4b8e0';
  return '#cccccc';
}

const tabla2 = document.getElementById('tablaDisposicion');
const tbody2 = tabla2.querySelector('tbody');

datosDisposicion
  .sort((a, b) => b.sitios - a.sitios)
  .forEach(item => {
    const color = getColorDisposicion(item.sitios);
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td style="background-color:${color}; width:20px;"></td>
      <td>${item.estado}</td>
      <td>${item.sitios} sitios</td>
    `;
    tbody2.appendChild(tr);
  });

/*grafica 5*/
const ctx3 = document.getElementById('miGrafica3');

new Chart(ctx3, {
  type: 'pie',
  data: {
    labels: [
      'Papel y cartón',
      'PET',
      'Vidrio',
      'Llantas',
      'Fierro, lámina y acero',
      'Otros'
    ],
    datasets: [{
      data: [40.8, 32.2, 6.9, 4.9, 4.7, 10.5],
      backgroundColor: [
        '#2ab5a5',  // teal - papel y cartón
        '#1a2f5a',  // azul oscuro - PET
        '#9b3a8c',  // morado - vidrio
        '#e05c2a',  // naranja - llantas
        '#2d6b4a',  // verde oscuro - fierro
        '#8b7fc7'   // morado claro - otros
      ],
      borderWidth: 1,
      borderColor: '#fff'
    }]
  },
  options: {
    plugins: {
      legend: {
        position: 'left'
      },
      tooltip: {
        callbacks: {
          label: (item) => ` ${item.label}: ${item.raw}%`
        }
      }
    }
  }
});