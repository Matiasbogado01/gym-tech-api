const API = "http://localhost:3001";

// ✅ RESERVAR
export async function reserveClass(classId, token) {
  const res = await fetch(`${API}/reservations`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ classId }),
  });

  if (!res.ok) throw new Error("Error al reservar");

  return res.json();
}

// ✅ MIS RESERVAS
export async function getMyReservations(token) {
  const res = await fetch(`${API}/reservations/me`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Error obteniendo reservas");

  return res.json();
}

// ✅ CANCELAR
export async function cancelReservation(id, token) {
  const res = await fetch(`${API}/reservations/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Error al cancelar");
}