import React, { createContext, useState, useEffect } from 'react';

export const GoalContext = createContext();

const defaultGoal = {
  name: 'C4 Cactus (AE203YY)',
  totalCost: 20500000,
  initialSavings: 10000000, // Valor del Chevrolet Celta
};

export const GoalProvider = ({ children }) => {
  const [goal, setGoal] = useState(() => {
    try {
      const savedGoal = localStorage.getItem('goal');
      return savedGoal ? JSON.parse(savedGoal) : defaultGoal;
    } catch (error) {
      console.error('Error al cargar la meta:', error);
      return defaultGoal;
    }
  });

  useEffect(() => {
    localStorage.setItem('goal', JSON.stringify(goal));
  }, [goal]);

  const updateGoal = (newGoal) => {
    setGoal(newGoal);
  };

  return (
    <GoalContext.Provider value={{ goal, updateGoal }}>
      {children}
    </GoalContext.Provider>
  );
};
