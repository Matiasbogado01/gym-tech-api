import { useNavigate } from "react-router-dom";

export default function Sidebar({ setView }) {
  const navigate = useNavigate();

  return (
    <div className="w-64 bg-zinc-900 p-6 flex flex-col justify-between">
      
      <div>
        <h2 className="text-2xl font-bold text-yellow-400 mb-10">
          GYM TECH
        </h2>

        <nav className="flex flex-col gap-4">
          <button onClick={() => setView("classes")} className="text-left hover:text-yellow-400">
            🏋️ Clases
          </button>

          <button onClick={() => setView("plans")} className="text-left hover:text-green-400">
            💳 Planes
          </button>
        </nav>
      </div>

      <button
        onClick={() => {
          localStorage.removeItem("token");
          navigate("/");
        }}
        className="text-red-400 hover:underline"
      >
        Cerrar sesión
      </button>
    </div>
  );
}