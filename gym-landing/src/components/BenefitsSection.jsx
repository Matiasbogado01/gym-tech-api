const benefits = [
  {
    title: "Entrenadores Profesionales",
    text: "Equipo certificado que te acompaña en cada etapa de tu progreso.",
    icon: "🏋️",
  },
  {
    title: "Planes Personalizados",
    text: "Rutinas adaptadas a tus objetivos y condición física.",
    icon: "📋",
  },
  {
    title: "Clases Grupales",
    text: "Ambiente motivador con distintas disciplinas.",
    icon: "🤝",
  },
  {
    title: "Equipamiento Moderno",
    text: "Máquinas de última generación para mejores resultados.",
    icon: "⚙️",
  },
  {
    title: "Seguimiento",
    text: "Control de evolución y métricas de progreso.",
    icon: "📈",
  },
  {
    title: "Horarios Flexibles",
    text: "Abrimos todos los días para adaptarnos a vos.",
    icon: "⏱️",
  },
];

export default function BenefitsSection() {
  return (
    <section className="py-20 bg-gray-100">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">
          Beneficios de entrenar con nosotros
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((b, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition"
            >
              <div className="text-4xl mb-4">{b.icon}</div>

              <h3 className="text-xl font-semibold mb-2">
                {b.title}
              </h3>

              <p className="text-gray-600">
                {b.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
