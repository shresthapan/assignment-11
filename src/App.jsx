import React, { useState } from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts';

const salesData = [
  { month: 'Jan', sales: 4000 },
  { month: 'Feb', sales: 3000 },
  { month: 'Mar', sales: 5000 },
  { month: 'Apr', sales: 2780 },
  { month: 'May', sales: 1890 },
  { month: 'Jun', sales: 2390 },
];

const allOrders = [
  { id: '#1001', customer: 'Rahul Sharma', category: 'Electronics', date: '2025-01-10', amount: 320, status: 'Completed' },
  { id: '#1002', customer: 'Priya Singh', category: 'Clothing', date: '2025-02-15', amount: 150, status: 'Processing' },
  { id: '#1003', customer: 'Amit Patel', category: 'Food', date: '2025-03-12', amount: 80, status: 'Pending' },
  { id: '#1004', customer: 'Neha Gupta', category: 'Electronics', date: '2025-04-08', amount: 450, status: 'Cancelled' },
  { id: '#1005', customer: 'Vikram Reddy', category: 'Clothing', date: '2025-05-20', amount: 200, status: 'Completed' },
];

const COLORS = {
  Completed: '#22c55e',
  Processing: '#3b82f6',
  Pending: '#f59e0b',
  Cancelled: '#ef4444',
};

function App() {
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [category, setCategory] = useState('All');
  const [status, setStatus] = useState('All');

  const filteredOrders = allOrders.filter((o) => {
    if (category !== 'All' && o.category !== category) return false;
    if (status !== 'All' && o.status !== status) return false;
    if (fromDate && o.date < fromDate) return false;
    if (toDate && o.date > toDate) return false;
    return true;
  });

  // Pie Chart - Order Status diye (PDF onujayi)
  const pieData = ['Completed', 'Processing', 'Pending', 'Cancelled'].map((s) => ({
    name: s,
    value: filteredOrders.filter((o) => o.status === s).length,
  })).filter((d) => d.value > 0);

  const totalRevenue = filteredOrders
    .filter((o) => o.status !== 'Cancelled')
    .reduce((sum, o) => sum + o.amount, 0);

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      <h1 className="text-2xl font-bold mb-6">Sales Dashboard</h1>

      {/* Widgets */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-4 rounded shadow"><p className="text-gray-500">Total Revenue</p><h2 className="text-xl font-bold">₹{totalRevenue}</h2></div>
        <div className="bg-white p-4 rounded shadow"><p className="text-gray-500">Total Sales</p><h2 className="text-xl font-bold">1,240</h2></div>
        <div className="bg-white p-4 rounded shadow"><p className="text-gray-500">Total Orders</p><h2 className="text-xl font-bold">{filteredOrders.length}</h2></div>
        <div className="bg-white p-4 rounded shadow"><p className="text-gray-500">Total Customers</p><h2 className="text-xl font-bold">180</h2></div>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded shadow mb-6 flex flex-wrap gap-4">
        <div><label className="block text-sm">From Date</label><input type="date" value={fromDate} onChange={(e) => setFromDate(e.target.value)} className="border p-2 rounded" /></div>
        <div><label className="block text-sm">To Date</label><input type="date" value={toDate} onChange={(e) => setToDate(e.target.value)} className="border p-2 rounded" /></div>
        <div><label className="block text-sm">Category</label><select value={category} onChange={(e) => setCategory(e.target.value)} className="border p-2 rounded"><option>All</option><option>Electronics</option><option>Clothing</option><option>Food</option></select></div>
        <div><label className="block text-sm">Status</label><select value={status} onChange={(e) => setStatus(e.target.value)} className="border p-2 rounded"><option>All</option><option>Completed</option><option>Processing</option><option>Pending</option><option>Cancelled</option></select></div>
      </div>

      {/* Charts */}
      <div className="grid md:grid-cols-2 gap-4 mb-6">
        <div className="bg-white p-4 rounded shadow">
          <h2 className="font-bold mb-4">Sales Overview</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="sales" stroke="#8884d8" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h2 className="font-bold mb-4">Order Status</h2>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                {pieData.map((entry) => (
                  <Cell key={entry.name} fill={COLORS[entry.name]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="bg-white p-4 rounded shadow">
        <h2 className="font-bold mb-4">Orders ({filteredOrders.length})</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead><tr className="border-b"><th className="py-2">Order ID</th><th>Customer</th><th>Category</th><th>Date</th><th>Amount</th><th>Status</th></tr></thead>
            <tbody>
              {filteredOrders.map((o) => (
                <tr key={o.id} className="border-b">
                  <td className="py-2">{o.id}</td><td>{o.customer}</td><td>{o.category}</td><td>{o.date}</td><td>₹{o.amount}</td>
                  <td><span className="px-2 py-1 rounded text-white text-xs" style={{ background: COLORS[o.status] }}>{o.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default App;
