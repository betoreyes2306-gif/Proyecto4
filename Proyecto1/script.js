fetch("/companias")
  .then(res => res.json())
  .then(data => {
    const select = document.getElementById("compania");
    select.innerHTML = "<option value=''>Selecciona una compañía</option>";
    data.forEach(c => {
      const option = document.createElement("option");
      option.value = c;
      option.textContent = c;
      select.appendChild(option);
    });
  });


document.getElementById("btnRecargar").addEventListener("click", () => {
  const compania = document.getElementById("compania").value;
  const telefono = document.getElementById("telefono").value;
  const monto = document.getElementById("monto").value;
  const mensaje = document.getElementById("mensaje");

  if (!compania || !telefono || !monto) {
    mensaje.textContent = "⚠️ Por favor, completa todos los campos.";
    mensaje.style.color = "red";
    return;
  }

  fetch("/recargar", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ compania, telefono, monto })
  })
    .then(res => res.json())
    .then(data => {
      mensaje.textContent = data.mensaje;
      mensaje.style.color = "green";
    })
    .catch(() => {
      mensaje.textContent = "❌ Error al realizar la recarga.";
      mensaje.style.color = "red";
    });
});
