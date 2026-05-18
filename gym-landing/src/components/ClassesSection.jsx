import { Link } from "react-router-dom";

export default function ClassesSection({ classes }) {
  const token = localStorage.getItem("token");

  return (
    <section className="px-10 py-16">
      <h2 className="text-3xl font-bold mb-10 text-yellow-400">
        Clases disponibles
      </h2>

      <div className="grid md:grid-cols-3 gap-6">
        {classes.map((c) => (
          <div
            key={c.id}
            className="bg-zinc-900 p-6 rounded-xl border border-zinc-800 hover:border-yellow-400 transition"
          >
            <h3 className="text-xl font-bold mb-2">{c.title}</h3>

            <p className="text-gray-400 text-sm mb-2">
              📅 {new Date(c.date).toLocaleString()}
            </p>

            <p className="text-gray-400 text-sm mb-4">
              👥 Capacidad: {c.capacity}
            </p>

            <Link
              to={token ? "/dashboard" : "/login"}
              className="block text-center bg-yellow-400 text-black py-2 rounded"
            >
              {token ? "Reservar en dashboard" : "Reservar"}
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}