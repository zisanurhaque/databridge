import React, { useState, useEffect } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { useMetrics } from '../../hooks/useMetrics';
import {
  FaChartLine,
  FaBox,
  FaShoppingBag,
  FaExclamationCircle,
  FaExternalLinkAlt,
  FaLevelDownAlt,
  FaExclamationTriangle,
  FaFileExcel
} from 'react-icons/fa';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import { SALES_BY_DAY_MOCK, SALES_BY_CATEGORY_MOCK } from '../../lib/mock/data';

export const DashboardOverview: React.FC = () => {
  const { products, orders, setActiveTab, quickRestock } = useAppState();
  const metrics = useMetrics();

  const [salesByDay, setSalesByDay] = useState<any[]>(SALES_BY_DAY_MOCK);
  const [salesByCategory, setSalesByCategory] = useState<any[]>(SALES_BY_CATEGORY_MOCK);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch('/api/dashboard/stats');
        if (res.ok) {
          const stats = await res.json();
          if (stats.salesByDay && stats.salesByDay.length > 0) {
            const mappedDaily = stats.salesByDay.map((item: any) => ({
              name: item.day,
              revenue: item.amount,
              COGS: Math.round(item.amount * 0.4)
            }));
            setSalesByDay(mappedDaily);
          }
          if (stats.salesByCategory && stats.salesByCategory.length > 0) {
            setSalesByCategory(stats.salesByCategory);
          }
        }
      } catch (err) {
        console.error('Failed to fetch dashboard overview metrics:', err);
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

  const lowStockProducts = products.filter(
    p => p.stock <= p.safetyStock && p.status === 'active'
  );

  const recentOrders = orders.slice(0, 4);

  const stats = [
    {
      label: 'Channel Revenue',
      value: formattedRevenue,
      change: '+14.2%',
      isPositive: true,
      subtext: 'vs previous 30 days',
      icon: FaChartLine,
      colorClass: 'text-primary-600 bg-primary-50 border-primary-100'
    },
    {
      label: 'Store Margin',
      value: `${metrics.marginPercentage.toFixed(1)}%`,
      change: '+2.1%',
      isPositive: true,
      subtext: `Profit: ${formattedProfit}`,
      icon: FaFileExcel,
      colorClass: 'text-success-600 bg-success-50 border-success-100'
    },
    {
      label: 'Total Stock Volume',
      value: metrics.totalStockVolume.toLocaleString(),
      change: `${metrics.lowStockCount} low stock`,
      isWarning: metrics.lowStockCount > 0,
      subtext: `${metrics.outOfStockCount} items empty`,
      icon: FaBox,
      colorClass: 'text-warning-600 bg-warning-50 border-warning-100'
    },
    {
      label: 'Pending Shipments',
      value: metrics.pendingOrdersCount,
      change: 'Active checks',
      isNeutral: true,
      subtext: `${metrics.activeProcessingCount} in transit`,
      icon: FaShoppingBag,
      colorClass: 'text-accent-600 bg-accent-50 border-accent-100'
    }
  ];

  const getOrderStatusBadge = (status: string) => {
    const colors: Record<string, string> = {
      pending: "bg-neutral-100 text-neutral-600 border-neutral-200",
      processing: "bg-blue-50 text-blue-700 border-blue-200",
      shipped: "bg-indigo-50 text-indigo-700 border-indigo-200",
      delivered: "bg-emerald-50 text-emerald-700 border-emerald-200",
      cancelled: "bg-red-50 text-red-700 border-red-200",
    };
    const style = colors[status] || colors.cancelled;
    return (
      <span className={`px-2 py-0.5 rounded-md border text-[11px] font-medium capitalize ${style}`}>
        {status}
      </span>
    );
  };

  return (
    <div className="space-y-6 select-none animate-fade-in font-sans">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div
              key={i}
              className="bg-white p-5 rounded-xl border border-neutral-200 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-[13px] font-medium text-neutral-500 tracking-tight">
                  {stat.label}
                </span>
                <Icon className="h-4 w-4 text-neutral-400" />
              </div>

              <div>
                <h3 className="text-2xl font-semibold text-neutral-900 tracking-tight leading-none mb-2">
                  {stat.value}
                </h3>
                <div className="flex items-center gap-2 mt-2">
                  <span className={`text-[12px] font-medium flex items-center gap-1 ${stat.isNeutral ? 'text-neutral-500' : stat.isWarning ? 'text-amber-600' : stat.isPositive ? 'text-emerald-600' : 'text-red-600'}`}>
                    {stat.isPositive && !stat.isNeutral && <FaExternalLinkAlt className="h-3 w-3" />}
                    {!stat.isPositive && !stat.isNeutral && !stat.isWarning && <FaLevelDownAlt className="h-3 w-3" />}
                    {stat.change}
                  </span>
                  <span className="text-[12px] font-medium text-neutral-400">
                    {stat.subtext}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-neutral-200 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h4 className="text-[15px] font-semibold text-neutral-900 tracking-tight">
                Daily Sales Channel Volume
              </h4>
              <p className="text-[13px] font-medium text-neutral-500 mt-1">
                Weekly overview of storefront transactional revenue vs margins.
              </p>
            </div>
            <button
              onClick={() => setActiveTab('analytics')}
              className="text-[13px] font-medium text-neutral-500 hover:text-neutral-900 transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              Advanced reports <FaExternalLinkAlt className="h-3 w-3" />
            </button>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesByDay} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis
                  dataKey="name"
                  stroke="#94a3b8"
                  fontSize={10}
                  fontWeight={600}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="#94a3b8"
                  fontSize={10}
                  fontWeight={600}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(val) => `$${val}`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    borderRadius: '12px',
                    border: '1px solid #e2e8f0',
                    fontSize: '11px',
                    fontWeight: 600
                  }}
                  formatter={(value) => [`$${value}`, 'Revenue']}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#6366f1"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#colorRev)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-neutral-200 shadow-sm flex flex-col justify-between">
          <div className="mb-6">
            <h4 className="text-[15px] font-semibold text-neutral-900 tracking-tight">
              Revenue by Category
            </h4>
            <p className="text-[13px] font-medium text-neutral-500 mt-1">
              Revenue attribution across inventory lines.
            </p>
          </div>

          <div className="h-56 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={salesByCategory} layout="vertical" margin={{ top: 0, right: 10, left: 10, bottom: 0 }}>
                <XAxis type="number" hide />
                <YAxis
                  dataKey="name"
                  type="category"
                  stroke="#94a3b8"
                  fontSize={10}
                  fontWeight={600}
                  tickLine={false}
                  axisLine={false}
                  width={75}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    borderRadius: '12px',
                    border: '1px solid #e2e8f0',
                    fontSize: '11px',
                    fontWeight: 600
                  }}
                  formatter={(value) => [`$${value}`, 'Share']}
                />
                <Bar dataKey="value" radius={6} fill="#6366f1">
                  {salesByCategory.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color || '#6366f1'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl border border-neutral-200 shadow-sm flex flex-col justify-between">
          <div className="mb-5">
            <div className="flex items-center justify-between">
              <h4 className="text-[15px] font-semibold text-neutral-900 tracking-tight flex items-center gap-2">
                <FaExclamationTriangle className="h-4 w-4 text-amber-500" />
                Critical Inventory Watch
              </h4>
              <button
                onClick={() => setActiveTab('inventory')}
                className="text-[13px] font-medium text-neutral-500 hover:text-neutral-900 transition-colors cursor-pointer"
              >
                View ledger
              </button>
            </div>
            <p className="text-[13px] font-medium text-neutral-500 mt-1">
              Items matching or falling below designated safety limits.
            </p>
          </div>

          <div className="space-y-3 flex-1 max-h-72 overflow-y-auto pr-2 custom-scrollbar">
            {lowStockProducts.length === 0 ? (
              <div className="text-center py-10 text-[13px] text-neutral-500 font-medium bg-neutral-50/50 rounded-lg border border-dashed border-neutral-200">
                All inventory lines above safety thresholds. Excellent.
              </div>
            ) : (
              lowStockProducts.map((prod) => (
                <div
                  key={prod.id}
                  className="flex items-center justify-between p-3 rounded-lg hover:bg-neutral-50 transition-colors duration-150 border border-transparent hover:border-neutral-200 group"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={prod.image}
                      alt={prod.name}
                      referrerPolicy="no-referrer"
                      className="h-9 w-9 rounded-md object-cover bg-neutral-100 border border-neutral-200"
                    />
                    <div>
                      <h5 className="text-[13px] font-semibold text-neutral-900 leading-tight">
                        {prod.name}
                      </h5>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[11px] font-medium text-neutral-500 font-mono">
                          {prod.sku}
                        </span>
                        <span className="text-[11px] font-medium text-neutral-400">
                          Safety: <span className="font-semibold text-neutral-700">{prod.safetyStock}</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <span className={`text-[12px] font-semibold block ${prod.stock === 0 ? 'text-red-600' : 'text-amber-600'}`}>
                        {prod.stock === 0 ? 'Out of Stock' : `${prod.stock} left`}
                      </span>
                    </div>
                    <button
                      onClick={() => quickRestock(prod.id, 50)}
                      className="bg-white text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900 border border-neutral-200 text-[11px] font-semibold px-2.5 py-1.5 rounded-md shadow-sm transition-all cursor-pointer opacity-0 group-hover:opacity-100"
                    >
                      Restock
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-neutral-200 shadow-sm flex flex-col justify-between">
          <div className="mb-5">
            <div className="flex items-center justify-between">
              <h4 className="text-[15px] font-semibold text-neutral-900 tracking-tight flex items-center gap-2">
                <FaShoppingBag className="h-4 w-4 text-neutral-900" />
                Latest Orders Stream
              </h4>
              <button
                onClick={() => setActiveTab('orders')}
                className="text-[13px] font-medium text-neutral-500 hover:text-neutral-900 transition-colors cursor-pointer"
              >
                View registry
              </button>
            </div>
            <p className="text-[13px] font-medium text-neutral-500 mt-1">
              Monitor customer order fulfillment states in real-time.
            </p>
          </div>

          <div className="divide-y divide-neutral-100 flex-1 max-h-72 overflow-y-auto pr-2 custom-scrollbar">
            {recentOrders.map((order) => (
              <div
                key={order.id}
                className="py-3.5 flex items-center justify-between hover:bg-neutral-50 px-2 rounded-lg transition-colors -mx-2"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[13px] font-semibold text-neutral-900">
                      {order.customerName}
                    </span>
                    <span className="text-[11px] font-medium text-neutral-400 font-mono">
                      {order.orderNumber}
                    </span>
                  </div>
                  <span className="text-[12px] font-medium text-neutral-500 block mt-0.5">
                    {order.items.length} items • {new Date(order.orderDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>

                <div className="text-right flex items-center gap-4">
                  <div>
                    <span className="text-[13px] font-semibold text-neutral-900 block leading-tight">
                      ${order.totalAmount.toFixed(2)}
                    </span>
                  </div>
                  {getOrderStatusBadge(order.status)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardOverview;
