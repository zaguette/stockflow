
import { useEffect, useState } from "react";
import api from "../services/api";

function Produtos({ aoSair }) {
  const [produtos, setProdutos] = useState([]);
  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [quantidade, setQuantidade] = useState("");
  const [preco, setPreco] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [carregando, setCarregando] = useState(false);

  async function carregarProdutos() {
    try {
      const resposta = await api.get("/produtos");
      setProdutos(resposta.data.produtos);
    } catch (error) {
      setMensagem("Não foi possível carregar os produtos.");
    }
  }

  useEffect(() => {
    carregarProdutos();
  }, []);

  async function cadastrarProduto(event) {
    event.preventDefault();
    setMensagem("");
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
        error.response?.data?.mensagem ||
        "Erro ao cadastrar produto."
      );
    } finally {
      setCarregando(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-800 mb-2">
          Meus produtos
        </h1>

        <p className="text-slate-500 mb-8">
          Organize e acompanhe seu estoque.
        </p>

        <div className="bg-white rounded-2xl shadow p-6 mb-8">
          <h2 className="text-xl font-semibold mb-5">
            Cadastrar produto
          </h2>

          <form onSubmit={cadastrarProduto} className="grid gap-4 md:grid-cols-2">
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

            <button
  onClick={aoSair}
  className="mb-6 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg px-4 py-2"
>
  Sair da conta
</button>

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
              className="md:col-span-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg p-3 font-semibold disabled:opacity-50"
            >
              {carregando ? "Salvando..." : "Cadastrar produto"}
            </button>
          </form>

          {mensagem && (
            <p className="mt-4 text-center text-blue-700">
              {mensagem}
            </p>
          )}
        </div>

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
                  className="border rounded-lg p-4 flex justify-between items-center"
                >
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
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

export default Produtos;
