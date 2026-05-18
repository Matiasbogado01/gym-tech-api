const benefits = [
  {
    icon: "🔑",
    title: "Acceso con QR dinámico",
    description:
      "Cada socio genera su QR de acceso. Validación instantánea en recepción. Bloqueo automático ante deudas.",
  },
  {
    icon: "🏋️",
    title: "Smart Training",
    description:
      "Coaches asignan rutinas personalizadas. Los socios registran sus cargas y superan sus marcas personales.",
  },
  {
    icon: "📅",
    title: "Agenda de clases",
    description:
      "Calendario semanal con control de aforo. Reservas, listas de espera y gestión de cancelaciones automática.",
  },
  {
    icon: "💳",
    title: "Cobros automáticos",
    description:
      "Integración con MercadoPago y Stripe. Renovaciones automáticas y alertas de vencimiento.",
  },
  {
    icon: "🛒",
    title: "Punto de Venta",
    description:
      "Vendé suplementos y bebidas directamente desde el panel. Stock en tiempo real con alertas.",
  },
  {
    icon: "📊",
    title: "Analítica con Power BI",
    description:
      "Conectá tus datos a Power BI. Churn rate, ingresos, asistencia y más KPIs para tomar decisiones.",
  },
];

const BenefitsSection = () => {
  return (
    <section className="bg-black text-white py-20 px-6">
      <div className="max-w-6xl mx-auto">
        
        {/* TITULO */}
        <div className="mb-12">
          <p className="text-[#d9ff00] uppercase text-sm tracking-widest mb-3">
            Funcionalidades
          </p>

          <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">
            TODO LO QUE <br /> NECESITÁS
          </h2>
        </div>

        {/* GRID */}
        <div className="grid md:grid-cols-3 border border-gray-800 rounded-xl overflow-hidden">
          {benefits.map((item, index) => (
            <div
              key={index}
              className="p-6 border border-gray-800 hover:bg-[#0f0f0f] transition"
            >
              <div className="text-2xl mb-4">{item.icon}</div>

              <h3 className="font-semibold mb-2">{item.title}</h3>

              <p className="text-gray-400 text-sm">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;