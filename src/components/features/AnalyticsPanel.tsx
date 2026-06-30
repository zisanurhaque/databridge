import React, { useState, useEffect } from 'react';
import { useMetrics } from '../../hooks/useMetrics';
import { useAppState } from '../../context/AppStateContext';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line
} from 'recharts';
import { MONTHLY_TREND_MOCK, SALES_BY_CATEGORY_MOCK } from '../../lib/mock/data';
import { FaPercent, FaBuilding, FaChartBar, FaReceipt } from 'react-icons/fa';

export const AnalyticsPanel: React.FC = () => {
  const metrics = useMetrics();
  const { products, orders } = useAppState();

  const [salesByCategory, setSalesByCategory] = useState<any[]>(SALES_BY_CATEGORY_MOCK);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch('/api/dashboard/stats');
        if (res.ok) {
          const stats = await res.json();
          if (stats.salesByCategory && stats.salesByCategory.length > 0) {
            setSalesByCategory(stats.salesByCategory);
          }
        }
      } catch (err) {
        console.error('Failed to fetch analytics metrics:', err);
      }
    };
    fetchStats();
  }, [products, orders]);

  const formattedRevenue = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(metrics.totalRevenue);

  const formattedProfit = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(metrics.grossProfit);

  const formattedCOGS = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(metrics.totalCOGS);

  const averageOrderValue = orders.length > 0
    ? (metrics.totalRevenue / orders.filter(o => o.status !== 'cancelled').length)
    : 0;

  const formattedAOV = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(averageOrderValue);

  return (
    <div className="space-y-6 select-none animate-fade-in">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        {[
          { label: 'Storefront Profit', value: formattedProfit, sub: 'Gross Profit', icon: FaBuilding, color: 'text-success-600 bg-success-50 border-success-100' },
          { label: 'Total COGS Outlay', value: formattedCOGS, sub: 'Cost of Goods Sold', icon: FaReceipt, color: 'text-danger-600 bg-danger-50 border-danger-100' },
          { label: 'Gross Profit Margin', value: `${metrics.marginPercentage.toFixed(1)}%`, sub: 'Store Net Average', icon: FaPercent, color: 'text-primary-600 bg-primary-50 border-primary-100' },
          { label: 'Average Order Value', value: formattedAOV, sub: 'Per checkout basket', icon: FaChartBar, color: 'text-accent-600 bg-accent-50 border-accent-100' }
        ].map((item, i) => {
          const Icon = item.icon;
          return (
            <div key={i} className="bg-white p-5 rounded-2xl border border-secondary-200 shadow-xs flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold text-secondary-400 uppercase tracking-wider block mb-1">
                  {item.label}
                </span>
                <h3 className="text-2xl font-extrabold text-secondary-900 tracking-tight">
                  {item.value}
                </h3>
                <span className="text-[10px] font-medium text-secondary-400 block mt-1.5">
                  {item.sub}
                </span>
              </div>
              <div className={`p-2.5 rounded-xl border ${item.color}`}>
                <Icon className="h-5 w-5" />
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-secondary-200 shadow-xs flex flex-col justify-between">
          <div>
            <h4 className="text-sm font-extrabold text-secondary-900 tracking-tight">
              Monthly Financial Trajectory
            </h4>
            <p className="text-[11px] font-semibold text-secondary-400 mb-4">
              Revenue growth streams mapped alongside cumulative margins.
            </p>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MONTHLY_TREND_MOCK} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={10} fontWeight={600} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={10} fontWeight={600} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '11px', fontWeight: 600 }}
                  formatter={(value) => [`$${value}`, '']}
                />
                <Legend verticalAlign="top" height={36} iconType="circle" wrapperStyle={{ fontSize: '11px', fontWeight: 600 }} />
                <Bar dataKey="revenue" name="Total Revenue" fill="#6366f1" radius={[4, 4, 0, 0]} />
                <Bar dataKey="margin" name="Profit Margin" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-secondary-200 shadow-xs flex flex-col justify-between">
          <div>
            <h4 className="text-sm font-extrabold text-secondary-900 tracking-tight">
              Catalog Value Shares
            </h4>
            <p className="text-[11px] font-semibold text-secondary-400 mb-4">
              Proportional share of total active revenue by inventory catalog.
            </p>
          </div>

          <div className="h-56 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={salesByCategory}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {salesByCategory.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color || '#6366f1'} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '11px', fontWeight: 600 }}
                  formatter={(value) => [`$${value}`, 'Share']}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-1.5 mt-3">
            {salesByCategory.map((cat, i) => (
              <div key={i} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: cat.color }} />
                  <span className="font-semibold text-secondary-600">{cat.name}</span>
                </div>
                <span className="font-extrabold text-secondary-900">${cat.value.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-secondary-200 shadow-xs overflow-hidden">
        <div className="p-4 border-b border-secondary-100 bg-secondary-50/50">
          <h4 className="text-xs font-bold text-secondary-900">
            Channel Margin Analysis Breakdown (COGS vs Retail)
          </h4>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-secondary-50 border-b border-secondary-100">
                <th className="p-4 text-[10px] font-bold text-secondary-400 uppercase tracking-wider">Product Spec</th>
                <th className="p-4 text-[10px] font-bold text-secondary-400 uppercase tracking-wider text-right">Cost (COGS)</th>
                <th className="p-4 text-[10px] font-bold text-secondary-400 uppercase tracking-wider text-right">Retail price</th>
                <th className="p-4 text-[10px] font-bold text-secondary-400 uppercase tracking-wider text-center">Gross Markup</th>
                <th className="p-4 text-[10px] font-bold text-secondary-400 uppercase tracking-wider text-right">Cumulative Sales</th>
                <th className="p-4 text-[10px] font-bold text-secondary-400 uppercase tracking-wider text-right">Channel gross profit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-secondary-100">
              {products.slice(0, 5).map((prod) => {
                const markup = ((prod.price - prod.cost) / prod.cost) * 100;
                const channelProfit = (prod.price - prod.cost) * prod.sales30Days;

                return (
                  <tr key={prod.id} className="hover:bg-secondary-50/30 text-xs">
                    <td className="p-4">
                      <span className="font-bold text-secondary-800 block">{prod.name}</span>
                      <span className="text-[10px] font-medium text-secondary-400">{prod.brand} • {prod.sku}</span>
                    </td>
                    <td className="p-4 text-right text-secondary-500 font-semibold">${prod.cost.toFixed(2)}</td>
                    <td className="p-4 text-right text-secondary-900 font-bold">${prod.price.toFixed(2)}</td>
                    <td className="p-4 text-center">
                      <span className="bg-primary-50 text-primary-700 px-2 py-0.5 rounded-lg font-bold">
                        +{markup.toFixed(0)}%
                      </span>
                    </td>
                    <td className="p-4 text-right text-secondary-600 font-semibold">{prod.sales30Days} units</td>
                    <td className="p-4 text-right text-success-600 font-extrabold">${channelProfit.toFixed(2)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPanel;
