import React, { useContext } from 'react';
import { TransactionContext } from '../context/TransactionContext';

const Projection = () => {
  const { transactions } = useContext(TransactionContext);

  // Lógica de proyección simple
  const monthlyData = transactions.reduce((acc, t) => {
    const month = t.date.toLocaleString('default', { month: 'short', year: 'numeric' });
    if (!acc[month]) {
      acc[month] = { ingresos: 0, gastos: 0 };
    }
    if (t.type === 'ingreso') {
      acc[month].ingresos += t.amount;
    } else {
      acc[month].gastos += t.amount;
    }
    return acc;
  }, {});

  const monthsWithData = Object.keys(monthlyData).length;
  const totalIngresos = transactions.filter(t => t.type === 'ingreso').reduce((acc, t) => acc + t.amount, 0);
  const totalGastos = transactions.filter(t => t.type === 'gasto').reduce((acc, t) => acc + t.amount, 0);
  const balanceActual = totalIngresos - totalGastos;

  const avgMonthlyIngresos = monthsWithData > 0 ? totalIngresos / monthsWithData : 0;
  const avgMonthlyGastos = monthsWithData > 0 ? totalGastos / monthsWithData : 0;

  const mesesRestantes = 12 - new Date().getMonth() - 1;
  const proyeccionAnual = balanceActual + (avgMonthlyIngresos - avgMonthlyGastos) * mesesRestantes;

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-4">Proyección Financiera</h2>
      <div className="space-y-4">
        <div>
          <p className="text-sm text-gray-500">Balance Actual</p>
          <p className={`text-2xl font-bold ${balanceActual >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            ${balanceActual.toFixed(2)}
          </p>
        </div>
        <div>
          <p className="text-sm text-gray-500">Ingreso Mensual Promedio</p>
          <p className="text-lg font-semibold text-gray-800">${avgMonthlyIngresos.toFixed(2)}</p>
        </div>
        <div>
          <p className="text-sm text-gray-500">Gasto Mensual Promedio</p>
          <p className="text-lg font-semibold text-gray-800">${avgMonthlyGastos.toFixed(2)}</p>
        </div>
        <div>
          <p className="text-sm text-gray-500">Proyección Saldo a Fin de Año</p>
          <p className={`text-2xl font-bold ${proyeccionAnual >= 0 ? 'text-blue-600' : 'text-orange-600'}`}>
            ${proyeccionAnual.toFixed(2)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Projection;
