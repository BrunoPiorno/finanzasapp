import React, { useState, useContext } from 'react';
import { TransactionContext } from '../context/TransactionContext';
import TransactionForm from '../components/TransactionForm';
import MonthlySummaryChart from '../components/MonthlySummaryChart';
import CategoryPieChart from '../components/CategoryPieChart';
import GoalTracker from '../components/GoalTracker';
import FinancialTips from '../components/FinancialTips';

const Dashboard = () => {
  const { transactions } = useContext(TransactionContext);

  // Obtener meses únicos para el selector
  const availableMonths = [...new Set(transactions.map(t => t.date.toLocaleString('es-ES', { month: 'long', year: 'numeric' })))];
  const currentMonth = new Date().toLocaleString('es-ES', { month: 'long', year: 'numeric' });

  const [selectedMonth, setSelectedMonth] = useState(currentMonth);

  // Filtrar transacciones por el mes seleccionado
  const filteredTransactions = transactions.filter(t => {
    if (selectedMonth === 'todos') return true;
    return t.date.toLocaleString('es-ES', { month: 'long', year: 'numeric' }) === selectedMonth;
  });

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Dashboard de Finanzas</h1>
        <select 
          value={selectedMonth}
          onChange={(e) => setSelectedMonth(e.target.value)}
          className="block w-52 px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
        >
          <option value="todos">Ver Todos los Meses</option>
          {availableMonths.map(month => (
            <option key={month} value={month}>{month.charAt(0).toUpperCase() + month.slice(1)}</option>
          ))}
        </select>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-6">
          <GoalTracker />
          <TransactionForm />
          <FinancialTips transactions={filteredTransactions} />
        </div>
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-bold mb-4">Resumen Mensual</h2>
            <MonthlySummaryChart transactions={filteredTransactions} />
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-bold mb-4">Gastos por Categoría</h2>
            <CategoryPieChart transactions={filteredTransactions} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
