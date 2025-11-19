import React, { useState, useEffect } from "react";

function App() {
  const [pagina, setPagina] = useState("inicio");
  const [autos, setAutos] = useState([]);

  const cargarAutos = async () => {
    try {
      const res = await fetch("http://localhost:3000/autos");
      const data = await res.json();
      setAutos(data);
    } catch (error) {
      console.log("Error cargando autos:", error);
    }
  };

  useEffect(() => {
    cargarAutos();
  }, []);

  const registrarAuto = async (e) => {
    e.preventDefault();

    const marca = e.target.marca.value;
    const modelo = e.target.modelo.value;
    const precio = e.target.precio.value;
    const descripcion = e.target.descripcion.value;
    const imagen = e.target.imagen.value;


    const res = await fetch("http://localhost:3000/registrar", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ marca, modelo, precio, descripcion, imagen }),
    });

    const info = await res.json();
    alert(info.mensaje);

    cargarAutos(); 
    e.target.reset(); 
  };

  return (
    <div>
      {}
      <nav className="menu">
        <button onClick={() => setPagina("inicio")}>Inicio</button>
        <button onClick={() => setPagina("modelos")}>Modelos</button>
        <button onClick={() => setPagina("ofertas")}>Ofertas</button>
        <button onClick={() => setPagina("contacto")}>Contacto</button>
        <button onClick={() => setPagina("ubicaciones")}>Ubicaciones</button>
        <button onClick={() => setPagina("registrar")}>Registrar Vehículo</button>
      </nav>

     
      {pagina === "inicio" && <h1>Bienvenido a Venta de Autos</h1>}

      {pagina === "modelos" && (
        <div>
           <h2>Modelos Disponibles</h2>
           {autos.map((a, i) => (
           <div key={i} className="auto-card">
           <img src={`/autos/${a.imagen}`} className="foto-auto" />
          <h3>{a.marca} - {a.modelo}</h3>
           <p>Precio: ${a.precio}</p>
          <p>{a.descripcion}</p>
        </div>
      ))}

        </div>
      )}

      {pagina === "ofertas" && <h2>Ofertas especiales próximamente</h2>}
      {pagina === "contacto" && <h2>Contáctanos al 8712351257</h2>}
      {pagina === "ubicaciones" && <h2>Estamos en CDMX, Guadalajara y Monterrey</h2>}

      {pagina === "registrar" && (
        <form className="formulario" onSubmit={registrarAuto}>
          <h2>Registrar vehículo</h2>
          <input name="marca" placeholder="Marca" required />
          <input name="modelo" placeholder="Modelo" required />
          <input name="precio" type="number" placeholder="Precio" required />
          <textarea name="descripcion" placeholder="Descripción"></textarea>
          <input name="imagen" placeholder="challenger.jpg" required />
          <button>Guardar</button>
        </form>
      )}
    </div>
  );
}


export default App;
