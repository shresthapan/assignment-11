import React, { useState } from 'react';
import { LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Box, Grid, Card, CardContent, Typography, TextField, MenuItem, Select, FormControl, InputLabel, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Chip } from '@mui/material';

const salesData = [
  { name: 'Jan', sales: 4000 }, { name: 'Feb', sales: 3000 },
  { name: 'Mar', sales: 5000 }, { name: 'Apr', sales: 4500 },
  { name: 'May', sales: 6000 }, { name: 'Jun', sales: 5500 },
];
const pieData = [
  { name: 'Electronics', value: 400 },
  { name: 'Clothing', value: 300 },
  { name: 'Food', value: 200 },
];
const COLORS = ['#0088FE', '#00C49F', '#FFBB28'];

const allOrders = [
  { id: '#1001', customer: 'Rahul Sharma', date: '2026-01-05', category: 'Electronics', total: 2999, status: 'Completed' },
  { id: '#1002', customer: 'Priya Singh', date: '2026-02-10', category: 'Clothing', total: 1499, status: 'Processing' },
  { id: '#1003', customer: 'Amit Kumar', date: '2026-03-15', category: 'Food', total: 899, status: 'Pending' },
  { id: '#1004', customer: 'Sneha Das', date: '2026-04-20', category: 'Electronics', total: 4999, status: 'Cancelled' },
  { id: '#1005', customer: 'Vikash Yadav', date: '2026-05-12', category: 'Clothing', total: 1999, status: 'Completed' },
];

const statusColor = { Completed: 'success', Processing: 'info', Pending: 'warning', Cancelled: 'error' };

export default function App() {
  const [category, setCategory] = useState('All');
  const [status, setStatus] = useState('All');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');

  const filtered = allOrders.filter(o => {
    if (category !== 'All' && o.category !== category) return false;
    if (status !== 'All' && o.status !== status) return false;
    if (fromDate && o.date < fromDate) return false;
    if (toDate && o.date > toDate) return false;
    return true;
  });

  return (
    <Box sx={{ p: 3, bgcolor: '#f5f5f5', minHeight: '100vh' }}>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 'bold' }}>Analytics Dashboard</Typography>

      <Grid container spacing={2} sx={{ mb: 3 }}>
        {[
          { t: 'Revenue', v: '₹28,460' },
          { t: 'Sales', v: '1,240' },
          { t: 'Orders', v: '320' },
          { t: 'Customers', v: '180' },
        ].map((x) => (
          <Grid item xs={12} sm={6} md={3} key={x.t}>
            <Card><CardContent><Typography color="textSecondary">{x.t}</Typography><Typography variant="h5">{x.v}</Typography></CardContent></Card>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} md={8}>
          <Card><CardContent><Typography variant="h6">Sales Overview</Typography>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={salesData}><CartesianGrid /><XAxis dataKey="name" /><YAxis /><Tooltip /><Line dataKey="sales" stroke="#8884d8" strokeWidth={2} /></LineChart>
            </ResponsiveContainer>
          </CardContent></Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card><CardContent><Typography variant="h6">Category Share</Typography>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart><Pie data={pieData} dataKey="value" outerRadius={80}>{pieData.map((e, i) => <Cell key={i} fill={COLORS[i % 3]} />)}</Pie><Tooltip /></PieChart>
            </ResponsiveContainer>
          </CardContent></Card>
        </Grid>
      </Grid>

      <Card sx={{ mb: 2, p: 2 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>Filters</Typography>
        <Grid container spacing={2}>
          <Grid item xs={6} md={3}><TextField fullWidth type="date" label="From Date" InputLabelProps={{ shrink: true }} value={fromDate} onChange={e => setFromDate(e.target.value)} /></Grid>
          <Grid item xs={6} md={3}><TextField fullWidth type="date" label="To Date" InputLabelProps={{ shrink: true }} value={toDate} onChange={e => setToDate(e.target.value)} /></Grid>
          <Grid item xs={6} md={3}><FormControl fullWidth><InputLabel>Category</InputLabel><Select value={category} label="Category" onChange={e => setCategory(e.target.value)}><MenuItem value="All">All</MenuItem><MenuItem value="Electronics">Electronics</MenuItem><MenuItem value="Clothing">Clothing</MenuItem><MenuItem value="Food">Food</MenuItem></Select></FormControl></Grid>
          <Grid item xs={6} md={3}><FormControl fullWidth><InputLabel>Status</InputLabel><Select value={status} label="Status" onChange={e => setStatus(e.target.value)}><MenuItem value="All">All</MenuItem><MenuItem value="Completed">Completed</MenuItem><MenuItem value="Processing">Processing</MenuItem><MenuItem value="Pending">Pending</MenuItem><MenuItem value="Cancelled">Cancelled</MenuItem></Select></FormControl></Grid>
        </Grid>
      </Card>

      <Card>
        <CardContent><Typography variant="h6">Orders ({filtered.length})</Typography></CardContent>
        <TableContainer component={Paper}><Table>
          <TableHead><TableRow><TableCell>Order ID</TableCell><TableCell>Customer</TableCell><TableCell>Date</TableCell><TableCell>Category</TableCell><TableCell>Total</TableCell><TableCell>Status</TableCell></TableRow></TableHead>
          <TableBody>{filtered.map(o => (
            <TableRow key={o.id}><TableCell>{o.id}</TableCell><TableCell>{o.customer}</TableCell><TableCell>{o.date}</TableCell><TableCell>{o.category}</TableCell><TableCell>₹{o.total}</TableCell><TableCell><Chip label={o.status} color={statusColor[o.status]} /></TableCell></TableRow>
          ))}</TableBody>
        </Table></TableContainer>
      </Card>
    </Box>
  );
}
