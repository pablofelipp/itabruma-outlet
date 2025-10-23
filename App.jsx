import React, { useState } from "react";
import logo from "/logo.png";

import Inventory from "./inventory/Inventory";

export default function App() {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("itabruma_user")) || null
  );

  const DEFAULT_USER = { username: "admin", password: "itabruma123" };

  function handleLogin(e) {
    e.preventDefault();
    const fd = new FormData(e.target);
    const username = fd.get("username").trim();
    const password = fd.get("password").trim();

    if (
      username === DEFAULT_USER.username &&
      password === DEFAULT_USER.password
    ) {
      const userData = { username };
      localStorage.setItem("itabruma_user", JSON.stringify(userData));
      setUser(userData);
    } else {
      alert("Usuário ou senha incorretos!");
    }
  }

  function logout() {
    localStorage.removeItem("itabruma_user");
    setUser(null);
  }

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col items-center justify-center">
      {!user ? (
        <div className="bg-gray-800 p-6 rounded-xl shadow-lg w-full max-w-sm">
          <div className="flex flex-col items-center mb-4">
            <img src={logo} alt="Itabruma Outlet" className="w-24 mb-3" />
            <h1 className="text-2xl font-bold text-orange-500">
              Itabruma Outlet
            </h1>
            <p className="text-gray-400 text-sm">Painel de Controle</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-3">
            <input
              type="text"
              name="username"
              placeholder="Usuário"
              className="w-full p-2 rounded bg-gray-700 border border-gray-600"
            />
            <input
              type="password"
              name="password"
              placeholder="Senha"
              className="w-full p-2 rounded bg-gray-700 border border-gray-600"
            />
            <button
              type="submit"
              className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 rounded-lg"
            >
              Entrar
            </button>
          </form>
        </div>
      ) : (
        <div className="w-full max-w-3xl bg-gray-800 p-6 rounded-xl shadow-lg">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-3">
              <img src={logo} alt="Itabruma" className="w-12 h-12 rounded" />
              <div>
                <h1 className="text-2xl font-bold text-orange-500">
                  Itabruma Outlet
                </h1>
                <p className="text-gray-400 text-sm">
                  Painel de Estoque e Vendas
                </p>
              </div>
            </div>
            <button
              onClick={logout}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
            >
              Sair
            </button>
          </div>

          <div className="text-gray-300">
  <p className="mb-3">📦 Controle de Estoque:</p>
  <div className="bg-gray-900 p-4 rounded-lg">
    <Inventory />
  </div>
</div>


          <footer className="text-center text-sm text-gray-500 mt-6">
            © Itabruma Outlet — Atendimento via{" "}
            <a
              href="https://wa.me/5531972204775"
              target="_blank"
              className="text-orange-500 underline"
            >
              WhatsApp
            </a>
          </footer>
        </div>
      )}
    </div>
  );
}
