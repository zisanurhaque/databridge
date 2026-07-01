import React, { useEffect, useState } from "react";
import { FaArrowUp, FaBox, FaPercent, FaShoppingCart } from "react-icons/fa";
import {
  Bar,
  BarChart,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useAppState } from "../../context/AppStateContext";
import { useMetrics } from "../../hooks/useMetrics";
import {
  MONTHLY_TREND_MOCK,
  SALES_BY_CATEGORY_MOCK,
} from "../../lib/mock/data";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/Card";
import { Table } from "../ui/Table";

export const AnalyticsPanel: React.FC = () => {
  const metrics = useMetrics();
  const { products, orders } = useAppState();

  const [salesByCategory, setSalesByCategory] = useState(
    SALES_BY_CATEGORY_MOCK,
  );

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch("/api/dashboard/stats");
        if (res.ok) {
          const stats = await res.json();
          if (stats.salesByCategory && stats.salesByCategory.length > 0) {
            setSalesByCategory(stats.salesByCategory);
          }
        }
      } catch (err) {
        console.error("Failed to fetch analytics metrics:", err);
      }
    };
    fetchStats();
  }, [products, orders]);

  const formattedProfit = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(metrics.grossProfit);

  const formattedCOGS = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(metrics.totalCOGS);

  const averageOrderValue =
    orders.length > 0
      ? metrics.totalRevenue /
        orders.filter((o) => o.status !== "cancelled").length
      : 0;

  const formattedAOV = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(averageOrderValue);

  const tableColumns = [
    {
      header: "Product",
      render: (prod: (typeof products)[0]) => (
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-secondary-50/50 border border-secondary-100/40 flex items-center justify-center">
            <FaBox className="h-4 w-4 text-secondary-400" />
          </div>
          <div>
            <p className="text-sm font-bold text-secondary-900">{prod.name}</p>
            <p className="text-[11px] font-medium text-secondary-400">
              {prod.brand} • {prod.sku}
            </p>
          </div>
        </div>
      ),
      className: "w-1/3",
    },
    {
      header: "COGS",
      render: (prod: (typeof products)[0]) => (
        <p className="text-sm font-semibold text-secondary-500 text-right">
          ${prod.cost.toFixed(2)}
        </p>
      ),
      className: "text-right",
    },
    {
      header: "Retail",
      render: (prod: (typeof products)[0]) => (
        <p className="text-sm font-bold text-secondary-900 text-right">
          ${prod.price.toFixed(2)}
        </p>
      ),
      className: "text-right",
    },
    {
      header: "Markup",
      render: (prod: (typeof products)[0]) => {
        const markup = ((prod.price - prod.cost) / prod.cost) * 100;
        return (
          <div className="flex justify-center">
            <span
              className={`px-2 py-1 rounded-lg text-[11px] font-extrabold ${markup > 50 ? "bg-emerald-50 text-emerald-700 border border-emerald-100/60" : "bg-primary-50 text-primary-700 border border-primary-100/60"}`}
            >
              +{markup.toFixed(0)}%
            </span>
          </div>
        );
      },
      className: "text-center",
    },
    {
      header: "Units Sold",
      render: (prod: (typeof products)[0]) => (
        <p className="text-sm font-semibold text-secondary-600 text-right">
          {prod.sales30Days}
        </p>
      ),
      className: "text-right",
    },
    {
      header: "Gross Profit",
      render: (prod: (typeof products)[0]) => {
        const profit = (prod.price - prod.cost) * prod.sales30Days;
        return (
          <p className="text-sm font-extrabold text-emerald-600 text-right">
            ${profit.toLocaleString()}
          </p>
        );
      },
      className: "text-right",
    },
  ];

  return (
    <div className="space-y-8 select-none animate-fade-in pb-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-2xl font-extrabold text-secondary-900 tracking-tight">
            Analytics
          </h1>
          <p className="text-secondary-500 text-sm mt-1 font-medium">
            Monitor business performance and inventory health.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs font-bold text-secondary-400">
          <span className="flex items-center gap-1 bg-secondary-50/50 px-3 py-1.5 rounded-xl border border-secondary-100/40">
            <FaArrowUp className="h-3 w-3 text-emerald-500" />
            Last 30 Days
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: "Gross Profit",
            value: formattedProfit,
            sub: "Store net",
            icon: FaArrowUp,
            color: "text-emerald-600",
            bg: "bg-emerald-50",
            trend: "+12.5%",
          },
          {
            label: "Total COGS",
            value: formattedCOGS,
            sub: "Cost of goods",
            icon: FaBox,
            color: "text-secondary-600",
            bg: "bg-secondary-50",
            trend: "+3.2%",
          },
          {
            label: "Profit Margin",
            value: `${metrics.marginPercentage.toFixed(1)}%`,
            sub: "Net average",
            icon: FaPercent,
            color: "text-primary-600",
            bg: "bg-primary-50",
            trend: "+1.8 pts",
          },
          {
            label: "AOV",
            value: formattedAOV,
            sub: "Avg order value",
            icon: FaShoppingCart,
            color: "text-indigo-600",
            bg: "bg-indigo-50",
            trend: "+8.3%",
          },
        ].map((item, i) => {
          const Icon = item.icon;
          return (
            <Card key={i} hoverable>
              <CardContent className="p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-[10px] font-black text-secondary-400 uppercase tracking-[0.15em]">
                      {item.label}
                    </p>
                    <h3 className="text-2xl font-extrabold text-secondary-900 tracking-tight mt-1">
                      {item.value}
                    </h3>
                  </div>
                  <div className={`${item.bg} ${item.color} p-3 rounded-xl`}>
                    <Icon className="h-5 w-5" />
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between pt-4 border-t border-secondary-100/30">
                  <p className="text-[11px] font-medium text-secondary-400">
                    {item.sub}
                  </p>
                  <span className="flex items-center gap-1 text-[10px] font-extrabold text-emerald-600">
                    <FaArrowUp className="h-2.5 w-2.5" />
                    {item.trend}
                  </span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Monthly Trajectory</CardTitle>
            <CardDescription>
              Revenue and profit performance over time
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={MONTHLY_TREND_MOCK}
                  margin={{ top: 20, right: 20, left: 0, bottom: 0 }}
                >
                  <XAxis
                    dataKey="month"
                    stroke="#94a3b8"
                    fontSize={11}
                    fontWeight={700}
                    tickLine={false}
                    axisLine={false}
                    tickMargin={10}
                  />
                  <YAxis
                    stroke="#94a3b8"
                    fontSize={11}
                    fontWeight={700}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(v) => `$${v / 1000}k`}
                    tickMargin={10}
                  />
                  <Tooltip
                    cursor={{ fill: "rgba(99, 102, 241, 0.05)" }}
                    contentStyle={{
                      backgroundColor: "#fff",
                      borderRadius: "12px",
                      border: "1px solid rgba(148, 163, 184, 0.2)",
                      fontSize: "11px",
                      fontWeight: 700,
                      boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                    }}
                    itemStyle={{ fontWeight: 800, fontSize: "12px" }}
                    formatter={(value) => [`$${value.toLocaleString()}`, ""]}
                  />
                  <Legend
                    verticalAlign="top"
                    height={36}
                    iconType="circle"
                    iconSize={8}
                    wrapperStyle={{ fontSize: "11px", fontWeight: 700 }}
                  />
                  <Bar
                    dataKey="revenue"
                    name="Revenue"
                    fill="#6366f1"
                    radius={[6, 6, 0, 0]}
                    barSize={32}
                  />
                  <Bar
                    dataKey="margin"
                    name="Profit"
                    fill="#10b981"
                    radius={[6, 6, 0, 0]}
                    barSize={32}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Category Mix</CardTitle>
            <CardDescription>Revenue share by category</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="h-56 w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={salesByCategory}
                    cx="50%"
                    cy="50%"
                    innerRadius={58}
                    outerRadius={78}
                    paddingAngle={6}
                    dataKey="value"
                  >
                    {salesByCategory.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={entry.color || "#6366f1"}
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#fff",
                      borderRadius: "12px",
                      border: "1px solid rgba(148, 163, 184, 0.2)",
                      fontSize: "11px",
                      fontWeight: 700,
                      boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                    }}
                    formatter={(value) => [`$${value.toLocaleString()}`, ""]}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-2">
              {salesByCategory.map((cat, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between text-[12px]"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: cat.color }}
                    />
                    <span className="font-semibold text-secondary-700">
                      {cat.name}
                    </span>
                  </div>
                  <span className="font-extrabold text-secondary-900">
                    ${cat.value.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Margin Breakdown</CardTitle>
          <CardDescription>Top products by profitability</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <Table
            data={products.slice(0, 5)}
            columns={tableColumns}
            keyExtractor={(prod) => prod.id}
            className="border-0 shadow-none"
          />
        </CardContent>
      </Card>
    </div>
  );
};

export default AnalyticsPanel;
