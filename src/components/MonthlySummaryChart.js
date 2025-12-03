import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const MonthlySummaryChart = ({ transactions }) => {
  const data = transactions.reduce((acc, t) => {
    if (t.type === 'ingreso') {
      acc.ingresos += t.amount;
    } else if (t.type === 'gasto') {
      acc.gastos += t.amount;
    }
    return acc;
  }, { ingresos: 0, gastos: 0 });

  const chartData = [
    { name: 'Ingresos', valor: data.ingresos },
    { name: 'Gastos', valor: data.gastos },
  ];

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip formatter={(value) => `$${value.toLocaleString()}`} />
        <Legend />
        <Bar dataKey="valor" fill="#8884d8" />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default MonthlySummaryChart;