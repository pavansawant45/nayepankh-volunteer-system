import {
  PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
} from 'recharts';

const COLORS = ['#2E7D5B', '#E8A33D', '#5DCAA5', '#D85A30', '#7F77DD', '#888780'];

const StatCharts = ({ byInterest, statusCounts }) => {
  const interestData = (byInterest || []).map((item) => ({
    name: item._id || 'Other',
    value: item.count,
  }));

  const statusData = [
    { name: 'Pending', value: statusCounts.pending },
    { name: 'Approved', value: statusCounts.approved },
    { name: 'Rejected', value: statusCounts.rejected },
  ];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 20, marginBottom: 28 }}>
      <div className="card">
        <h3 style={{ marginTop: 0 }}>Volunteers by Interest Area</h3>
        <ResponsiveContainer width="100%" height={260}>
          <PieChart>
            <Pie
              data={interestData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={90}
              label={({ name, value }) => `${name}: ${value}`}
            >
              {interestData.map((entry, index) => (
                <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="card">
        <h3 style={{ marginTop: 0 }}>Volunteer Status Breakdown</h3>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={statusData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E0DDD3" />
            <XAxis dataKey="name" tick={{ fontSize: 12 }} />
            <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
            <Tooltip />
            <Bar dataKey="value" radius={[6, 6, 0, 0]}>
              {statusData.map((entry, index) => (
                <Cell
                  key={entry.name}
                  fill={entry.name === 'Approved' ? '#2E7D5B' : entry.name === 'Rejected' ? '#C0533E' : '#E8A33D'}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default StatCharts;
