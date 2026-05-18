const API_URL = "http://localhost:5173";

export const getClasses = async () => {
  const res = await fetch(`${API_URL}/classes`);
  return res.json();
};

export const getMemberships = async () => {
  const res = await fetch(`${API_URL}/memberships`);
  return res.json();
};
export const reserveClass = async (classId) => {
  const token = localStorage.getItem("token");

  const res = await fetch("http://localhost:3000/reservations", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ classId }),
  });

  if (!res.ok) {
    throw new Error("No se pudo reservar");
  }

  return res.json();
};