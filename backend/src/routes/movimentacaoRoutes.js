
import express from "express";
import { movimentarEstoque } from "../controllers/movimentacaoController.js";
import { verificarToken } from "../middlewares/auth.js";

const router = express.Router();

router.post("/", verificarToken, movimentarEstoque);

export default router;
