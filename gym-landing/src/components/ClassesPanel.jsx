export default function ClassesPanel({
  classes,
  myReservations,
  reserveClass,
  cancelReservation,
}) {
  return (
    <div>
      <h2 className="text-2xl mb-6 text-yellow-400">Clases</h2>

      <div className="grid md:grid-cols-3 gap-6">
        {classes.map((c) => {
          const reservation = myReservations.find(r => r.classId === c.id);
          const reservedCount = myReservations.filter(r => r.classId === c.id).length;
          const isFull = reservedCount >= c.capacity;
toast.success("Clase reservada 💪");
toast("Reserva cancelada ❌");
          return (
            <div key={c.id} className="bg-zinc-900 p-5 rounded-xl">
              <h3 className="font-bold">{c.title}</h3>
              <p className="text-sm text-gray-400">
                {new Date(c.date).toLocaleString()}
              </p>
              <p className="text-sm">
                {reservedCount}/{c.capacity}
              </p>

              {reservation ? (
                <button
                  onClick={() => cancelReservation(reservation.id)}
                  className="mt-3 bg-red-500 w-full py-2 rounded"
                >
                  Cancelar
                </button>
              ) : (
                <button
                  disabled={isFull}
                  onClick={() => reserveClass(c.id)}
                  className="mt-3 bg-yellow-400 text-black w-full py-2 rounded"
                >
                  {isFull ? "Lleno" : "Reservar"}
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}