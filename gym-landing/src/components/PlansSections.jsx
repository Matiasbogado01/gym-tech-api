import { Link } from "react-router-dom";

export default function PlansSection({ plans }) {
  const token = localStorage.getItem("token");

  return (
    <section className="px-10 py-16">
      <h2 className="text-3xl font-bold mb-10 text-green-400">
        Planes y precios
      </h2>

      <div className="grid md:grid-cols-3 gap-6">
        {plans.map((p) => (
          <div
            key={p.id}
            className="bg-zinc-900 p-6 rounded-xl border border-zinc-800 hover:border-green-400 transition"
          >
            <h3 className="text-xl font-bold mb-2">{p.name}</h3>

            <p className="text-3xl font-bold text-green-400 mb-3">
              ${p.price}
            </p>

            <p className="text-gray-400 mb-4">
              {p.durationDays} días
            </p>

            <Link
              to={token ? "/dashboard" : "/login"}
              className="block text-center bg-green-400 text-black py-2 rounded"
            >
              {token ? "Gestionar plan" : "Suscribirme"}
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}