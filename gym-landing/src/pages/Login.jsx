import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:3001/auth/login",
        {
          email,
          password,
        }
      );

      console.log(res.data);

      localStorage.setItem(
        "token",
        res.data.access_token
      );

      navigate("/dashboard");

    } catch (error) {
      console.log(error);
      console.log(error.response?.data);

      alert("Error al iniciar sesión");
    }
  };

  return (
    <div className="flex flex-col gap-6 justify-center items-center h-screen bg-black text-white">

      <form
        onSubmit={handleLogin}
        className="bg-zinc-900 p-6 rounded w-80"
      >
        <h2 className="mb-4 text-xl">
          Iniciar sesión
        </h2>

        <input
          type="email"
          placeholder="Email"
          className="w-full mb-3 p-2 bg-zinc-800"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Contraseña"
          className="w-full mb-3 p-2 bg-zinc-800"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
        />

        <button
          className="w-full bg-yellow-400 text-black p-2"
        >
          Ingresar
        </button>
      </form>

      <button
        onClick={()=>navigate("/qr-login")}
        className="text-sm text-purple-400 underline"
      >
        Ingresar con QR
      </button>

    </div>
  );
}