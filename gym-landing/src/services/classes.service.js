const API = "http://localhost:3001";

export async function getClasses() {
  const token = localStorage.getItem("token");

  const res = await fetch(`${API}/scheduling/classes`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Error clases");

  return res.json();
}