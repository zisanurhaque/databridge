import React, { useMemo, useState } from "react";
import {
  FaArrowUp,
  FaChevronRight,
  FaDollarSign,
  FaEllipsisV,
  FaEnvelope,
  FaSearch,
  FaShoppingBag,
  FaStar,
  FaUserPlus,
  FaUsers,
} from "react-icons/fa";
import { useAppState } from "../../context/AppStateContext";
import { Button } from "../ui/Button";

export const CustomerIndex: React.FC = () => {
  const { customers, searchQuery } = useAppState();
  const [sortConfig, setSortConfig] = useState<{
    key: string;
    direction: "asc" | "desc";
  } | null>(null);

  // Derived stats for Customers
  const stats = useMemo(() => {
    const totalCustomers = customers.length;
    const activeCustomers = customers.filter(
      (c) => c.status === "active",
    ).length;
    const totalLTV = customers.reduce((acc, c) => acc + c.totalSpent, 0);
    const avgLTV = totalCustomers > 0 ? totalLTV / totalCustomers : 0;

    return [
      {
        label: "Total Customers",
        value: totalCustomers.toLocaleString(),
        icon: FaUsers,
        color: "text-indigo-600",
        bg: "bg-indigo-50",
      },
      {
        label: "Active Accounts",
        value: activeCustomers.toLocaleString(),
        icon: FaStar,
        color: "text-emerald-600",
        bg: "bg-emerald-50",
      },
      {
        label: "Avg. Lifetime Value",
        value: `$${avgLTV.toLocaleString(undefined, { maximumFractionDigits: 0 })}`,
        icon: FaDollarSign,
        color: "text-blue-600",
        bg: "bg-blue-50",
      },
      {
        label: "Gross Revenue",
        value: `$${totalLTV.toLocaleString(undefined, { maximumFractionDigits: 0 })}`,
        icon: FaArrowUp,
        color: "text-violet-600",
        bg: "bg-violet-50",
      },
    ];
  }, [customers]);

  const filteredCustomers = useMemo(() => {
    const result = customers.filter(
      (cust) =>
        cust.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        cust.email.toLowerCase().includes(searchQuery.toLowerCase()),
    );

    if (sortConfig) {
      result.sort((a, b) => {
        const aVal = a[sortConfig.key as keyof typeof a];
        const bVal = b[sortConfig.key as keyof typeof b];

        if (aVal < bVal) {
          return sortConfig.direction === "asc" ? -1 : 1;
        }
        if (aVal > bVal) {
          return sortConfig.direction === "asc" ? 1 : -1;
        }
        return 0;
      });
    }

    return result;
  }, [customers, searchQuery, sortConfig]);

  return (
    <div className="space-y-8 select-none animate-fade-in pb-12">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-2xl font-extrabold text-secondary-900 tracking-tight">
            Customer Directory
          </h1>
          <p className="text-secondary-500 text-sm mt-1 font-medium">
            Manage your customer relationships and track lifetime performance.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="md" className="hidden sm:flex">
            Download CSV
          </Button>
          <Button variant="primary" size="md" leftIcon={<FaUserPlus />}>
            Add Customer
          </Button>
        </div>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white p-5 rounded-2xl border border-secondary-100 shadow-[0_1px_3px_0_rgba(0,0,0,0.02)] flex items-center gap-4 transition-all hover:shadow-md">
            <div className={`${stat.bg} ${stat.color} p-3 rounded-xl`}>
              <stat.icon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[11px] font-bold text-secondary-400 uppercase tracking-wider">{stat.label}</p>
              <p className="text-xl font-extrabold text-secondary-900">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filters & Sort */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-80 group">
          <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-secondary-400 group-focus-within:text-primary-500 transition-colors" />
          <input 
            type="text" 
            placeholder="Search by name or email..." 
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-secondary-100 rounded-xl text-sm font-medium focus:outline-none focus:ring-4 focus:ring-primary-500/5 focus:border-primary-500/50 transition-all shadow-[0_1px_2px_0_rgba(0,0,0,0.02)]"
            value={searchQuery}
            readOnly
          />
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-secondary-400 uppercase tracking-tighter">Sort by:</span>
          <select 
            className="bg-white border border-secondary-100 rounded-lg px-3 py-1.5 text-xs font-bold text-secondary-700 focus:outline-none focus:border-primary-500/50 cursor-pointer shadow-[0_1px_2px_0_rgba(0,0,0,0.02)]"
            onChange={(e) => {
              const [key, dir] = e.target.value.split(':');
              setSortConfig({ key, direction: dir as 'asc' | 'desc' });
            }}
          >
            <option value="name:asc">Name (A-Z)</option>
            <option value="totalSpent:desc">Highest Spent</option>
            <option value="ordersCount:desc">Most Orders</option>
            <option value="lastOrderDate:desc">Recently Active</option>
          </select>
        </div>
      </div>

      {/* Grid of Customer Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredCustomers.length === 0 ? (
          <div className="col-span-full py-24 flex flex-col items-center justify-center gap-4 bg-white rounded-3xl border border-secondary-100 border-dashed">
            <div className="h-16 w-16 bg-secondary-50/50 rounded-2xl flex items-center justify-center">
              <FaUsers className="h-8 w-8 text-secondary-200" />
            </div>
            <div className="text-center">
              <p className="text-base font-bold text-secondary-900">No customers found</p>
              <p className="text-sm text-secondary-400 font-medium">No results match your current search criteria.</p>
            </div>
            <Button variant="outline" size="sm" onClick={() => {}}>
              Clear Search
            </Button>
          </div>
        ) : (
          filteredCustomers.map((cust) => (
            <div
              key={cust.id}
              className="group bg-white rounded-3xl border border-secondary-100 shadow-[0_1px_3px_0_rgba(0,0,0,0.02)] p-6 hover:shadow-xl hover:border-primary-100/50 transition-all duration-300 flex flex-col gap-6 relative overflow-hidden"
            >
              {/* Card Accent */}
              <div className="absolute top-0 right-0 h-24 w-24 bg-primary-500/[0.03] rounded-bl-[100px] -mr-8 -mt-8 group-hover:bg-primary-500/[0.06] transition-colors" />

              <div className="flex items-start justify-between relative z-10">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <img
                      src={cust.avatar}
                      alt={cust.name}
                      referrerPolicy="no-referrer"
                      className="h-14 w-14 rounded-2xl object-cover bg-secondary-50 border-2 border-white shadow-sm"
                    />
                    <div className={`absolute -bottom-1 -right-1 h-4 w-4 rounded-full border-2 border-white ${cust.status === 'active' ? 'bg-emerald-500' : 'bg-secondary-300'}`} />
                  </div>
                  <div>
                    <h4 className="text-base font-extrabold text-secondary-900 leading-tight group-hover:text-primary-600 transition-colors">
                      {cust.name}
                    </h4>
                    <div className="flex items-center gap-1.5 mt-1 text-[12px] font-semibold text-secondary-400">
                      <FaEnvelope className="h-3 w-3 text-secondary-300" />
                      <span className="truncate max-w-[140px]">{cust.email}</span>
                    </div>
                  </div>
                </div>

                <button className="p-2 text-secondary-300 hover:text-secondary-600 transition-colors">
                  <FaEllipsisV className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Quick Metrics */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-secondary-50/30 p-4 rounded-2xl border border-secondary-100/40 group-hover:bg-white group-hover:border-primary-100/40 transition-all">
                  <span className="text-[10px] font-black text-secondary-400 uppercase tracking-[0.1em] block">Orders</span>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="p-1.5 bg-indigo-50/50 text-indigo-500 rounded-lg">
                      <FaShoppingBag className="h-3 w-3" />
                    </div>
                    <span className="text-sm font-black text-secondary-800">
                      {cust.ordersCount}
                    </span>
                  </div>
                </div>

                <div className="bg-secondary-50/30 p-4 rounded-2xl border border-secondary-100/40 group-hover:bg-white group-hover:border-primary-100/40 transition-all">
                  <span className="text-[10px] font-black text-secondary-400 uppercase tracking-[0.1em] block">LTV</span>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="p-1.5 bg-emerald-50/50 text-emerald-500 rounded-lg">
                      <FaDollarSign className="h-3 w-3" />
                    </div>
                    <span className="text-sm font-black text-secondary-900">
                      ${cust.totalSpent.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>

              {/* Activity Footer */}
              <div className="flex items-center justify-between pt-4 border-t border-secondary-100/40">
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-secondary-300 uppercase tracking-tighter">Last Active</span>
                  <span className="text-[12px] font-bold text-secondary-600">
                    {new Date(cust.lastOrderDate).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' })}
                  </span>
                </div>
                
                <button className="flex items-center gap-1.5 text-[11px] font-black text-primary-600 hover:text-primary-700 transition-colors uppercase tracking-widest group/btn">
                  View Profile
                  <FaChevronRight className="h-2.5 w-2.5 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default CustomerIndex;
