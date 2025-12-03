import React from 'react';

const FinancialTips = ({ transactions }) => {
  // Lógica simple para un tip
  const totalExpenses = transactions
    .filter(t => t.type === 'gasto')
    .reduce((sum, t) => sum + t.amount, 0);
  
  const tip = totalExpenses > 1000000 
    ? "Tus gastos son significativos este mes. ¡Busca áreas donde puedas recortar!"
    : "¡Buen trabajo manteniendo los gastos bajo control este mes!";

  return (
    <div className="bg-blue-100 border-l-4 border-blue-500 text-blue-700 p-4 rounded-lg shadow-md">
      <p className="font-bold">Consejo Financiero</p>
      <p>{tip}</p>
    </div>
  );
};

export default FinancialTips;