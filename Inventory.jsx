import React, { useEffect, useState } from "react";
import { Search } from "lucide-react"; // ícone de lupa

export default function Inventory() {
  const [produtos, setProdutos] = useState([]);
  const [form, setForm] = useState({ quantidade: "", item: "", valor: "" });
  const [editIndex, setEditIndex] = useState(null);
  const [busca, setBusca] = useState("");

  // Carregar dados do localStorage
  useEffect(() => {
    const dados = localStorage.getItem("itabruma_estoque");
    if (dados) setProdutos(JSON.parse(dados));
  }, []);

  // Salvar dados no localStorage
  useEffect(() => {
    localStorage.setItem("itabruma_estoque", JSON.stringify(produtos));
  }, [produtos]);

  // Adicionar ou editar produto
  function handleSubmit(e) {
    e.preventDefault();
    const { quantidade, item, valor } = form;

    if (!quantidade || !item || !valor) {
      alert("Preencha todos os campos!");
      return;
    }

    const novo = {
      quantidade: parseFloat(quantidade),
      item,
      valor: parseFloat(valor),
    };

    if (editIndex !== null) {
      const atualizados = [...produtos];
      atualizados[editIndex] = novo;
      setProdutos(atualizados);
      setEditIndex(null);
    } else {
      setProdutos([...produtos, novo]);
    }

    setForm({ quantidade: "", item: "", valor: "" });
  }

  function excluirProduto(index) {
    if (window.confirm("Deseja excluir este produto?")) {
      setProdutos(produtos.filter((_, i) => i !== index));
    }
  }

  function editarProduto(index) {
    const p = produtos[index];
    setForm({
      quantidade: p.quantidade,
      item: p.item,
      valor: p.valor,
    });
    setEditIndex(index);
  }

  // Filtrar produtos pela barra de pesquisa
  const produtosFiltrados = produtos.filter((p) =>
    p.item.toLowerCase().includes(busca.toLowerCase())
  );

  // Calcular total geral
  const totalGeral = produtos.reduce(
    (acc, p) => acc + p.quantidade * p.valor,
    0
  );

  return (
    <div className="space-y-6 text-gray-100">
      {/* Formulário */}
      <form
        onSubmit={handleSubmit}
        className="bg-gray-900 p-4 rounded-lg flex flex-wrap gap-3 items-end"
      >
        <div className="flex flex-col flex-1 min-w-[100px]">
          <label className="text-sm text-gray-400">Quantidade</label>
          <input
            type="number"
            value={form.quantidade}
            onChange={(e) =>
              setForm({ ...form, quantidade: e.target.value })
            }
            className="p-2 rounded bg-gray-800 border border-gray-700"
          />
        </div>

        <div className="flex flex-col flex-1 min-w-[200px]">
          <label className="text-sm text-gray-400">Item</label>
          <input
            type="text"
            value={form.item}
            onChange={(e) => setForm({ ...form, item: e.target.value })}
            className="p-2 rounded bg-gray-800 border border-gray-700"
          />
        </div>

        <div className="flex flex-col flex-1 min-w-[120px]">
          <label className="text-sm text-gray-400">Valor (R$)</label>
          <input
            type="number"
            step="0.01"
            value={form.valor}
            onChange={(e) => setForm({ ...form, valor: e.target.value })}
            className="p-2 rounded bg-gray-800 border border-gray-700"
          />
        </div>

        <button
          type="submit"
          className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-2 rounded-lg"
        >
          {editIndex !== null ? "Atualizar" : "Adicionar"}
        </button>
      </form>

      {/* Barra de pesquisa */}
      <div className="flex items-center bg-gray-900 p-3 rounded-lg border border-gray-700">
        <Search className="text-gray-400 mr-2" size={18} />
        <input
          type="text"
          placeholder="Pesquisar item..."
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          className="w-full bg-transparent outline-none text-gray-200"
        />
      </div>

      {/* Tabela */}
      <div className="overflow-x-auto">
        <table className="w-full border border-gray-700 text-sm">
          <thead className="bg-gray-800">
            <tr>
              <th className="border border-gray-700 p-2">QUANTIDADE</th>
              <th className="border border-gray-700 p-2">ITENS</th>
              <th className="border border-gray-700 p-2">VALOR (R$)</th>
              <th className="border border-gray-700 p-2">TOTAL (R$)</th>
              <th className="border border-gray-700 p-2">AÇÕES</th>
            </tr>
          </thead>
          <tbody>
            {produtosFiltrados.length > 0 ? (
              produtosFiltrados.map((p, i) => (
                <tr key={i} className="text-center hover:bg-gray-800/60">
                  <td className="border border-gray-700 p-2">{p.quantidade}</td>
                  <td className="border border-gray-700 p-2">{p.item}</td>
                  <td className="border border-gray-700 p-2">
                    R$ {p.valor.toFixed(2)}
                  </td>
                  <td className="border border-gray-700 p-2 text-orange-400 font-semibold">
                    R$ {(p.quantidade * p.valor).toFixed(2)}
                  </td>
                  <td className="border border-gray-700 p-2 space-x-2">
                    <button
                      onClick={() => editarProduto(i)}
                      className="text-blue-400 hover:text-blue-500"
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => excluirProduto(i)}
                      className="text-red-400 hover:text-red-500"
                    >
                      Excluir
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="5"
                  className="p-3 text-gray-400 text-center italic"
                >
                  Nenhum produto encontrado.
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {produtos.length > 0 && (
          <div className="text-right mt-3 font-semibold text-orange-400">
            Total geral: R$ {totalGeral.toFixed(2)}
          </div>
        )}
      </div>
    </div>
  );
}
