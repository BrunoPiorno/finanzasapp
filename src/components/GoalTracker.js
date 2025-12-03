import React, { useState, useContext } from 'react';
import { GoalContext } from '../context/GoalContext';

const GoalForm = () => {
  const { goal, updateGoal } = useContext(GoalContext);
  const [name, setName] = useState(goal.name);
  const [totalCost, setTotalCost] = useState(goal.totalCost);
  const [initialSavings, setInitialSavings] = useState(goal.initialSavings);

  const handleSubmit = (e) => {
    e.preventDefault();
    updateGoal({ 
      name, 
      totalCost: parseFloat(totalCost), 
      initialSavings: parseFloat(initialSavings) 
    });
    alert('¡Meta actualizada!');
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-4">Define tu Meta</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label htmlFor="goal-name" className="block text-sm font-medium text-gray-700">Nombre de la Meta</label>
          <input type="text" id="goal-name" value={name} onChange={(e) => setName(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm" />
        </div>
        <div className="mb-4">
          <label htmlFor="total-cost" className="block text-sm font-medium text-gray-700">Costo Total</label>
          <input type="number" id="total-cost" value={totalCost} onChange={(e) => setTotalCost(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm" />
        </div>
        <div className="mb-4">
          <label htmlFor="initial-savings" className="block text-sm font-medium text-gray-700">Ahorro Inicial / Valor de Entrega</label>
          <input type="number" id="initial-savings" value={initialSavings} onChange={(e) => setInitialSavings(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm" />
        </div>
        <button type="submit" className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700">
          Actualizar Meta
        </button>
      </form>
    </div>
  );
};

export default GoalForm;