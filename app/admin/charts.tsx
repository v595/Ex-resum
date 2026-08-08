"use client";

import {
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const PLAN_COLORS = { free: "#475569", annual: "#3b82f6" };

export function PlanDistributionChart({ free, annual }: { free: number; annual: number }) {
  const data = [
    { name: "Free", value: free, color: PLAN_COLORS.free },
    { name: "Annual", value: annual, color: PLAN_COLORS.annual },
  ];
  const total = free + annual;

  return (
    <div className="rounded-xl border border-gray-800 bg-gray-900 p-5">
      <div className="text-sm font-semibold text-gray-200 mb-1">Plan Distribution</div>
      <div className="text-xs text-gray-500 mb-4">Free vs. Annual across all users</div>
      {total === 0 ? (
        <div className="h-[180px] flex items-center justify-center text-sm text-gray-600">No data yet</div>
      ) : (
        <div className="flex items-center gap-6">
          <div style={{ width: 140, height: 140 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={data} dataKey="value" nameKey="name" innerRadius={40} outerRadius={65} paddingAngle={2}>
                  {data.map((d) => (
                    <Cell key={d.name} fill={d.color} stroke="none" />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ background: "#111827", border: "1px solid #1f2937", borderRadius: 8, fontSize: 12 }}
                  labelStyle={{ color: "#e5e7eb" }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-col gap-3">
            {data.map((d) => (
              <div key={d.name} className="flex items-center gap-2 text-sm">
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: d.color }} />
                <span className="text-gray-300">{d.name}</span>
                <span className="text-gray-500">
                  {d.value} ({total ? Math.round((d.value / total) * 100) : 0}%)
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function DownloadsChart({ data }: { data: { label: string; downloads: number }[] }) {
  return (
    <div className="rounded-xl border border-gray-800 bg-gray-900 p-5">
      <div className="text-sm font-semibold text-gray-200 mb-1">Downloads by User</div>
      <div className="text-xs text-gray-500 mb-4">Top {data.length || 0} users by resume downloads</div>
      {data.length === 0 ? (
        <div className="h-[180px] flex items-center justify-center text-sm text-gray-600">No downloads yet</div>
      ) : (
        <div style={{ width: "100%", height: 200 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} layout="vertical" margin={{ left: 8, right: 16 }}>
              <XAxis type="number" allowDecimals={false} tick={{ fill: "#6b7280", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis
                type="category"
                dataKey="label"
                width={110}
                tick={{ fill: "#9ca3af", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                cursor={{ fill: "rgba(255,255,255,0.03)" }}
                contentStyle={{ background: "#111827", border: "1px solid #1f2937", borderRadius: 8, fontSize: 12 }}
                labelStyle={{ color: "#e5e7eb" }}
              />
              <Bar dataKey="downloads" fill="#3b82f6" radius={[0, 4, 4, 0]} barSize={14} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
