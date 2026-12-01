
import { prisma } from "../config/prisma.js";

export async function movimentarEstoque(req, res) {
  try {
    const { produtoId, tipo, quantidade } = req.body;

    // Validar os dados recebidos
    if (
      !produtoId ||
      !["ENTRADA", "SAIDA"].includes(tipo) ||
      !Number.isInteger(quantidade) ||
      quantidade <= 0
    ) {
      return res.status(400).json({
        mensagem: "Informe produto, tipo e quantidade válida.",
      });
    }

    // Verificar se o produto pertence ao usuário
    const produto = await prisma.produto.findFirst({
      where: {
        id: produtoId,
        usuarioId: req.usuarioId,
      },
    });

    if (!produto) {
      return res.status(404).json({
        mensagem: "Produto não encontrado.",
      });
    }

    // Impedir saída maior que o estoque disponível
    if (tipo === "SAIDA" && quantidade > produto.quantidade) {
      return res.status(400).json({
        mensagem: "Estoque insuficiente!",
      });
    }

    // Atualizar estoque e registrar movimentação
    const movimentacao = await prisma.$transaction(async (tx) => {
      const novaQuantidade =
        tipo === "ENTRADA"
          ? produto.quantidade + quantidade
          : produto.quantidade - quantidade;

      await tx.produto.update({
        where: {
          id: produtoId,
        },
        data: {
          quantidade: novaQuantidade,
        },
      });

      return tx.movimentacao.create({
        data: {
          produtoId,
          usuarioId: req.usuarioId,
          tipo,
          quantidade,
        },
      });
    });

    return res.status(201).json({
      mensagem: "Movimentação realizada com sucesso!",
      movimentacao,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      mensagem: "Erro ao movimentar estoque.",
    });
  }
}

