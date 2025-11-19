import React, { useState } from "react";

export default function Modelos({ autos }) {
  const [mostrarModal, setMostrarModal] = useState(false);
  const [autoSeleccionado, setAutoSeleccionado] = useState(null);

  const abrirModal = (auto) => {
    setAutoSeleccionado(auto);
    setMostrarModal(true);
  };

  const cerrarModal = () => {
    setMostrarModal(false);
    setAutoSeleccionado(null);
  };

  const enviarCompra = (e) => {
    e.preventDefault();

    const datos = {
      auto: `${autoSeleccionado.marca} ${autoSeleccionado.modelo}`,
      nombre: e.target.nombre.value,
      telefono: e.target.telefono.value,
      correo: e.target.correo.value,
      fecha: e.target.fecha.value
    };

    console.log("Compra registrada:", datos);
    alert("¡Cita registrada correctamente!");

    cerrarModal();
  };

  if (!autos || autos.length === 0) {
    return (
      <section className="card">
        <h2>Modelos Disponibles</h2>
        <p>No hay autos registrados aún.</p>
      </section>
    );
  }

  return (
    <section id="modelos" className="modelos-grid">
      <h2>Modelos Disponibles</h2>
      <div className="grid">

        {autos.map((a, i) => (
          <article key={i} className="auto-card">
            <img
              src={
                a.imagen && (a.imagen.startsWith("http")
                  ? a.imagen
                  : `/autos/${a.imagen}`)
              }
              alt={`${a.marca} ${a.modelo}`}
              className="foto-auto"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "/autos/placeholder.png";
              }}
            />

            <h3>{a.marca} - {a.modelo}</h3>
            <p className="precio">Precio: ${a.precio}</p>
            <p className="desc">{a.descripcion}</p>

            <button className="btn-comprar" onClick={() => abrirModal(a)}>
              Comprar
            </button>
          </article>
        ))}

      </div>
 
      {mostrarModal && (
        <div className="modal-fondo">
          <div className="modal">
            <h2>Comprar {autoSeleccionado.marca} {autoSeleccionado.modelo}</h2>

            <form onSubmit={enviarCompra}>
              <input name="nombre" placeholder="Nombre completo" required />
              <input name="telefono" placeholder="Teléfono" required />
              <input name="correo" placeholder="Correo electrónico" type="email" required />

              <label>Agendar cita:</label>
              <input name="fecha" type="date" required />

              <div className="modal-botones">
                <button type="submit" className="btn-guardar">Confirmar</button>
                <button type="button" className="btn-cerrar" onClick={cerrarModal}>Cancelar</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </section>
  );
}
