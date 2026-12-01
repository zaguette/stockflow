import { prisma } from "./config/prisma.js";
import express from "express";
import cors from "cors";
import "dotenv/config";
import authRoutes from "./routes/authRoutes.js";
import produtoRoutes from "./routes/produtoRoutes.js";
import movimentacaoRoutes from "./routes/movimentacaoRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/produtos", produtoRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/movimentacoes", movimentacaoRoutes);

app.get("/", (req, res) => {
  res.status(200).json({
    mensagem: "API StockFlow funcionando!",
  });
});

app.get("/db-check", async (req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;

    res.status(200).json({
      mensagem: "Conexão com o banco de dados realizada com sucesso!",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      mensagem: "Erro ao conectar com o banco de dados.",
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor StockFlow rodando na porta ${PORT}`);
});
