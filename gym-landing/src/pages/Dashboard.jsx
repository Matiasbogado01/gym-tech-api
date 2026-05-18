import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { motion } from "framer-motion";

import {
  Dumbbell,
  Calendar,
  CreditCard,
  Activity,
} from "lucide-react";

import { getClasses } from "../services/classes.service";
import { getMemberships } from "../services/memberships.service";

import {
  reserveClass,
  cancelReservation,
  getMyReservations,
} from "../services/reservations.service";

import {
  getMyRoutines,
  createRoutine,
} from "../services/routines.service";

import {
  getMyBiometrics,
  createBiometric,
} from "../services/biometrics.service";

import {
  getMyWorkouts,
  createWorkout,
} from "../services/workouts.service";

import ExerciseChart from "../components/ExerciseChart";

export default function Dashboard() {
  const [tab, setTab] = useState("classes");

  const [classes, setClasses] = useState([]);
  const [plans, setPlans] = useState([]);
  const [myReservations, setMyReservations] = useState([]);
  const [routines, setRoutines] = useState([]);
  const [biometrics, setBiometrics] = useState([]);
  const [workouts, setWorkouts] = useState([]);

  const [loading, setLoading] = useState(true);

  // inputs
  const [weight, setWeight] = useState("");
  const [exercise, setExercise] = useState("");
  const [weightLog, setWeightLog] = useState("");
  const [reps, setReps] = useState("");
  const [selectedExercise, setSelectedExercise] = useState("");

  const token = localStorage.getItem("token");

  const tabs = [
    { key: "classes", label: "Clases", color: "yellow" },
    { key: "plans", label: "Planes", color: "green" },
    { key: "my", label: "Reservas", color: "blue" },
    { key: "routines", label: "Rutinas", color: "purple" },
    { key: "bio", label: "Progreso", color: "pink" },
    { key: "workouts", label: "Entrenamientos", color: "orange" },
  ];

  const tabColors = {
    yellow: "bg-yellow-400 text-black",
    green: "bg-green-400 text-black",
    blue: "bg-blue-400 text-black",
    purple: "bg-purple-400 text-black",
    pink: "bg-pink-400 text-black",
    orange: "bg-orange-400 text-black",
  };

  useEffect(() => {
    const loadData = async () => {
      try {
        const [
          classesData,
          plansData,
          reservationsData,
          routinesData,
          biometricsData,
          workoutsData,
        ] = await Promise.all([
          getClasses(),
          getMemberships(),
          getMyReservations(token),
          getMyRoutines(token),
          getMyBiometrics(token),
          getMyWorkouts(token),
        ]);

        setClasses(classesData);
        setPlans(plansData);
        setMyReservations(reservationsData);
        setRoutines(routinesData);
        setBiometrics(biometricsData);
        setWorkouts(workoutsData);
      } catch {
        toast.error("Error cargando datos");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // ================= HANDLERS =================

  const handleCreateRoutine = async () => {
    const newRoutine = await createRoutine(
      {
        name: "Nueva rutina",
        exercises: [
          {
            name: "Sentadillas",
            sets: 4,
            reps: 10,
          },
        ],
      },
      token
    );

    setRoutines((prev) => [...prev, newRoutine]);

    toast.success("Rutina creada 💪");
  };

  const handleAddBiometric = async () => {
    if (!weight) {
      return toast.error("Ingresá un peso");
    }

    const newData = await createBiometric(
      {
        weight: Number(weight),
      },
      token
    );

    setBiometrics((prev) => [newData, ...prev]);

    setWeight("");

    toast.success("Peso registrado 📊");
  };

  const handleAddWorkout = async () => {
    if (!exercise || !weightLog || !reps) {
      return toast.error("Completá todos los campos");
    }

    const newWorkout = await createWorkout(
      {
        exercise,
        weight: Number(weightLog),
        reps: Number(reps),
      },
      token
    );

    setWorkouts((prev) => [newWorkout, ...prev]);

    setExercise("");
    setWeightLog("");
    setReps("");

    toast.success("Entrenamiento guardado 💪");
  };

  const handleReserve = async (classId) => {
    try {
      await reserveClass(classId, token);

      toast.success("Clase reservada ✅");

      const reservations = await getMyReservations(token);

      setMyReservations(reservations);
    } catch {
      toast.error("Error reservando");
    }
  };

  const handleCancel = async (reservationId) => {
    try {
      await cancelReservation(reservationId, token);

      toast.success("Reserva cancelada");

      const reservations = await getMyReservations(token);

      setMyReservations(reservations);
    } catch {
      toast.error("Error cancelando");
    }
  };

  const uniqueExercises = [
    ...new Set(workouts.map((w) => w.exercise)),
  ];

  // ================= LOADING =================

  if (loading) {
    return (
      <div className="bg-black min-h-screen p-6 animate-pulse">
        <div className="h-6 bg-zinc-800 w-1/3 mb-4 rounded"></div>
        <div className="h-40 bg-zinc-800 rounded mb-4"></div>
        <div className="h-40 bg-zinc-800 rounded"></div>
      </div>
    );
  }

  return (
    <div className="bg-black text-white min-h-screen p-6">
      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-extrabold">
            Dashboard 🏋️
          </h1>
        </div>

        {/* METRICS */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">

          <div className="bg-zinc-900 p-5 rounded-2xl border border-zinc-800">
            <div className="flex items-center gap-3 mb-2">
              <Dumbbell className="text-yellow-400" />
              <h3 className="text-gray-400">
                Clases
              </h3>
            </div>

            <p className="text-3xl font-bold">
              {classes.length}
            </p>
          </div>

          <div className="bg-zinc-900 p-5 rounded-2xl border border-zinc-800">
            <div className="flex items-center gap-3 mb-2">
              <Calendar className="text-blue-400" />
              <h3 className="text-gray-400">
                Reservas
              </h3>
            </div>

            <p className="text-3xl font-bold">
              {myReservations.length}
            </p>
          </div>

          <div className="bg-zinc-900 p-5 rounded-2xl border border-zinc-800">
            <div className="flex items-center gap-3 mb-2">
              <CreditCard className="text-green-400" />
              <h3 className="text-gray-400">
                Planes
              </h3>
            </div>

            <p className="text-3xl font-bold">
              {plans.length}
            </p>
          </div>

          <div className="bg-zinc-900 p-5 rounded-2xl border border-zinc-800">
            <div className="flex items-center gap-3 mb-2">
              <Activity className="text-pink-400" />
              <h3 className="text-gray-400">
                Entrenamientos
              </h3>
            </div>

            <p className="text-3xl font-bold">
              {workouts.length}
            </p>
          </div>

        </div>

        {/* TABS */}
        <div className="flex gap-3 mb-8 flex-wrap">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`px-4 py-2 rounded-xl transition ${
                tab === t.key
                  ? tabColors[t.color]
                  : "bg-zinc-800 hover:bg-zinc-700"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >

          {/* CLASSES */}
          {tab === "classes" && (
            <div>

              <h2 className="text-2xl text-yellow-400 mb-6">
                Clases 🏋️
              </h2>

              <div className="overflow-x-auto rounded-2xl border border-zinc-800">

                <table className="w-full bg-zinc-900">

                  <thead className="bg-zinc-800">
                    <tr>
                      <th className="p-4 text-left">
                        Clase
                      </th>

                      <th className="p-4 text-left">
                        Fecha
                      </th>

                      <th className="p-4 text-left">
                        Capacidad
                      </th>

                      <th className="p-4 text-left">
                        Acción
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {classes.map((c) => {
                      const reservation = myReservations.find(
                        (r) => r.classId === c.id
                      );

                      return (
                        <tr
                          key={c.id}
                          className="border-t border-zinc-800"
                        >
                          <td className="p-4">
                            {c.title}
                          </td>

                          <td className="p-4">
                            {new Date(c.date).toLocaleString()}
                          </td>

                          <td className="p-4">
                            {c.capacity}
                          </td>

                          <td className="p-4">
                            {reservation ? (
                              <button
                                onClick={() =>
                                  handleCancel(reservation.id)
                                }
                                className="bg-red-500 px-3 py-1 rounded"
                              >
                                Cancelar
                              </button>
                            ) : (
                              <button
                                onClick={() =>
                                  handleReserve(c.id)
                                }
                                className="bg-yellow-400 text-black px-3 py-1 rounded"
                              >
                                Reservar
                              </button>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>

                </table>

              </div>

            </div>
          )}

          {/* PLANS */}
          {tab === "plans" && (
            <div>

              <h2 className="text-2xl text-green-400 mb-6">
                Planes 💳
              </h2>

              <div className="grid md:grid-cols-3 gap-6">

                {plans.map((p) => (
                  <div
                    key={p.id}
                    className="bg-gradient-to-b from-zinc-900 to-zinc-800 p-6 rounded-2xl border border-zinc-700"
                  >
                    <h3 className="text-2xl font-bold mb-3">
                      {p.name}
                    </h3>

                    <p className="text-gray-400 mb-6">
                      {p.description}
                    </p>

                    <p className="text-4xl font-extrabold mb-6">
                      ${p.price}
                    </p>

                    <button className="bg-green-400 text-black w-full py-3 rounded-xl font-bold hover:scale-105 transition">
                      Comprar plan
                    </button>
                  </div>
                ))}

              </div>

            </div>
          )}

          {/* RESERVATIONS */}
          {tab === "my" && (
            <div>

              <h2 className="text-2xl text-blue-400 mb-6">
                Mis reservas 📅
              </h2>

              <div className="space-y-4">

                {myReservations.map((r) => (
                  <div
                    key={r.id}
                    className="bg-zinc-900 p-5 rounded-2xl border border-zinc-800"
                  >
                    <h3 className="text-xl font-bold">
                      {r.class?.title}
                    </h3>

                    <p className="text-gray-400 mt-2">
                      {new Date(
                        r.class?.date
                      ).toLocaleString()}
                    </p>
                  </div>
                ))}

              </div>

            </div>
          )}

          {/* ROUTINES */}
          {tab === "routines" && (
            <div>

              <h2 className="text-2xl text-purple-400 mb-6">
                Rutinas 💪
              </h2>

              <button
                onClick={handleCreateRoutine}
                className="bg-purple-500 px-4 py-2 rounded mb-4"
              >
                + Crear rutina
              </button>

              {routines.map((r) => (
                <div
                  key={r.id}
                  className="bg-zinc-900 p-4 mb-3 rounded"
                >
                  <h3 className="font-bold mb-3">
                    {r.name}
                  </h3>

                  {r.exercises.map((e) => (
                    <p key={e.id}>
                      💪 {e.name} — {e.sets}x{e.reps}
                    </p>
                  ))}
                </div>
              ))}

            </div>
          )}

          {/* BIOMETRICS */}
          {tab === "bio" && (
            <div>

              <h2 className="text-2xl text-pink-400 mb-6">
                Progreso 📊
              </h2>

              <div className="flex gap-3 mb-6">

                <input
                  value={weight}
                  onChange={(e) =>
                    setWeight(e.target.value)
                  }
                  placeholder="Peso"
                  className="bg-zinc-800 px-3 py-2 rounded"
                />

                <button
                  onClick={handleAddBiometric}
                  className="bg-pink-400 text-black px-4 rounded"
                >
                  Guardar
                </button>

              </div>

              {biometrics.map((b) => (
                <div
                  key={b.id}
                  className="bg-zinc-900 p-3 mb-2 rounded"
                >
                  ⚖️ {b.weight} kg
                </div>
              ))}

            </div>
          )}

          {/* WORKOUTS */}
          {tab === "workouts" && (
            <div>

              <h2 className="text-2xl text-orange-400 mb-6">
                Entrenamientos 🏋️
              </h2>

              <div className="flex gap-3 mb-6 flex-wrap">

                <input
                  value={exercise}
                  onChange={(e) =>
                    setExercise(e.target.value)
                  }
                  placeholder="Ejercicio"
                  className="bg-zinc-800 px-3 py-2 rounded"
                />

                <input
                  value={weightLog}
                  onChange={(e) =>
                    setWeightLog(e.target.value)
                  }
                  placeholder="Peso"
                  className="bg-zinc-800 px-3 py-2 rounded"
                />

                <input
                  value={reps}
                  onChange={(e) =>
                    setReps(e.target.value)
                  }
                  placeholder="Reps"
                  className="bg-zinc-800 px-3 py-2 rounded"
                />

                <button
                  onClick={handleAddWorkout}
                  className="bg-orange-400 text-black px-4 rounded"
                >
                  Guardar
                </button>

              </div>

              {workouts.length > 0 && (
                <select
                  onChange={(e) =>
                    setSelectedExercise(e.target.value)
                  }
                  className="bg-zinc-800 px-4 py-2 rounded mb-6"
                >
                  <option>
                    Seleccionar ejercicio
                  </option>

                  {uniqueExercises.map((ex) => (
                    <option key={ex}>
                      {ex}
                    </option>
                  ))}
                </select>
              )}

              {selectedExercise && (
                <ExerciseChart
                  data={workouts}
                  exercise={selectedExercise}
                />
              )}

              <div className="space-y-3 mt-6">

                {workouts.map((w) => (
                  <div
                    key={w.id}
                    className="bg-zinc-900 p-4 rounded"
                  >
                    🏋️ {w.exercise} — {w.weight}kg x{" "}
                    {w.reps}
                  </div>
                ))}

              </div>

            </div>
          )}

        </motion.div>
      </div>
    </div>
  );
}