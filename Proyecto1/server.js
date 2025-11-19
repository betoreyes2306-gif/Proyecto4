const express = require("express");
const app = express();
const PORT = 3000;


app.use(express.json());
app.use(express.static("public")); 


const companias = ["Movistar", "Claro", "Tigo", "AT&T"];


app.get("/companias", (req, res) => {
  res.json(companias);
});


app.post("/recargar", (req, res) => {
  const { telefono, monto, compania } = req.body;

  if (!telefono || !monto || !compania) {
    return res.status(400).json({ mensaje: "Faltan datos" });
  }

  res.json({
    mensaje: `✅ Recarga exitosa de $${monto} a ${telefono} (${compania})`
  });
});


app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
