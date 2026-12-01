
import { prisma } from "../config/prisma.js";

export async function cadastrarProduto(req, res) {
  try {
    const { nome, descricao, quantidade, preco } = req.body;

    if (!nome || preco === undefined || quantidade === undefined) {
      return res.status(400).json({
        mensagem: "Informe nome, quantidade e preço.",
      });
    }

    if (
      typeof nome !== "string" ||
      !nome.trim() ||
      !Number.isInteger(quantidade) ||
      quantidade < 0 ||
      !Number.isFinite(Number(preco)) ||
      Number(preco) < 0
    ) {
      return res.status(400).json({
        mensagem: "Verifique os dados informados.",
      });
    }

    const produto = await prisma.produto.create({
      data: {
        nome: nome.trim(),
        descricao: descricao?.trim() || null,
        quantidade,
        preco: Number(preco),
        usuarioId: req.usuarioId,
      },
    });

    return res.status(201).json({
      mensagem: "Produto cadastrado com sucesso!",
      produto,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      mensagem: "Erro interno ao cadastrar produto.",
    });
  }
}

export async function listarProdutos(req, res) {
  try {
    const produtos = await prisma.produto.findMany({
      where: {
        usuarioId: req.usuarioId,
      },
      orderBy: {
        criadoEm: "desc",
      },
    });

    return res.status(200).json({
      mensagem: "Produtos encontrados com sucesso!",
      produtos,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      mensagem: "Erro ao listar produtos.",
    });
  }
}

export async function editarProduto(req, res) {
  try {
    const { id } = req.params;
    const { nome, descricao, quantidade, preco } = req.body;

    if (
      !nome ||
      !nome.trim() ||
      !Number.isInteger(quantidade) ||
      quantidade < 0 ||
      !Number.isFinite(Number(preco)) ||
      Number(preco) < 0
    ) {
      return res.status(400).json({
        mensagem: "Verifique os dados informados.",
      });
    }

    const resultado = await prisma.produto.updateMany({
      where: {
        id,
        usuarioId: req.usuarioId,
      },
      data: {
        nome: nome.trim(),
        descricao: descricao?.trim() || null,
        quantidade,
        preco: Number(preco),
      },
    });

    if (resultado.count === 0) {
      return res.status(404).json({
        mensagem: "Produto não encontrado.",
      });
    }

    const produto = await prisma.produto.findUnique({
      where: { id },
    });

    return res.status(200).json({
      mensagem: "Produto atualizado com sucesso!",
      produto,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      mensagem: "Erro ao editar produto.",
    });
  }
}

export async function excluirProduto(req, res) {
  try {
    const { id } = req.params;

    const resultado = await prisma.produto.deleteMany({
      where: {
        id,
        usuarioId: req.usuarioId,
      },
    });

    if (resultado.count === 0) {
      return res.status(404).json({
        mensagem: "Produto não encontrado.",
      });
    }

    return res.status(200).json({
      mensagem: "Produto excluído com sucesso!",
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      mensagem: "Erro ao excluir produto.",
    });
  }
}
