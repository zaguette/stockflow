import express from "express";
import { cadastrar, login } from "../controllers/authController.js";
import { verificarToken } from "../middlewares/auth.js";

const router = express.Router();

router.post("/register", cadastrar);
router.post("/login", login);

router.get("/me", verificarToken, (req, res) => {
  res.status(200).json({
    mensagem: "Usuário autenticado!",
    usuarioId: req.usuarioId,
  });
});

export default router;