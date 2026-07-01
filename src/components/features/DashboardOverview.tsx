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
  FaFileExcel,
  FaArrowUp,
  FaArrowDown,
  FaCheck,
  FaClock,
  FaTruck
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
      gradient: 'from-primary-500 to-indigo-600',
      bgGradient: 'from-primary-50 to-white',
      borderColor: 'border-primary-200'
    },
    {
      label: 'Store Margin',
      value: `${metrics.marginPercentage.toFixed(1)}%`,
      change: '+2.1%',
      isPositive: true,
      subtext: `Profit: ${formattedProfit}`,
      icon: FaFileExcel,
      gradient: 'from-emerald-500 to-emerald-600',
      bgGradient: 'from-emerald-50 to-white',
      borderColor: 'border-emerald-200'
    },
    {
      label: 'Total Stock Volume',
      value: metrics.totalStockVolume.toLocaleString(),
      change: `${metrics.lowStockCount} low stock`,
      isWarning: metrics.lowStockCount > 0,
      subtext: `${metrics.outOfStockCount} items empty`,
      icon: FaBox,
      gradient: 'from-amber-500 to-amber-600',
      bgGradient: 'from-amber-50 to-white',
      borderColor: 'border-amber-200'
    },
    {
      label: 'Pending Shipments',
      value: metrics.pendingOrdersCount,
      change: 'Active checks',
      isNeutral: true,
      subtext: `${metrics.activeProcessingCount} in transit`,
      icon: FaShoppingBag,
      gradient: 'from-secondary-500 to-secondary-600',
      bgGradient: 'from-secondary-50 to-white',
      borderColor: 'border-secondary-200'
    }
  ];

  const getOrderStatusBadge = (status: string) => {
    const badges: Record<string, { icon: any; label: string; class: string }> = {
      pending: { 
        icon: FaClock, 
        label: 'Pending', 
        class: 'bg-secondary-50 text-secondary-700 border-secondary-200' 
      },
      processing: { 
        icon: FaTruck, 
        label: 'Processing', 
        class: 'bg-primary-50 text-primary-700 border-primary-200' 
      },
      shipped: { 
        icon: FaTruck, 
        label: 'Shipped', 
        class: 'bg-indigo-50 text-indigo-700 border-indigo-200' 
      },
      delivered: { 
        icon: FaCheck, 
        label: 'Delivered', 
        class: 'bg-emerald-50 text-emerald-700 border-emerald-200' 
      },
      cancelled: { 
        icon: FaExclamationCircle, 
        label: 'Cancelled', 
        class: 'bg-danger-50 text-danger-700 border-danger-200' 
      },
    };
    const badge = badges[status] || badges.cancelled;
    const Icon = badge.icon;
    return (
      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-semibold ${badge.class}`}>
        <Icon className="h-3 w-3" />
        {badge.label}
      </span>
    );
  };

  return (
    <div className="space-y-6 select-none animate-fade-in font-sans">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div
              key={i}
              className="group relative overflow-hidden bg-gradient-to-br p-[1px] rounded-2xl hover:shadow-lg transition-all duration-300"
              style={{ background: `linear-gradient(135deg, ${i === 0 ? '#6366f1' : i === 1 ? '#10b981' : i === 2 ? '#f59e0b' : '#64748b'}20, transparent)` }}
            >
              <div className={`bg-white h-full rounded-2xl p-5 border ${stat.borderColor} transition-all duration-300 group-hover:border-transparent`}>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-medium text-secondary-500 tracking-wide">
                    {stat.label}
                  </span>
                  <div className={`p-2.5 rounded-xl bg-gradient-to-br ${stat.gradient} text-white shadow-sm group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="h-4 w-4" />
                  </div>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-secondary-900 tracking-tight leading-none mb-2">
                    {stat.value}
                  </h3>
                  <div className="flex items-center gap-2">
                    <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full ${
                      stat.isNeutral 
                        ? 'bg-secondary-100 text-secondary-600' 
                        : stat.isWarning 
                          ? 'bg-amber-100 text-amber-700' 
                          : stat.isPositive 
                            ? 'bg-emerald-100 text-emerald-700' 
                            : 'bg-danger-100 text-danger-700'
                    }`}>
                      {stat.isPositive && !stat.isNeutral && !stat.isWarning && <FaArrowUp className="h-3 w-3" />}
                      {!stat.isPositive && !stat.isNeutral && !stat.isWarning && <FaArrowDown className="h-3 w-3" />}
                      {stat.change}
                    </span>
                    <span className="text-xs font-medium text-secondary-400">
                      {stat.subtext}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-secondary-200 shadow-sm p-6 flex flex-col justify-between hover:shadow-md transition-all duration-300 overflow-hidden">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h4 className="text-sm font-semibold text-secondary-900 tracking-tight">
                Daily Sales Channel Volume
              </h4>
              <p className="text-xs text-secondary-500 mt-1">
                Weekly overview of storefront transactional revenue vs margins.
              </p>
            </div>
            <button
              onClick={() => setActiveTab('analytics')}
              className="text-xs font-medium text-secondary-500 hover:text-primary-600 transition-colors flex items-center gap-1.5 cursor-pointer group"
            >
              Advanced reports 
              <FaExternalLinkAlt className="h-3 w-3 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesByDay} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis
                  dataKey="name"
                  stroke="#94a3b8"
                  fontSize={11}
                  fontWeight={500}
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                />
                <YAxis
                  stroke="#94a3b8"
                  fontSize={11}
                  fontWeight={500}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(val) => `$${val}`}
                  tickMargin={8}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    borderRadius: '12px',
                    border: '1px solid #e2e8f0',
                    fontSize: '12px',
                    fontWeight: 500,
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)'
                  }}
                  formatter={(value) => [`$${value}`, 'Revenue']}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#6366f1"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorRev)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-secondary-200 shadow-sm p-6 flex flex-col justify-between hover:shadow-md transition-all duration-300 overflow-hidden">
          <div className="mb-6">
            <h4 className="text-sm font-semibold text-secondary-900 tracking-tight">
              Revenue by Category
            </h4>
            <p className="text-xs text-secondary-500 mt-1">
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
                  fontSize={11}
                  fontWeight={500}
                  tickLine={false}
                  axisLine={false}
                  width={80}
                  tickMargin={8}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    borderRadius: '12px',
                    border: '1px solid #e2e8f0',
                    fontSize: '12px',
                    fontWeight: 500,
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)'
                  }}
                  formatter={(value) => [`$${value}`, 'Share']}
                />
                <Bar dataKey="value" radius={[0, 6, 6, 0]} fill="#6366f1">
                  {salesByCategory.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color || '#6366f1'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white rounded-2xl border border-secondary-200 shadow-sm p-6 flex flex-col justify-between hover:shadow-md transition-all duration-300 overflow-hidden">
          <div className="mb-5">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-semibold text-secondary-900 tracking-tight flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-amber-50">
                  <FaExclamationTriangle className="h-3.5 w-3.5 text-amber-600" />
                </div>
                Critical Inventory Watch
              </h4>
              <button
                onClick={() => setActiveTab('inventory')}
                className="text-xs font-medium text-secondary-500 hover:text-primary-600 transition-colors cursor-pointer"
              >
                View ledger
              </button>
            </div>
            <p className="text-xs text-secondary-500 mt-2">
              Items matching or falling below designated safety limits.
            </p>
          </div>

          <div className="space-y-2.5 flex-1 max-h-72 overflow-y-auto pr-1">
            {lowStockProducts.length === 0 ? (
              <div className="text-center py-12 text-xs text-secondary-500 font-medium bg-secondary-50/70 rounded-xl border border-dashed border-secondary-200">
                <FaCheck className="h-6 w-6 text-emerald-500 mx-auto mb-2" />
                All inventory lines above safety thresholds. Excellent.
              </div>
            ) : (
              lowStockProducts.map((prod) => (
                <div
                  key={prod.id}
                  className="flex items-center justify-between p-3.5 rounded-xl hover:bg-secondary-50 transition-all duration-200 border border-transparent hover:border-secondary-200 group"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-secondary-100 to-secondary-200 flex items-center justify-center border border-secondary-200 overflow-hidden">
                      <img
                        src={prod.image}
                        alt={prod.name}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div>
                      <h5 className="text-sm font-semibold text-secondary-900 leading-tight">
                        {prod.name}
                      </h5>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-[11px] font-medium text-secondary-500 font-mono bg-secondary-100 px-1.5 py-0.5 rounded">
                          {prod.sku}
                        </span>
                        <span className="text-[11px] font-medium text-secondary-400">
                          Safety: <span className="font-semibold text-secondary-700">{prod.safetyStock}</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <span className={`text-sm font-semibold block ${prod.stock === 0 ? 'text-danger-600' : 'text-amber-600'}`}>
                        {prod.stock === 0 ? 'Out of Stock' : `${prod.stock} left`}
                      </span>
                    </div>
                    <button
                      onClick={() => quickRestock(prod.id, 50)}
                      className="bg-primary-600 text-white hover:bg-primary-700 border border-primary-700 text-xs font-semibold px-3 py-1.5 rounded-xl shadow-sm shadow-primary-500/20 transition-all cursor-pointer group-hover:scale-105"
                    >
                      Restock
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-secondary-200 shadow-sm p-6 flex flex-col justify-between hover:shadow-md transition-all duration-300 overflow-hidden">
          <div className="mb-5">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-semibold text-secondary-900 tracking-tight flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-primary-50">
                  <FaShoppingBag className="h-3.5 w-3.5 text-primary-600" />
                </div>
                Latest Orders Stream
              </h4>
              <button
                onClick={() => setActiveTab('orders')}
                className="text-xs font-medium text-secondary-500 hover:text-primary-600 transition-colors cursor-pointer"
              >
                View registry
              </button>
            </div>
            <p className="text-xs text-secondary-500 mt-2">
              Monitor customer order fulfillment states in real-time.
            </p>
          </div>

          <div className="divide-y divide-secondary-100 flex-1 max-h-72 overflow-y-auto pr-1">
            {recentOrders.map((order) => (
              <div
                key={order.id}
                className="py-3.5 flex items-center justify-between hover:bg-secondary-50 px-2.5 rounded-xl transition-all duration-200 -mx-2.5 group"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-secondary-900">
                      {order.customerName}
                    </span>
                    <span className="text-[11px] font-medium text-secondary-400 font-mono bg-secondary-100 px-1.5 py-0.5 rounded">
                      {order.orderNumber}
                    </span>
                  </div>
                  <span className="text-xs text-secondary-500 block mt-0.5">
                    {order.items.length} {order.items.length === 1 ? 'item' : 'items'} • {new Date(order.orderDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>

                <div className="text-right flex items-center gap-3">
                  <div>
                    <span className="text-sm font-semibold text-secondary-900 block leading-tight">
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
