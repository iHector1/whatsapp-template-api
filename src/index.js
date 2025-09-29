import express from "express";
import morgan from "morgan";
import templatesRouter from "./routes/templates.js";
import dotenv from 'dotenv';
dotenv.config();

const app = express();
app.use(express.json());
app.use(morgan("dev"));

// Salud
app.get("/health", (_req, res) => {
  res.json({ ok: true, name: "whatsapp-template-api", version: "1.0.0" });
});

// Rutas de envío de plantillas
app.use("/v1/messages", templatesRouter);

// Arranque
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`[API] Listening on http://localhost:${PORT}`);
});
