// DashboardExample.js
import React from 'react';

function DashboardExample() {
  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="h-full w-60 bg-gray-900 text-gray-100 flex flex-col justify-between py-6 px-6 shadow-lg">
        <div>
          <h2 className="font-bold text-2xl mb-8">Rupee Dashboard</h2>
          <nav>
            <ul className="space-y-4">
              <li className="hover:bg-gray-800 py-2 px-3 rounded cursor-pointer">Overview</li>
              <li className="hover:bg-gray-800 py-2 px-3 rounded cursor-pointer">Incomes</li>
              <li className="hover:bg-gray-800 py-2 px-3 rounded cursor-pointer">Expenses</li>
              <li className="hover:bg-gray-800 py-2 px-3 rounded cursor-pointer">Savings</li>
            </ul>
          </nav>
        </div>
        <div>
          <span className="text-gray-400 text-sm block mb-2">testuser@mail.com</span>
          <button className="w-full bg-gray-700 text-white py-2 rounded hover:bg-gray-600">
            Logout
          </button>
        </div>
      </aside>
      {/* Main Dashboard */}
      <main className="flex-1 p-8">
        {/* Main Card */}
        <div className="bg-gradient-to-br from-blue-400 to-indigo-600 rounded-xl p-8 shadow-xl flex flex-col gap-4 mb-8">
          <h2 className="text-white text-2xl font-bold">Total Balance</h2>
          <p className="text-4xl font-semibold text-white">₹123,456</p>
          <div className="flex gap-10">
            <div>
              <span className="text-green-300 text-lg">Income</span>
              <div className="text-white font-medium">₹75,000</div>
            </div>
            <div>
              <span className="text-red-300 text-lg">Expense</span>
              <div className="text-white font-medium">₹32,000</div>
            </div>
            <div>
              <span className="text-yellow-300 text-lg">Savings</span>
              <div className="text-white font-medium">₹16,000</div>
            </div>
          </div>
        </div>
        {/* Statistic Mini Cards */}
        <div className="grid grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6 flex flex-col">
            <span className="text-blue-500 font-semibold">This Month's Income</span>
            <span className="text-gray-800 text-2xl font-bold mt-2">₹5,400</span>
            <span className="text-green-600 text-sm mt-1">+8% from last month</span>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 flex flex-col">
            <span className="text-red-500 font-semibold">This Month's Expense</span>
            <span className="text-gray-800 text-2xl font-bold mt-2">₹2,400</span>
            <span className="text-red-600 text-sm mt-1">-5% from last month</span>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 flex flex-col">
            <span className="text-yellow-500 font-semibold">Total Savings</span>
            <span className="text-gray-800 text-2xl font-bold mt-2">₹35,000</span>
          </div>
        </div>
        {/* Add Income Button */}
        <button className="bg-indigo-600 text-white rounded-md px-6 py-3 font-semibold mb-8 shadow-md hover:bg-indigo-700">
          + Add Income
        </button>
        {/* Chart Container (Replace this div with your chart) */}
        <div className="bg-white rounded-lg p-6 shadow-md mt-6 mb-8">
          <h3 className="text-lg font-semibold mb-4">Income & Expense Trend</h3>
          {/* Place Chart.js or Recharts component here */}
          <div className="w-full h-32 bg-gray-100 rounded"></div>
        </div>
        {/* Transactions Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 mt-8 rounded-lg overflow-hidden shadow-lg">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Source</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Category</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                <th className="px-6 py-3"></th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              <tr>
                <td className="px-6 py-4 whitespace-nowrap">Full Time</td>
                <td className="px-6 py-4 whitespace-nowrap">Salary</td>
                <td className="px-6 py-4 whitespace-nowrap">2025-07-31</td>
                <td className="px-6 py-4 whitespace-nowrap text-green-500 font-bold">₹12,300</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <button className="bg-blue-100 text-blue-800 px-3 py-1 rounded text-xs font-semibold">Download</button>
                </td>
              </tr>
              {/* Repeat for more rows */}
            </tbody>
          </table>
        </div>
        {/* Signup/Auth Form Section */}
        <form className="bg-white rounded-lg shadow-lg p-8 flex flex-col gap-4 max-w-md mt-16">
          <input className="border border-gray-300 rounded px-4 py-2 focus:ring-2 ring-indigo-400" type="text" placeholder="Username" />
          <input className="border border-gray-300 rounded px-4 py-2 focus:ring-2 ring-indigo-400" type="email" placeholder="Email" />
          <input className="border border-gray-300 rounded px-4 py-2 focus:ring-2 ring-indigo-400" type="password" placeholder="Password" />
          <button className="bg-indigo-600 text-white rounded px-4 py-2 font-bold">Sign Up</button>
        </form>
      </main>
    </div>
  );
}

export default DashboardExample;
