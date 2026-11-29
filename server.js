const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

// Configurações básicas
app.use(cors());
app.use(express.json({ limit: "20mb" }));

// Verificação do servidor
app.get("/", (req, res) => {
  res.json({
    plataforma: "VERTEX AI STUDIO",
    status: "online",
    mensagem: "Servidor iniciado com sucesso!"
  });
});

// Verificação de saúde
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    servico: "Vertex AI Studio"
  });
});

// Rota inicial de transformação de vídeo
app.post("/api/video/transform", (req, res) => {
  res.status(501).json({
    sucesso: false,
    mensagem: "Motor de inteligência artificial ainda não conectado."
  });
});

// Inicializaç…
