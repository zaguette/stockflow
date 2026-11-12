import express from "express";
import {
  cadastrarProduto,
  listarProdutos,
} from "../controllers/produtoController.js";

import { verificarToken } from "../middlewares/auth.js";

const router = express.Router();

router.post("/", verificarToken, cadastrarProduto);
router.get("/", verificarToken, listarProdutos);

export default router;