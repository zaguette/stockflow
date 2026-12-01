import express from "express";
import {
  cadastrarProduto,
  listarProdutos,
  editarProduto,
  excluirProduto,
} from "../controllers/produtoController.js";

import { verificarToken } from "../middlewares/auth.js";

const router = express.Router();

router.post("/", verificarToken, cadastrarProduto);
router.get("/", verificarToken, listarProdutos);
router.put("/:id", verificarToken, editarProduto);
router.delete("/:id", verificarToken, excluirProduto);

export default router;