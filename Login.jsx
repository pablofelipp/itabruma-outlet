import { useState } from "react";

export default function Login({ onLogin }) {
  const [user, setUser] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    if (user === "admin" && password === "itabruma123") {
      onLogin();
    } else {
      setError("Usuário ou senha incorretos!");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white">
      <img src="/logo.png" alt="Logo" className="mb-6 w-32" />
      <h1 className="text-2xl mb-4">Itabruma Outlet</h1>
      <input
        type="text"
        placeholder="Usuário"
        value={user}
        onChange={(e) => setUser(e.target.value)}
        className="p-2 mb-2 rounded text-black"
      />
      <input
        type="password"
        placeholder="Senha"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="p-2 mb-2 rounded text-black"
      />
      {error && <p className="text-red-500 mb-2">{error}</p>}
      <button
        onClick={handleLogin}
        className="bg-orange-500 px-4 py-2 rounded hover:bg-orange-600"
      >
        Entrar
      </button>
    </div>
  );
}
