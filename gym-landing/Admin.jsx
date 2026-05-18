import { useState } from "react";

export default function Admin() {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [capacity, setCapacity] = useState(10);

  const createClass = async () => {
    const token = localStorage.getItem("token");

    await fetch("http://localhost:3000/scheduling/classes", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ title, date, capacity }),
    });

    alert("Clase creada 🔥");
  };

  return (
    <div className="p-10 text-white">
      <h1>Panel Admin</h1>

      <input placeholder="Titulo" onChange={(e) => setTitle(e.target.value)} />
      <input type="datetime-local" onChange={(e) => setDate(e.target.value)} />
      <input type="number" onChange={(e) => setCapacity(e.target.value)} />

      <button onClick={createClass}>Crear clase</button>
    </div>
  );
}