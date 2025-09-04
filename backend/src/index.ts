import express = require("express");
import cors = require("cors");

const app = express();
const PORT = 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Rota inicial
app.get("/", (req, res) => {
  res.send("API rodando com Express + TypeScript (CommonJS) 🚀");
});

// Exemplo GET
app.get("/cursos", (req, res) => {
  res.json([
    { nome: "JavaScript Básico", duracao: "20h" },
    { nome: "TypeScript Avançado", duracao: "30h" }
  ]);
});

// Exemplo POST
app.post("/cursos", (req, res) => {
  const { nome, duracao } = req.body;
  res.json({ message: "Curso cadastrado!", curso: { nome, duracao } });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
