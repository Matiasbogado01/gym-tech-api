const API = "http://localhost:3000";

export const getMyBiometrics = async (token) => {
  const res = await fetch(`${API}/biometrics/me`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.json();
};

export const createBiometric = async (data, token) => {
  const res = await fetch(`${API}/biometrics`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });

  return res.json();
};