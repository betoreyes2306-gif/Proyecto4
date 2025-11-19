const express = require("express");
const cors = require("cors");
const app = express();


app.use(cors());
app.use(express.json());


let autos = [];


app.post("/registrar", (req, res) => {
const { marca, modelo, precio, descripcion } = req.body;


if (!marca || !modelo || !precio) {
return res.json({ ok: false, mensaje: "Faltan datos obligatorios" });
}


autos.push({ marca, modelo, precio, descripcion });


res.json({ ok: true, mensaje: "Vehículo registrado", autos });
});


app.get("/autos", (req, res) => {
res.json(autos);
});


app.listen(3000, () => console.log("Servidor en http://localhost:3000"));

app.post("/registrar", (req, res) => {
  const { marca, modelo, precio, descripcion, imagen } = req.body;

  autos.push({ marca, modelo, precio, descripcion, imagen });

  res.json({ mensaje: "Vehículo registrado correctamente" });
});
