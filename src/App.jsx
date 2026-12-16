import { useState } from "react";
import { Card, CardContent, Typography, Grid, Box, FormControl, InputLabel, Select, MenuItem, Table, TableHead, TableRow, TableCell, TableBody, Chip } from "@mui/material";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const trendData = [
  { month: "Jan", revenue: 4000, sales: 2400 },
  { month: "Feb", revenue: 3000, sales: 1398 },
  { month: "Mar", revenue: 5000, sales: 3800 },
  { month: "Apr", revenue: 4780, sales: 3908 },
  { month: "May", revenue: 5890, sales: 4800 },
  { month: "Jun", revenue: 6390, sales: 3800 },
];

const pieData = [
  { name: "Completed", value: 55 },
  { name: "Processing", value: 20 },
  { name: "Pending", value: 15 },
  { name: "Cancelled", value: 10 },
];
const COLORS = ["#22c55e", "#3b82f6", "#f59e0b", "#ef4444"];

const allOrders = [
  { id: "#1001", customer: "Rahul Sharma", date: "2026-01-10", category: "Electronics", status: "Completed", total: 1200 },
  { id: "#1002", customer: "Priya Das", date: "2026-01-11", category: "Fashion", status: "Processing", total: 850 },
  { id: "#1003", customer: "Amit Roy", date: "2026-01-12", category: "Electronics", status: "Pending", total: 640 },
  { id: "#1004", customer: "Sneha Paul", date: "2026-01-13", category: "Home", status: "Cancelled", total: 300 },
  { id: "#1005", customer: "Vikash Kumar", date: "2026-01-14", category: "Fashion", status: "Completed", total: 1500 },
];

const statusColor = { Completed: "success", Processing: "info", Pending: "warning", Cancelled: "error" };

export default function App() {
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");

  const filtered = allOrders.filter(o =>
    (category === "All" || o.category === category) &&
    (status === "All" || o.status === status)
  );

  const widgets = [
    { title: "Revenue", value: "₹ 28,460" },
    { title: "Sales", value: "1,240" },
    { title: "Orders", value: "320" },
    { title: "Customers", value: "180" },
  ];

  return (
    <Box sx={{ p: 3, bgcolor: "#f5f5f5", minHeight: "100vh" }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>Analytics Dashboard</Typography>
      <Typography color="gray" gutterBottom>Order Management Overview</Typography>

      <Box sx={{ display: "flex", gap: 2, mb: 3 }}>
        <FormControl sx={{ minWidth: 160, bgcolor: "white" }}>
          <InputLabel>Category</InputLabel>
          <Select value={category} label="Category" onChange={e => setCategory(e.target.value)}>
            <MenuItem value="All">All</MenuItem>
            <MenuItem value="Electronics">Electronics</MenuItem>
            <MenuItem value="Fashion">Fashion</MenuItem>
            <MenuItem value="Home">Home</MenuItem>
          </Select>
        </FormControl>
        <FormControl sx={{ minWidth: 160, bgcolor: "white" }}>
          <InputLabel>Status</InputLabel>
          <Select value={status} label="Status" onChange={e => setStatus(e.target.value)}>
            <MenuItem value="All">All</MenuItem>
            <MenuItem value="Completed">Completed</MenuItem>
            <MenuItem value="Processing">Processing</MenuItem>
            <MenuItem value="Pending">Pending</MenuItem>
            <MenuItem value="Cancelled">Cancelled</MenuItem>
          </Select>
        </FormControl>
      </Box>

      <Grid container spacing={2} sx={{ mb: 3 }}>
        {widgets.map(w => (
          <Grid item xs={12} sm={6} md={3} key={w.title}>
            <Card><CardContent><Typography color="gray">{w.title}</Typography><Typography variant="h5" fontWeight="bold">{w.value}</Typography></CardContent></Card>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} md={8}>
          <Card><CardContent><Typography fontWeight="bold" gutterBottom>Revenue / Sales Trend</Typography>
            <div style={{ height: 280 }}>
              <ResponsiveContainer><LineChart data={trendData}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="month" /><YAxis /><Tooltip /><Line type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={2} /><Line type="monotone" dataKey="sales" stroke="#22c55e" strokeWidth={2} /></LineChart></ResponsiveContainer>
            </div>
          </CardContent></Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card><CardContent><Typography fontWeight="bold" gutterBottom>Order Status</Typography>
            <div style={{ height: 280 }}>
              <ResponsiveContainer><PieChart><Pie data={pieData} dataKey="value" nameKey="name" outerRadius={90} label>{pieData.map((e, i) => <Cell key={e.name} fill={COLORS[i]} />)}</Pie><Tooltip /></PieChart></ResponsiveContainer>
            </div>
          </CardContent></Card>
        </Grid>
      </Grid>

      <Card><CardContent><Typography fontWeight="bold" gutterBottom>Recent Orders</Typography>
        <Table><TableHead><TableRow><TableCell>Order ID</TableCell><TableCell>Customer</TableCell><TableCell>Category</TableCell><TableCell>Status</TableCell><TableCell>Total</TableCell></TableRow></TableHead>
          <TableBody>{filtered.map(o => (<TableRow key={o.id}><TableCell>{o.id}</TableCell><TableCell>{o.customer}</TableCell><TableCell>{o.category}</TableCell><TableCell><Chip label={o.status} color={statusColor[o.status]} size="small" /></TableCell><TableCell>₹ {o.total}</TableCell></TableRow>))}</TableBody>
        </Table>
      </CardContent></Card>
    </Box>
  );
}
