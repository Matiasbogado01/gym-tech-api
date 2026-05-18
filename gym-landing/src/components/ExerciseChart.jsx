import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

export default function ExerciseChart({ data, exercise }) {
  const filtered = data
    .filter((w) => w.exercise === exercise)
    .map((w) => ({
      date: new Date(w.date).toLocaleDateString(),
      weight: w.weight,
    }));

  return (
    <div className="bg-zinc-900 p-5 rounded-xl border border-zinc-800">
      <h3 className="text-lg font-bold mb-4 text-orange-400">
        {exercise} 📈
      </h3>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={filtered}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="weight"
            stroke="#fb923c"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}