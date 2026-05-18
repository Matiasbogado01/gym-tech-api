import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

export default function WeightChart({ data }) {
  const formatted = data.map((d) => ({
    date: new Date(d.date).toLocaleDateString(),
    weight: d.weight,
  }));

  return (
    <div className="bg-zinc-900 p-5 rounded-xl border border-zinc-800">
      <h3 className="text-lg font-bold mb-4 text-pink-400">
        Evolución de peso
      </h3>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={formatted}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="weight"
            stroke="#ec4899"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}