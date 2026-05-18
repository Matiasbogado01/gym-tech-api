const API = "http://localhost:3000";

export async function loginRequest(email, password) {
  const res = await fetch(`${API}/auth/login`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ email, password }),
  });

  if (!res.ok) throw new Error("Error login");

  return res.json();
}