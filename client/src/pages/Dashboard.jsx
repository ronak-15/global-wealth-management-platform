import { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalNetWorth: 2458000,
    todayValue: 12500,
    annualReturn: 12.5,
    cashPosition: 325000
  });
  const [portfolioGrowth, setPortfolioGrowth] = useState([
    { month: 'Jan', value: 2000000 },
    { month: 'Feb', value: 2100000 },
    { month: 'Mar', value: 2050000 },
    { month: 'Apr', value: 2200000 },
    { month: 'May', value: 2300000 },
    { month: 'Jun', value: 2458000 }
  ]);
  const [assetAllocation, setAssetAllocation] = useState([
    { name: 'Public Equity', value: 983200 },
    { name: 'Real Estate', value: 750000 },
    { name: 'Private Equity', value: 400000 },
    { name: 'Fixed Income', value: 200000 },
    { name: 'Alternatives', value: 124800 }
  ]);
  const COLORS = ['#D4AF37', '#10B981', '#3B82F6', '#8B5CF6', '#F59E0B'];

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch real data here
      } catch (error) {
        console.error(error);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-white">Dashboard</h1>
        <div className="text-gray-400">Welcome back</div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Net Worth', value: `$${stats.totalNetWorth.toLocaleString()}`, change: '+2.4%' },
          { label: "Today's Value", value: `$${stats.todayValue.toLocaleString()}`, change: '+0.8%' },
          { label: 'Annual Return', value: `${stats.annualReturn}%`, change: '+1.2%' },
          { label: 'Cash Position', value: `$${stats.cashPosition.toLocaleString()}`, change: '0%' }
        ].map((stat, idx) => (
          <motion.div key={idx} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.1 }} className="bg-card-bg border border-gray-800 rounded-xl p-6">
            <div className="text-gray-400 text-sm">{stat.label}</div>
            <div className="text-2xl font-bold text-white mt-2">{stat.value}</div>
            <div className="text-green-400 text-sm mt-1">{stat.change}</div>
          </motion.div>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }} className="bg-card-bg border border-gray-800 rounded-xl p-6">
          <h2 className="text-xl font-semibold mb-4">Portfolio Growth</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={portfolioGrowth}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="month" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" tickFormatter={(value) => `$${value / 1000000}M`} />
                <Tooltip contentStyle={{ backgroundColor: '#0f1a2b', borderColor: '#374151', color: '#fff' }} />
                <Line type="monotone" dataKey="value" stroke="#D4AF37" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }} className="bg-card-bg border border-gray-800 rounded-xl p-6">
          <h2 className="text-xl font-semibold mb-4">Asset Allocation</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={assetAllocation}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {assetAllocation.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#0f1a2b', borderColor: '#374151', color: '#fff' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-card-bg border border-gray-800 rounded-xl p-6">
          <h2 className="text-xl font-semibold mb-4">Recent Transactions</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-gray-400 text-sm border-b border-gray-800">
                  <th className="pb-3">Asset</th>
                  <th className="pb-3">Type</th>
                  <th className="pb-3">Amount</th>
                  <th className="pb-3">Date</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { asset: 'Apple Inc.', type: 'Buy', amount: '$15,000', date: '2024-07-05' },
                  { asset: 'US Treasury Bond', type: 'Interest', amount: '$2,500', date: '2024-07-04' },
                  { asset: 'Commercial REIT', type: 'Dividend', amount: '$8,200', date: '2024-07-03' }
                ].map((tx, idx) => (
                  <tr key={idx} className="border-b border-gray-800">
                    <td className="py-3 text-white">{tx.asset}</td>
                    <td className="py-3">
                      <span className={`px-2 py-1 rounded-full text-xs ${tx.type === 'Buy' ? 'bg-green-900 text-green-400' : 'bg-blue-900 text-blue-400'}`}>{tx.type}</span>
                    </td>
                    <td className="py-3 text-white">{tx.amount}</td>
                    <td className="py-3 text-gray-400">{tx.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="bg-card-bg border border-gray-800 rounded-xl p-6">
          <h2 className="text-xl font-semibold mb-4">AI Insights</h2>
          <div className="space-y-4">
            <div className="p-4 bg-yellow-900/20 border border-yellow-700/30 rounded-lg">
              <div className="text-yellow-400 font-medium">Technology sector exceeds 35%</div>
              <div className="text-gray-400 text-sm mt-1">Consider rebalancing your portfolio</div>
            </div>
            <div className="p-4 bg-blue-900/20 border border-blue-700/30 rounded-lg">
              <div className="text-blue-400 font-medium">Upcoming capital call in 12 days</div>
              <div className="text-gray-400 text-sm mt-1">$25,000 due for Private Equity Fund</div>
            </div>
            <div className="p-4 bg-green-900/20 border border-green-700/30 rounded-lg">
              <div className="text-green-400 font-medium">Diversification score: Good</div>
              <div className="text-gray-400 text-sm mt-1">Your portfolio is well diversified</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
