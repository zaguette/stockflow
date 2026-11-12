
import { useState } from "react";
import api from "./services/api";

function App() {
  const [modo, setModo] = useState("login");
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [carregando, setCarregando] = useState(false);

  async function enviarFormulario(event) {
    event.preventDefault();
    setMensagem("");
    setCarregando(true);

    try {
      if (modo === "cadastro") {
        const resposta = await api.post("/auth/register", {
          nome,
          email,
          senha,
        });

        setMensagem(resposta.data.mensagem);
        setModo("login");
        setNome("");
        setSenha("");
      } else {
        const resposta = await api.post("/auth/login", {
          email,
          senha,
        });

        localStorage.setItem("stockflow_token", resposta.data.token);
        localStorage.setItem(
          "stockflow_usuario",
          JSON.stringify(resposta.data.usuario)
        );

        setMensagem(`Bem-vindo(a), ${resposta.data.usuario.nome}!`);
        setSenha("");
      }
    } catch (error) {
      setMensagem(
        error.response?.data?.mensagem ||
        "Não foi possível realizar a operação."
      );
    } finally {
      setCarregando(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-100 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        <h1 className="text-3xl font-bold text-slate-800 text-center">
          StockFlow
        </h1>

        <p className="text-slate-500 text-center mt-2 mb-8">
          {modo === "login"
            ? "Entre na sua conta para gerenciar seu estoque."
            : "Crie sua conta para começar."}
        </p>

        <form onSubmit={enviarFormulario} className="space-y-5">
          {modo === "cadastro" && (
            <div>
              <label className="block text-sm font-medium mb-2">
                Nome
              </label>
              <input
                type="text"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                required
                className="w-full border border-slate-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="Seu nome"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium mb-2">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full border border-slate-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="seu@email.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Senha
            </label>
            <input
              type="password"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              required
              minLength={8}
              className="w-full border border-slate-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="Mínimo de 8 caracteres"
            />
          </div>

          {mensagem && (
            <p className="text-sm text-center text-blue-700">
              {mensagem}
            </p>
          )}

          <button
            type="submit"
            disabled={carregando}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg p-3 transition disabled:opacity-50"
          >
            {carregando
              ? "Aguarde..."
              : modo === "login"
                ? "Entrar"
                : "Criar conta"}
          </button>
        </form>

        <p className="text-center text-sm text-slate-600 mt-6">
          {modo === "login"
            ? "Ainda não tem uma conta?"
            : "Já possui uma conta?"}

          <button
            type="button"
            onClick={() => {
              setModo(modo === "login" ? "cadastro" : "login");
              setMensagem("");
            }}
            className="text-blue-600 font-semibold ml-1 hover:underline"
          >
            {modo === "login" ? "Cadastre-se" : "Faça login"}
          </button>
        </p>
      </div>
    </main>
  );
}

export default App;

