import React, { useState } from "react";
import { createRoot } from "react-dom/client";


function App() {
const [telefono, setTelefono] = useState("");
const [compania, setCompania] = useState("");
const [monto, setMonto] = useState("");
const [mensaje, setMensaje] = useState("");


const enviarRecarga = async () => {
const data = { telefono, compania, monto };
const resp = await fetch("http://localhost:3000/recargar", {
method: "POST",
headers: { "Content-Type": "application/json" },
body: JSON.stringify(data)
});


const info = await resp.json();
setMensaje(info.mensaje);
};


return (
<div className="contenedor">
<h1>Recargas Móviles</h1>


<input
type="text"
placeholder="Número de teléfono"
value={telefono}
onChange={(e) => setTelefono(e.target.value)}
/>


<select value={compania} onChange={(e) => setCompania(e.target.value)}>
<option value="">Selecciona una compañía</option>
<option value="Telcel">Telcel</option>
<option value="Movistar">Movistar</option>
<option value="AT&T">AT&T</option>
</select>


<select value={monto} onChange={(e) => setMonto(e.target.value)}>
<option value="">Monto de recarga</option>
<option value="20">$20</option>
<option value="30">$30</option>
<option value="50">$50</option>
<option value="100">$100</option>
</select>


<button onClick={enviarRecarga}>Hacer Recarga</button>


{mensaje && <p className="mensaje">{mensaje}</p>}
</div>
);
}


createRoot(document.getElementById("root")).render(<App />);