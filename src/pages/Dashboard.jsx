import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Users, DollarSign, Briefcase, TrendingUp, Wallet } from 'lucide-react';
import { useFund } from '../context/FundContext';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4'];

export function Dashboard() {
  const { 
    shareholders, 
    deals,
    cashBalance,
    fundNAV,
    totalInvestedCapital
  } = useFund();

  const portfolioReturn = totalInvestedCapital > 0 
    ? ((fundNAV - totalInvestedCapital) / totalInvestedCapital) * 100 
    : 0;

  const activeDeals = deals.filter(d => d.stage !== 'Closed (Won)' && d.stage !== 'Closed (Lost)').length;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground tracking-tight">Fund Overview</h1>
        <p className="text-muted-foreground">Performance metrics and key indicators.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-card p-6 rounded-xl border border-border shadow-sm">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-500/10 rounded-lg text-blue-500">
              <DollarSign size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Fund NAV (AUM)</p>
              <p className="text-2xl font-bold text-foreground">${fundNAV.toLocaleString()}</p>
            </div>
          </div>
        </div>
        <div className="bg-card p-6 rounded-xl border border-border shadow-sm">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-emerald-500/10 rounded-lg text-emerald-500">
              <Wallet size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Dry Powder (Cash)</p>
              <p className="text-2xl font-bold text-foreground">${cashBalance.toLocaleString()}</p>
            </div>
          </div>
        </div>
         <div className="bg-card p-6 rounded-xl border border-border shadow-sm">
          <div className="flex items-center gap-4">
            <div className={`p-3 rounded-lg ${portfolioReturn >= 0 ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
              <TrendingUp size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Fund IRR (Est.)</p>
              <p className={`text-2xl font-bold ${portfolioReturn >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                {portfolioReturn > 0 ? '+' : ''}{portfolioReturn.toFixed(2)}%
              </p>
            </div>
          </div>
        </div>
        <div className="bg-card p-6 rounded-xl border border-border shadow-sm">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-purple-500/10 rounded-lg text-purple-500">
              <Briefcase size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Active Deals</p>
              <p className="text-2xl font-bold text-foreground">{activeDeals}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Chart */}
        <div className="bg-card p-6 rounded-xl border border-border shadow-sm flex flex-col min-h-[400px]">
          <h3 className="text-lg font-semibold text-card-foreground mb-6">Investor Distribution</h3>
          <div className="flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={shareholders}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="equity"
                >
                  {shareholders.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="hsl(var(--card))" strokeWidth={2} />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value) => `${value.toFixed(2)}%`}
                  contentStyle={{ backgroundColor: 'hsl(var(--popover))', borderColor: 'hsl(var(--border))', borderRadius: '8px', color: 'hsl(var(--popover-foreground))' }}
                  itemStyle={{ color: 'hsl(var(--popover-foreground))' }}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Activity (Placeholder) */}
        <div className="bg-card p-6 rounded-xl border border-border shadow-sm">
          <h3 className="text-lg font-semibold text-card-foreground mb-6">Recent Activity</h3>
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-3 rounded-lg bg-secondary/20">
              <div className="p-2 bg-blue-500/10 rounded-full text-blue-500">
                <Briefcase size={16} />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">New Deal Sourced</p>
                <p className="text-xs text-muted-foreground">CloudScale AI added to pipeline</p>
              </div>
              <span className="ml-auto text-xs text-muted-foreground">2h ago</span>
            </div>
            <div className="flex items-center gap-4 p-3 rounded-lg bg-secondary/20">
              <div className="p-2 bg-green-500/10 rounded-full text-green-500">
                <DollarSign size={16} />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">Capital Call Issued</p>
                <p className="text-xs text-muted-foreground">Q4 2024 Drawdown initiated</p>
              </div>
              <span className="ml-auto text-xs text-muted-foreground">1d ago</span>
            </div>
             <div className="flex items-center gap-4 p-3 rounded-lg bg-secondary/20">
              <div className="p-2 bg-purple-500/10 rounded-full text-purple-500">
                <Users size={16} />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">New LP Onboarded</p>
                <p className="text-xs text-muted-foreground">Charlie joined the fund</p>
              </div>
              <span className="ml-auto text-xs text-muted-foreground">3d ago</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
