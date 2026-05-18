import { Link } from "react-router-dom";

export default function Navbar() {
  const token = localStorage.getItem("token");

  return (
    <div className="bg-zinc-900 px-8 py-4 flex justify-between items-center">
      
      <Link to="/" className="text-yellow-400 font-bold text-xl">
        GYM TECH
      </Link>

      <div className="flex gap-4">
        {!token ? (
          <Link to="/login" className="text-white">
            Login
          </Link>
        ) : (
          <>
            <Link to="/dashboard" className="text-white">
              Dashboard
            </Link>

            <button
              onClick={() => {
                localStorage.removeItem("token");
                window.location.href = "/";
              }}
              className="text-red-400"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </div>
  );
}