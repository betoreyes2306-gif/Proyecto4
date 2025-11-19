function dibujarPoligono() {
  const canvas = document.getElementById('canvas');
  const ctx = canvas.getContext('2d');
  const lados = parseInt(document.getElementById('lados').value);
  const centroX = canvas.width / 2;
  const centroY = canvas.height / 2;
  const radio = 100;
  const angulo = (2 * Math.PI) / lados;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (lados < 3) {
    document.getElementById("infoAngulo").innerText = "Debe ser un número mayor o igual a 3.";
    return;
  }

  ctx.beginPath();
  ctx.moveTo(centroX + radio * Math.cos(0), centroY + radio * Math.sin(0));

  for (let i = 1; i <= lados; i++) {
    const x = centroX + radio * Math.cos(i * angulo);
    const y = centroY + radio * Math.sin(i * angulo);
    ctx.lineTo(x, y);
  }

  ctx.closePath();
  ctx.stroke();

  const anguloInterno = ((lados - 2) * 180) / lados;
  document.getElementById("infoAngulo").innerText = `Cada ángulo interno mide aproximadamente ${anguloInterno.toFixed(2)}°`;
}


function dibujarLinea() {
  const canvas = document.getElementById('canvas');
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height); 

  const longitudLinea = window.innerWidth * 0.4; 

  ctx.beginPath();
  ctx.moveTo((canvas.width - longitudLinea) / 2, canvas.height / 2);
  ctx.lineTo((canvas.width + longitudLinea) / 2, canvas.height / 2);
  ctx.stroke();

  document.getElementById("infoAngulo").innerText = `Se dibujó una línea horizontal de ${Math.round(longitudLinea)}px de largo.`;
}
