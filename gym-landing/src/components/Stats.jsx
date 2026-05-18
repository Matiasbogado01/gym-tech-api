export default function Stats() {
  return (
    <section className="py-16 px-10 grid md:grid-cols-3 gap-8 text-center">
      <div className="bg-zinc-900 p-6 rounded-xl">
        <h3 className="text-3xl font-bold text-yellow-400">+500</h3>
        <p className="text-gray-400">Usuarios activos</p>
      </div>

      <div className="bg-zinc-900 p-6 rounded-xl">
        <h3 className="text-3xl font-bold text-green-400">+120</h3>
        <p className="text-gray-400">Clases mensuales</p>
      </div>

      <div className="bg-zinc-900 p-6 rounded-xl">
        <h3 className="text-3xl font-bold text-blue-400">98%</h3>
        <p className="text-gray-400">Satisfacción</p>
      </div>
    </section>
  );
}