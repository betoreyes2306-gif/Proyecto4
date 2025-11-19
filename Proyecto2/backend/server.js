const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

app.post("/recargar", (req, res) => {
    const { telefono, compania, monto } = req.body;

    if (!telefono || !compania || !monto) {
        return res.json({ ok: false, mensaje: "Faltan datos" });
    }

    res.json({ ok: true, mensaje: "Recarga realizada con éxito" });
});

app.listen(3000, () => {
    console.log("Servidor backend corriendo en http://localhost:3000");
});
