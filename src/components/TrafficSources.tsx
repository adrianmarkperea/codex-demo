import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { trafficSources } from '../data/dashboard';

export default function TrafficSources() {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
      <h2 className="text-sm font-semibold text-gray-700 mb-1">Traffic Sources</h2>
      <p className="text-xs text-gray-400 mb-4">Where your visitors come from</p>
      <div className="flex items-center gap-4">
        <div className="h-52 w-52 shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={trafficSources} dataKey="value" cx="50%" cy="50%" innerRadius={52} outerRadius={80} paddingAngle={3}>
                {trafficSources.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(v) => [`${v}%`, 'Share']} contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <ul className="flex flex-col gap-2 text-sm">
          {trafficSources.map((s) => (
            <li key={s.name} className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: s.color }} />
              <span className="text-gray-600">{s.name}</span>
              <span className="ml-auto font-semibold text-gray-800">{s.value}%</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
