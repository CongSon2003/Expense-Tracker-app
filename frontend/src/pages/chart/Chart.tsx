import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

function formatCurrency(value: number) {
  return value.toLocaleString("vi-VN") + "đ";
}

export default function ExpenseChart({ data }: { data: any[] }) {
  return (
    <div className="bg-white p-5 rounded-2xl shadow-sm">
      <h2 className="mb-4 font-semibold">Chi tiêu theo danh mục (Tháng này)</h2>

      <ResponsiveContainer width="100%" height={320}>
        <BarChart data={data} barGap={6}>
          {/* Grid */}
          <CartesianGrid strokeDasharray="3 3" vertical={false} />

          {/* Trục X */}
          <XAxis
            dataKey="name"
            tick={{ fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />

          {/* Trục Y */}
          <YAxis
            tickFormatter={(value) => `${value / 1000000}tr`}
            axisLine={false}
            tickLine={false}
          />

          {/* Tooltip */}
          <Tooltip
            formatter={(value) => formatCurrency(Number(value || 0))}
            contentStyle={{
              borderRadius: "8px",
              border: "none",
            }}
          />

          {/* Bars */}
          <Bar dataKey="spent" fill="#f97316" radius={[8, 8, 0, 0]} />
          <Bar dataKey="budget" fill="#fde68a" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
