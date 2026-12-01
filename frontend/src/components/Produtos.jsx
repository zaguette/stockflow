
import { useEffect, useState } from "react";
import api from "../services/api";

function Produtos({ aoSair }) {
  const [produtos, setProdutos] = useState([]);
  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [quantidade, setQuantidade] = useState("");
  const [preco, setPreco] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [erro, setErro] = useState(false);
  const [carregando, setCarregando] = useState(false);

  const [produtoSelecionado, setProdutoSelecionado] = useState(null);
  const [tipoMovimentacao, setTipoMovimentacao] = useState("");
  const [quantidadeMovimentacao, setQuantidadeMovimentacao] = useState("");

  async function carregarProdutos() {
    try {
      const resposta = await api.get("/produtos");
      setProdutos(resposta.data.produtos);
    } catch (error) {
      setMensagem("Não foi possível carregar os produtos.");
      setErro(true);
    }
  }

  useEffect(() => {
    carregarProdutos();
  }, []);

  async function cadastrarProduto(event) {
    event.preventDefault();
    setMensagem("");
    setErro(false);
    setCarregando(true);

    try {
      const resposta = await api.post("/produtos", {
        nome,
        descricao,
        quantidade: Number(quantidade),
        preco: Number(preco),
      });

      setMensagem(resposta.data.mensagem);
      setNome("");
      setDescricao("");
      setQuantidade("");
      setPreco("");

      await carregarProdutos();
    } catch (error) {
      setMensagem(
        error.response?.data?.mensagem || "Erro ao cadastrar produto."
      );
      setErro(true);
    } finally {
      setCarregando(false);
    }
  }

  async function movimentarEstoque(event) {
    event.preventDefault();
    setMensagem("");
    setErro(false);
    setCarregando(true);

    try {
      const resposta = await api.post("/movimentacoes", {
        produtoId: produtoSelecionado,
        tipo: tipoMovimentacao,
        quantidade: Number(quantidadeMovimentacao),
      });

      setMensagem(resposta.data.mensagem);
      setErro(false);
      setProdutoSelecionado(null);
      setTipoMovimentacao("");
      setQuantidadeMovimentacao("");

      await carregarProdutos();
    } catch (error) {
      setMensagem(
        error.response?.data?.mensagem || "Erro ao realizar movimentação."
      );
      setErro(true);
    } finally {
      setCarregando(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">
              Meus produtos
            </h1>
            <p className="text-slate-500">
              Organize e acompanhe seu estoque.
            </p>
          </div>

          <button
            onClick={aoSair}
            className="bg-slate-200 rounded-lg px-4 py-2"
          >
            Sair da conta
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow p-6 mb-8">
          <h2 className="text-xl font-semibold mb-5">
            Cadastrar produto
          </h2>

          <form
            onSubmit={cadastrarProduto}
            className="grid gap-4 md:grid-cols-2"
          >
            <input
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              placeholder="Nome do produto"
              required
              className="border rounded-lg p-3"
            />

            <input
              value={descricao}
              onChange={(e) => setDescricao(e.target.value)}
              placeholder="Descrição"
              className="border rounded-lg p-3"
            />

            <input
              type="number"
              min="0"
              step="1"
              value={quantidade}
              onChange={(e) => setQuantidade(e.target.value)}
              placeholder="Quantidade"
              required
              className="border rounded-lg p-3"
            />

            <input
              type="number"
              min="0"
              step="0.01"
              value={preco}
              onChange={(e) => setPreco(e.target.value)}
              placeholder="Preço"
              required
              className="border rounded-lg p-3"
            />

            <button
              type="submit"
              disabled={carregando}
              className="md:col-span-2 bg-blue-600 text-white rounded-lg p-3 font-semibold disabled:opacity-50"
            >
              {carregando ? "Salvando..." : "Cadastrar produto"}
            </button>
          </form>
        </div>

        {mensagem && (
          <p
            className={`mb-4 text-center font-semibold ${
              erro ? "text-red-600" : "text-green-600"
            }`}
          >
            {mensagem}
          </p>
        )}

        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-xl font-semibold mb-5">
            Estoque cadastrado
          </h2>

          {produtos.length === 0 ? (
            <p className="text-slate-500">
              Nenhum produto cadastrado.
            </p>
          ) : (
            <div className="space-y-3">
              {produtos.map((produto) => (
                <div
                  key={produto.id}
                  className="border rounded-lg p-4"
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="font-semibold">{produto.nome}</h3>
                      <p className="text-sm text-slate-500">
                        {produto.descricao}
                      </p>
                      <p className="text-sm mt-1">
                        Quantidade: {produto.quantidade}
                      </p>
                    </div>

                    <strong className="text-blue-700">
                      R$ {Number(produto.preco).toFixed(2)}
                    </strong>
                  </div>

                  <div className="flex gap-2 mt-4">
                    <button
                      type="button"
                      onClick={() => {
                        setProdutoSelecionado(produto.id);
                        setTipoMovimentacao("ENTRADA");
                        setQuantidadeMovimentacao("");
                        setMensagem("");
                      }}
                      className="bg-green-600 text-white rounded-lg px-4 py-2"
                    >
                      Entrada
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setProdutoSelecionado(produto.id);
                        setTipoMovimentacao("SAIDA");
                        setQuantidadeMovimentacao("");
                        setMensagem("");
                      }}
                      className="bg-red-600 text-white rounded-lg px-4 py-2"
                    >
                      Saída
                    </button>
                  </div>

                  {produtoSelecionado === produto.id && (
                    <form
                      onSubmit={movimentarEstoque}
                      className="mt-4 flex gap-2"
                    >
                      <input
                        type="number"
                        min="1"
                        step="1"
                        required
                        value={quantidadeMovimentacao}
                        onChange={(e) =>
                          setQuantidadeMovimentacao(e.target.value)
                        }
                        placeholder="Quantidade"
                        className="border rounded-lg p-2 w-full"
                      />

                      <button
                        type="submit"
                        disabled={carregando}
                        className="bg-blue-600 text-white rounded-lg px-4 py-2 disabled:opacity-50"
                      >
                        Confirmar
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setProdutoSelecionado(null);
                          setMensagem("");
                        }}
                        className="bg-slate-200 rounded-lg px-4 py-2"
                      >
                        Cancelar
                      </button>
                    </form>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

export default Produtos;

