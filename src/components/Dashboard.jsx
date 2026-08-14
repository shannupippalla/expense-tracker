// src/components/Dashboard.js
import React, { useEffect, useState } from "react";

function Dashboard({ token }) {
  const [incomes, setIncomes] = useState([]);
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    const fetchIncomes = async () => {
      try {
        const res = await fetch("http://localhost:4000/api/incomes", {
          headers: {
            Authorization: token,
          },
        });
        const data = await res.json();
        setIncomes(data);
      } catch (err) {
        console.error("Error fetching incomes:", err);
      }
    };

    const fetchExpenses = async () => {
      try {
        const res = await fetch("http://localhost:4000/api/expenses", {
          headers: {
            Authorization: token,
          },
        });
        const data = await res.json();
        setExpenses(data);
      } catch (err) {
        console.error("Error fetching expenses:", err);
      }
    };

    if (token) {
      fetchIncomes();
      fetchExpenses();
    }
  }, [token]);

  // Example data calculation
  const totalIncome = incomes.reduce((sum, item) => sum + item.amount, 0);
  const totalExpense = expenses.reduce((sum, item) => sum + item.amount, 0);
  const balance = totalIncome - totalExpense;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Dashboard Overview</h1>
      <div className="grid grid-cols-3 gap-6">
        <div className="bg-green-100 p-6 rounded-md shadow">
          <p className="text-green-700 font-medium">Total Income</p>
          <h2 className="text-2xl font-semibold text-green-900">₹{totalIncome}</h2>
        </div>
        <div className="bg-red-100 p-6 rounded-md shadow">
          <p className="text-red-700 font-medium">Total Expense</p>
          <h2 className="text-2xl font-semibold text-red-900">₹{totalExpense}</h2>
        </div>
        <div className="bg-blue-100 p-6 rounded-md shadow">
          <p className="text-blue-700 font-medium">Net Balance</p>
          <h2 className="text-2xl font-semibold text-blue-900">₹{balance}</h2>
        </div>
      </div>
      {/* Chart and transaction components would go here */}
    </div>
  );
}

export default Dashboard;
