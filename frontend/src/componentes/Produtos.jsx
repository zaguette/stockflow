


async function movimentarEstoque(event) {
  event.preventDefault();
  setCarregando(true);
  setMensagem("");
  setErro(false);

  try {
    const resposta = await api.post("/movimentacoes", {
      produtoId: produtoSelecionado,
      tipo: tipoMovimentacao,
      quantidade: Number(quantidadeMovimentacao),
    });

    await carregarProdutos();

    setMensagem("Movimentação realizada com sucesso!");
    setErro(false);

    setProdutoSelecionado(null);
    setTipoMovimentacao("");
    setQuantidadeMovimentacao("");

  } catch (error) {
    console.log(error.response?.data);

    setMensagem(
      error.response?.data?.mensagem || "Erro ao realizar movimentação."
    );
    setErro(true);

  } finally {
    setCarregando(false);
  }
}
