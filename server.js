const express = require("express");
require("dotenv").config();
const { pool } = require("./db");

const app = express();
app.use(express.json());

// Listar servicios
app.get("/api/services", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM services");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Crear servicio
app.post("/api/services", async (req, res) => {
  const { name, description, price, duration_minutes } = req.body;

  if (!name || price === undefined || !duration_minutes) {
    return res.status(400).json({
      error: "Faltan campos obligatorios: name, price y duration_minutes",
    });
  }

  try {
    const [result] = await pool.query(
      "INSERT INTO services (name, description, price, duration_minutes) VALUES (?, ?, ?, ?)",
      [name, description ?? null, price, duration_minutes]
    );

    res.status(201).json({
      id: result.insertId,
      name,
      description: description ?? null,
      price,
      duration_minutes,
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

const port = Number(process.env.PORT || 3000);
app.listen(port, () => {
  console.log(`API MotorTeck escuchando en http://localhost:${port}`);
});