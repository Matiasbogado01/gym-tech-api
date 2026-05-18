import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import {
  getMyReservations,
  cancelReservation,
} from "../services/reservations.service";

export default function MyReservations() {
  const [reservations, setReservations] = useState([]);

  const loadData = async () => {
    const token = localStorage.getItem("token");
    const data = await getMyReservations(token);
    setReservations(data);
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <>
      <Navbar />

      <div className="bg-black text-white min-h-screen px-10 py-10">
        <h1 className="text-3xl mb-8">Mis Reservas</h1>

        {reservations.length === 0 ? (
          <p>No tenés reservas</p>
        ) : (
          reservations.map((r) => (
            <div key={r.id} className="bg-zinc-900 p-5 mb-4 rounded-xl">
              <h3>{r.class.title}</h3>

              <button
                onClick={async () => {
                  const token = localStorage.getItem("token");

                  await cancelReservation(r.id, token);

                  setReservations((prev) =>
                    prev.filter((x) => x.id !== r.id)
                  );
                }}
                className="bg-red-500 px-4 py-2 mt-3 rounded"
              >
                Cancelar
              </button>
            </div>
          ))
        )}
      </div>
    </>
  );
}