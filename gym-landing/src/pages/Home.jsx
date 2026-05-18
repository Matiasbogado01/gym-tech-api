import { useEffect, useState } from "react";
import { getClasses } from "../services/classes.service";
import { getMemberships } from "../services/memberships.service";

import Hero from "../components/Hero";
import Stats from "../components/Stats";
import ClassesSection from "../components/ClassesSection";
import PlansSection from "../components/PlansSections";

import { Link } from "react-router-dom";

export default function Home() {
  const [classes, setClasses] = useState([]);
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const classesData = await getClasses();
        const plansData = await getMemberships();

        setClasses(classesData);
        setPlans(plansData);
      } catch (err) {
        console.error("Error cargando home:", err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-black text-white">
        Cargando...
      </div>
    );
  }

  return (
    <div className="bg-black text-white min-h-screen">

      {/* HERO */}
      <Hero />

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        
      </section>

      {/* STATS */}
      <Stats />

      {/* CLASES */}
     <section className="max-w-6xl mx-auto px-6 py-10">
      <div className="flex items-center justify-between mb-6">
         <h2 className="text-3xl font-bold">
           Clases disponibles 🏋️
          </h2>

         <span className="text-gray-400">
            {classes.length} clases activas
          </span>
        </div>

        <ClassesSection classes={classes} />
      </section>

      {/* PLANES */}
      <section className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold">
            Planes y membresías 💳
          </h2>

          <span className="text-gray-400">
          {plans.length} planes disponibles
          </span>
        </div>

        <PlansSection plans={plans} />
      </section>

      {/* FOOTER */}
      <footer className="border-t border-zinc-800 mt-20 py-10 text-center text-gray-500">
        GymTech © 2026 — Plataforma fitness inteligente
      </footer>
    </div>
  );
}