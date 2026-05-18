const API = "http://localhost:3001";

export const createWorkout = async (data, token) => {
  const res = await fetch(`${API}/workouts`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });

  return res.json();
};

export const getMyWorkouts = async (token) => {
  const res = await fetch(`${API}/workouts/me`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.json();
};