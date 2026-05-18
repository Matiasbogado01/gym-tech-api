export default function PlansPanel({ plans }) {
  return (
    <div>
      <h2 className="text-2xl mb-6 text-green-400">Planes</h2>

      <div className="grid md:grid-cols-3 gap-6">
        {plans.map((p) => (
          <div key={p.id} className="bg-zinc-900 p-6 rounded-xl">
            <h3 className="font-bold">{p.name}</h3>
            <p className="text-2xl text-green-400">${p.price}</p>
            <p className="text-gray-400">{p.durationDays} días</p>
{activePlan === p.id ? (
  <div className="bg-green-500 text-black text-center py-2 rounded">
    Plan activo ✅
  </div>
) : (
  <button className="bg-green-400 w-full py-2 rounded">
    Suscribirme
  </button>
)}
          </div>
        ))}
      </div>
    </div>
  );
}