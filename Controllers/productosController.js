import pool from "../Database/conexion.js";

export const getProductos = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM productos");
    res.json(rows);
  } catch (error) {
    console.error("Error al obtener productos:", error);
    res.status(500).json({ mensaje: "Error al obtener productos" });
  }
};

export const getProductoById = async (req, res) => {
  const { id } = req.params;
    try {
    const [rows] = await pool.query("SELECT * FROM productos WHERE id = ?", [id]);
    if (rows.length === 0) {
      return res.status(404).json({ mensaje: "Producto no encontrado" });
    }
    res.json(rows[0]);
    } catch (error) {
    console.error("Error al obtener producto por ID:", error);
    res.status(500).json({ mensaje: "Error interno del servidor" });
  }
};

export const crearProducto = async (req, res) => {
  const { nombre, categoria, precio, stock } = req.body;

  if (!nombre) {
    return res.status(400).json({ mensaje: "El nombre del producto es obligatorio" });
  }

  if (!categoria) {
    return res.status(400).json({ mensaje: "La categoría del producto es obligatoria" });
  }

  if (precio <= 0) {
    return res.status(400).json({ mensaje: "El precio debe ser mayor a 0" });
  }

  if (stock <= 0) {
    return res.status(400).json({ mensaje: "El stock no puede ser negativo" });
  }

  try {
    const [result] = await pool.query(
      "INSERT INTO productos (nombre, categoria, precio, stock) VALUES (?, ?, ?, ?)",
      [nombre, categoria, precio, stock]
    );
    res.status(201).json({ mensaje: "Producto creado", id: result.insertId });
  } catch (error) {
    console.error("Error al crear producto:", error);
    res.status(500).json({ mensaje: "Error al crear producto" });
  }
};

export const actualizarProducto = async (req, res) => {
  const { id } = req.params;
  const { nombre, categoria, precio, stock } = req.body;

  if (!nombre) {
    return res.status(400).json({ mensaje: "El nombre del producto es obligatorio" });
  }

  if (!categoria) {
    return res.status(400).json({ mensaje: "La categoría del producto es obligatoria" });
  }

  if (precio <= 0) {
    return res.status(400).json({ mensaje: "El precio debe ser mayor a 0" });
  }

  if (stock < 0) {
    return res.status(400).json({ mensaje: "El stock no puede ser negativo" });
  }

    try {
    const [result] = await pool.query(
      "UPDATE productos SET nombre = ?, categoria = ?, precio = ?, stock = ? WHERE id = ?",
      [nombre, categoria, precio, stock, id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ mensaje: "Producto no encontrado" });
    }
    res.json({ mensaje: "Producto actualizado" });
    } catch (error) {
    console.error("Error al actualizar producto:", error);
    res.status(500).json({ mensaje: "Error interno del servidor" });
  }
};

export const eliminarProducto = async (req, res) => {
  const { id } = req.params;
  try {
    const [result] = await pool.query("DELETE FROM productos WHERE id = ?", [id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ mensaje: "Producto no encontrado" });
    }
    res.json({ mensaje: "Producto eliminado" });
  } catch (error) {
    console.error("Error al eliminar producto:", error);
    res.status(500).json({ mensaje: "Error interno del servidor" });
  }
};
