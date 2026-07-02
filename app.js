import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import productosRouter from './routes/productosRouter.js';
import { loggerMiddleware } from './middlewares/loger.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(loggerMiddleware);


app.use('/productos', productosRouter);

app.use((req, res) => {
  res.status(404).json({ mensaje: "Ruta no encontrada" });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ mensaje: "Error interno del servidor" });
});

const PORT = process.env.PORT;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});