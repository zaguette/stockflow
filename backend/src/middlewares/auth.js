
import jwt from "jsonwebtoken";

export function verificarToken(req, res, next) {
  const autorizacao = req.headers.authorization;

  if (!autorizacao || !autorizacao.startsWith("Bearer ")) {
    return res.status(401).json({
      mensagem: "Acesso não autorizado. Faça login.",
    });
  }

  const token = autorizacao.split(" ")[1];

  try {
    const dados = jwt.verify(token, process.env.JWT_SECRET);

    req.usuarioId = dados.id;

    next();
  } catch (error) {
    return res.status(401).json({
      mensagem: "Token inválido ou expirado.",
    });
  }
}
