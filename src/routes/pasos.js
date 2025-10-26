import express from "express";
import db from "../db.js";

const router = express.Router();

// 🪜 OBTENER LOS PASOS DE UNA RECETA
router.get("/receta/:id_receta", async (req, res) => {
  const { id_receta } = req.params;
  try {
    const [results] = await db.query("SELECT * FROM Pasos WHERE id_receta = ? ORDER BY numero_paso", [id_receta]);
    res.json(results);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 🪜 OBTENER UN PASO POR SU ID
router.get("/:id_paso", async (req, res) => {
  const { id_paso } = req.params;
  try {
    const [results] = await db.query("SELECT * FROM Pasos WHERE id_paso = ?", [id_paso]);
    if (results.length === 0) return res.status(404).json({ mensaje: "Paso no encontrado" });
    res.json(results[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 🪜 CREAR UN NUEVO PASO
router.post("/", async (req, res) => {
  const { id_receta, numero_paso, descripcion } = req.body;
  if (!id_receta || !numero_paso || !descripcion) {
    return res.status(400).json({ error: "id_receta, numero_paso y descripcion son requeridos" });
  }
  try {
    const sql = "INSERT INTO Pasos (id_receta, numero_paso, descripcion) VALUES (?, ?, ?)";
    const [result] = await db.query(sql, [id_receta, numero_paso, descripcion]);
    res.status(201).json({ id: result.insertId, ...req.body });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 🪜 ACTUALIZAR UN PASO
router.put("/:id_paso", async (req, res) => {
  const { id_paso } = req.params;
  const { numero_paso, descripcion } = req.body;
  if (!numero_paso || !descripcion) {
    return res.status(400).json({ error: "numero_paso y descripcion son requeridos" });
  }
  try {
    const sql = "UPDATE Pasos SET numero_paso=?, descripcion=? WHERE id_paso=?";
    await db.query(sql, [numero_paso, descripcion, id_paso]);
    res.json({ mensaje: "Paso actualizado correctamente" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 🪜 ELIMINAR UN PASO
router.delete("/:id_paso", async (req, res) => {
  const { id_paso } = req.params;
  try {
    await db.query("DELETE FROM Pasos WHERE id_paso=?", [id_paso]);
    res.json({ mensaje: "Paso eliminado correctamente" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;