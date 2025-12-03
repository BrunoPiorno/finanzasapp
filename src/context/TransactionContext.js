import React, { createContext, useState, useEffect } from 'react';

export const TransactionContext = createContext();

const initialTransactions = [
  // Ingresos
  { id: 1, date: new Date('2025-11-05'), description: 'Clarika', amount: 2903000, type: 'ingreso', category: 'Clientes' },
  { id: 2, date: new Date('2025-11-05'), description: 'Infoecos', amount: 95000, type: 'ingreso', category: 'Clientes' },
  { id: 3, date: new Date('2025-11-05'), description: 'Megamayorista', amount: 223260, type: 'ingreso', category: 'Clientes' },
  { id: 4, date: new Date('2025-11-05'), description: 'Brillonor', amount: 126000, type: 'ingreso', category: 'Clientes' },
  { id: 5, date: new Date('2025-11-05'), description: 'Paramedic', amount: 350000, type: 'ingreso', category: 'Clientes' },
  { id: 6, date: new Date('2025-11-05'), description: 'Nutriac', amount: 420000, type: 'ingreso', category: 'Clientes' },
  { id: 7, date: new Date('2025-11-05'), description: 'Adecoagro', amount: 879000, type: 'ingreso', category: 'Clientes' },
  { id: 8, date: new Date('2025-11-05'), description: 'YumKax', amount: 130000, type: 'ingreso', category: 'Clientes' },
  { id: 9, date: new Date('2025-11-05'), description: 'Fundacion', amount: 500000, type: 'ingreso', category: 'Clientes' },

  // Gastos
  { id: 10, date: new Date('2025-11-10'), description: 'Alquiler', amount: 800000, type: 'gasto', category: 'Vivienda', status: 'pagado' },
  { id: 11, date: new Date('2025-11-10'), description: 'Impuestos', amount: 180000, type: 'gasto', category: 'Impuestos', status: 'pagado' },
  { id: 12, date: new Date('2025-11-10'), description: 'Luz', amount: 50000, type: 'gasto', category: 'Servicios', status: 'pagado' },
  { id: 13, date: new Date('2025-11-10'), description: 'Flow', amount: 70000, type: 'gasto', category: 'Servicios', status: 'pagado' },
  { id: 14, date: new Date('2025-11-10'), description: 'Jardín', amount: 160000, type: 'gasto', category: 'Hogar', status: 'pagado' },
  { id: 15, date: new Date('2025-11-15'), description: 'Natación', amount: 35000, type: 'gasto', category: 'Ocio y Salud', status: 'pagado' },
  { id: 16, date: new Date('2025-11-15'), description: 'Sancor Salud', amount: 410000, type: 'gasto', category: 'Salud', status: 'pagado' },
  { id: 17, date: new Date('2025-11-15'), description: 'Seguro Auto', amount: 38564, type: 'gasto', category: 'Transporte', status: 'pagado' },
  { id: 18, date: new Date('2025-11-15'), description: 'Seguro Casa', amount: 36797, type: 'gasto', category: 'Vivienda', status: 'pagado' },
  { id: 19, date: new Date('2025-11-20'), description: 'Tarjeta BBVA', amount: 1203000, type: 'gasto', category: 'Tarjetas de Crédito', status: 'pagado' },
  { id: 20, date: new Date('2025-11-20'), description: 'Tarjeta Pampa', amount: 522000, type: 'gasto', category: 'Tarjetas de Crédito', status: 'pagado' },
  { id: 21, date: new Date('2025-11-20'), description: 'Crédito MP (yo)', amount: 50000, type: 'gasto', category: 'Deudas y Préstamos', status: 'pagado' },
  { id: 22, date: new Date('2025-11-20'), description: 'Crédito MP (Cami)', amount: 44000, type: 'gasto', category: 'Deudas y Préstamos', status: 'pagado' },
  { id: 23, date: new Date('2025-11-20'), description: 'Crédito Nación', amount: 62000, type: 'gasto', category: 'Deudas y Préstamos', status: 'pagado' },
  { id: 24, date: new Date('2025-11-25'), description: 'Mari', amount: 90000, type: 'gasto', category: 'Varios', status: 'pagado' },
  { id: 25, date: new Date('2025-11-25'), description: 'Carnicería', amount: 100000, type: 'gasto', category: 'Comida', status: 'pagado' },
  { id: 26, date: new Date('2025-11-25'), description: 'Agua', amount: 35000, type: 'gasto', category: 'Servicios', status: 'pagado' },
  { id: 27, date: new Date('2025-11-25'), description: 'Curso Yoga', amount: 72500, type: 'gasto', category: 'Ocio y Salud', status: 'pagado' },
  { id: 28, date: new Date('2025-11-25'), description: 'TDM', amount: 25000, type: 'gasto', category: 'Varios', status: 'pagado' },
  { id: 29, date: new Date('2025-11-25'), description: 'Cubierta Naza', amount: 120000, type: 'gasto', category: 'Transporte', status: 'pagado' },
  { id: 30, date: new Date('2025-11-25'), description: 'Provincia', amount: 383000, type: 'gasto', category: 'Tarjetas de Crédito', status: 'pagado' },
  { id: 31, date: new Date('2025-11-25'), description: 'Sueldo Facu', amount: 600000, type: 'gasto', category: 'Sueldos', status: 'pagado' },

  // Datos de Diciembre 2025 (Ejemplo)
  { id: 32, date: new Date('2025-12-05'), description: 'Aguinaldo', amount: 1500000, type: 'ingreso', category: 'Trabajo' },
  { id: 33, date: new Date('2025-12-10'), description: 'Alquiler Diciembre', amount: 800000, type: 'gasto', category: 'Vivienda', status: 'pendiente' },
  { id: 34, date: new Date('2025-12-20'), description: 'Regalos Navidad', amount: 300000, type: 'gasto', category: 'Varios', status: 'pendiente' },
  { id: 35, date: new Date('2025-12-28'), description: 'Ahorro C4 Diciembre', amount: 500000, type: 'ahorro_c4', category: 'Ahorro Meta' },
];

export const TransactionProvider = ({ children }) => {
  const [transactions, setTransactions] = useState(() => {
    try {
      const savedTransactions = localStorage.getItem('transactions');
      if (savedTransactions) {
        const parsed = JSON.parse(savedTransactions);
        return parsed.map(t => ({ ...t, date: new Date(t.date) }));
      }
      return initialTransactions; // Cargar datos iniciales si no hay nada guardado
    } catch (error) {
      console.error('Error al cargar transacciones:', error);
      return initialTransactions;
    }
  });

  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (transaction) => {
    setTransactions(prev => [...prev, { ...transaction, id: Date.now() }]);
  };

  const deleteTransaction = (id) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const toggleTransactionStatus = (id) => {
    setTransactions(prev => 
      prev.map(t => 
        t.id === id ? { ...t, status: t.status === 'pagado' ? 'pendiente' : 'pagado' } : t
      )
    );
  };

  return (
    <TransactionContext.Provider value={{ transactions, addTransaction, deleteTransaction, toggleTransactionStatus }}>
      {children}
    </TransactionContext.Provider>
  );
};