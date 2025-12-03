import React, { useContext } from 'react';
import { TransactionContext } from '../context/TransactionContext';

const History = () => {
  const { transactions, toggleTransactionStatus, deleteTransaction } = useContext(TransactionContext);

  const groupedTransactions = transactions.reduce((acc, t) => {
    const month = t.date.toLocaleString('es-ES', { month: 'long', year: 'numeric' });
    if (!acc[month]) {
      acc[month] = [];
    }
    acc[month].push(t);
    return acc;
  }, {});

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Historial de Transacciones</h1>
      <div className="space-y-8">
        {Object.entries(groupedTransactions).map(([month, transactionsInMonth]) => (
          <div key={month} className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-bold mb-4 capitalize">{month}</h2>
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Descripción</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Monto</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {transactionsInMonth.map((transaction) => (
                  <tr key={transaction.id} className={`${transaction.status === 'pagado' ? 'bg-green-50' : ''}`}>
                    <td className="px-6 py-4">
                      {transaction.type === 'gasto' && (
                        <input 
                          type="checkbox" 
                          checked={transaction.status === 'pagado'}
                          onChange={() => toggleTransactionStatus(transaction.id)}
                          className="h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                        />
                      )}
                    </td>
                    <td className={`px-6 py-4 whitespace-nowrap ${transaction.status === 'pagado' ? 'line-through text-gray-500' : ''}`}>{transaction.description}</td>
                    <td className={`px-6 py-4 whitespace-nowrap ${transaction.type === 'ingreso' ? 'text-green-600' : transaction.status === 'pagado' ? 'line-through text-gray-500' : 'text-red-600'}`}>
                      {transaction.type !== 'gasto' ? '+' : '-'}${Math.abs(transaction.amount).toFixed(2)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <button onClick={() => deleteTransaction(transaction.id)} className="text-red-600 hover:text-red-900">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm4 0a1 1 0 012 0v6a1 1 0 11-2 0V8z" clipRule="evenodd" />
                        </svg>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </div>
    </div>
  );
};

export default History;