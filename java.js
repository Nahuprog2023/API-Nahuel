const apiKey = 'DEMO_KEY';  
document.getElementById('buscar').addEventListener('click', function() {
  const fecha = document.getElementById('fecha').value;
  const count = document.getElementById('count').value;

  if (fecha) {
    obtenerFotoPorFecha(fecha);
  } else if (count) {
    obtenerFotosAleatorias(count);
  } else {
    obtenerFotoDelDia();
  }
});

function obtenerFotoDelDia() {
  fetch(`https://api.nasa.gov/planetary/apod?api_key=${apiKey}`)
    .then(response => response.json())
    .then(data => mostrarResultado([data]))
    .catch(error => console.log(error));
}

function obtenerFotoPorFecha(fecha) {
  fetch(`https://api.nasa.gov/planetary/apod?api_key=${apiKey}&date=${fecha}`)
    .then(response => response.json())
    .then(data => mostrarResultado([data]))
    .catch(error => console.log(error));
}

function obtenerFotosAleatorias(count) {
  fetch(`https://api.nasa.gov/planetary/apod?api_key=${apiKey}&count=${count}`)
    .then(response => response.json())
    .then(data => mostrarResultado(data))
    .catch(error => console.log(error));
}

function mostrarResultado(data) {
  const resultados = document.getElementById('resultados');
  resultados.innerHTML = '';  
  data.forEach(item => {
    const card = document.createElement('div');
    card.classList.add('card');
    card.innerHTML = `
      <img src="${item.url}" alt="${item.title}">
      <h3>${item.title}</h3>
      <p>${item.explanation}</p>
    `;
    resultados.appendChild(card);
  });
}

window.onload = obtenerFotoDelDia;

function validarFecha(fecha) {
    const hoy = new Date().toISOString().split('T')[0];
    if (fecha > hoy) {
      alert("La fecha no puede ser futura.");
      return false;
    }
    return true;
  }