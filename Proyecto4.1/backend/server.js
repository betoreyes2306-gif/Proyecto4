const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());
app.use("/autos", express.static("autos"));

app.get("/autos", (req, res) => {
  res.json(autos);
});


app.post("/registrar", (req, res) => {
  const { marca, modelo, precio, descripcion, imagen } = req.body;
  if (!marca || !modelo || !precio) {
    return res.status(400).json({ ok: false, mensaje: "Faltan campos obligatorios" });
  }
  const nuevo = { marca, modelo, precio: Number(precio), descripcion: descripcion || "", imagen: imagen || "" };
  autos.push(nuevo);
  res.json({ ok: true, mensaje: "Vehículo registrado", autos });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Backend corriendo en http://localhost:${PORT}`));
