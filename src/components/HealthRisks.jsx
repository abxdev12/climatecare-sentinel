import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell } from 'recharts';

export default function HealthRisks({ data }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15 }}
      className="card p-4 sm:p-5"
    >
      <div className="mb-3 sm:mb-4">
        <h3 className="section-title mb-1">Top Health Risks</h3>
        <p className="text-xs text-gray-400">Risk index by condition</p>
      </div>
      <div className="h-[220px] sm:h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            layout="vertical"
            margin={{ top: 0, right: 10, left: 0, bottom: 0 }}
          >
            <XAxis
              type="number"
              domain={[0, 100]}
              tick={{ fontSize: 10, fill: '#9ca3af' }}
              axisLine={{ stroke: '#e5e7eb' }}
              tickLine={false}
            />
            <YAxis
              type="category"
              dataKey="name"
              tick={{ fontSize: 11, fill: '#6b7280', fontWeight: 500 }}
              axisLine={false}
              tickLine={false}
              width={110}
            />
            <Bar
              dataKey="value"
              radius={[0, 6, 6, 0]}
              barSize={24}
              background={{ fill: '#f3f4f6', radius: 6 }}
            >
              {data.map((entry, idx) => (
                <Cell key={idx} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="grid grid-cols-3 sm:grid-cols-5 gap-1 sm:gap-2 mt-2 pt-3 border-t border-gray-100">
        {data.map((item) => (
          <div key={item.name} className="text-center">
            <div
              className="h-1.5 rounded-full mb-1.5"
              style={{ backgroundColor: item.color, opacity: 0.3 }}
            >
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${item.value}%`,
                  backgroundColor: item.color,
                }}
              />
            </div>
            <p className="text-[10px] text-gray-400 truncate">{item.name}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
