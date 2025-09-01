import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const sampleData = [
  { name: 'Jan', reach: 40000, engagement: 2400, conversions: 240 },
  { name: 'Feb', reach: 30000, engagement: 1398, conversions: 180 },
  { name: 'Mar', reach: 20000, engagement: 9800, conversions: 320 },
  { name: 'Apr', reach: 27800, engagement: 3908, conversions: 285 },
  { name: 'May', reach: 18900, engagement: 4800, conversions: 195 },
  { name: 'Jun', reach: 23900, engagement: 3800, conversions: 275 },
]

export default function MetricsChart({ variant = 'line', data = sampleData, metric = 'reach' }) {
  const colors = {
    reach: '#3B82F6',
    engagement: '#10B981',
    conversions: '#8B5CF6'
  }

  if (variant === 'bar') {
    return (
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey={metric} fill={colors[metric]} radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    )
  }

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Line 
          type="monotone" 
          dataKey={metric} 
          stroke={colors[metric]} 
          strokeWidth={2}
          dot={{ fill: colors[metric], strokeWidth: 2, r: 4 }}
        />
      </LineChart>
    </ResponsiveContainer>
  )
}