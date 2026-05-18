const API = "http://localhost:3001";

export async function getMemberships() {
  const token = localStorage.getItem("token");

  const res = await fetch(`${API}/memberships`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Error memberships");

  return res.json();
}