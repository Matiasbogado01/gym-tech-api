const API = "http://localhost:3001";

// 🔹 Obtener rutinas del usuario
export const getMyRoutines = async (token) => {
  const res = await fetch(`${API}/routines`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Error cargando rutinas");

  return res.json();
};

// 🔹 Crear rutina
export const createRoutine = async (data, token) => {
  const res = await fetch(`${API}/routines`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) throw new Error("Error creando rutina");

  return res.json();
};