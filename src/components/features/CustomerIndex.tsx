import React from 'react';
import { useAppState } from '../../context/AppStateContext';
import { FaEnvelope, FaShoppingBag, FaDollarSign, FaCalendar } from 'react-icons/fa';
import { Badge } from '../ui/Badge';

export const CustomerIndex: React.FC = () => {
  const { customers, searchQuery } = useAppState();

  const filteredCustomers = customers.filter(cust =>
    cust.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cust.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 select-none animate-fade-in">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filteredCustomers.length === 0 ? (
          <div className="col-span-full bg-white p-12 text-center text-xs text-secondary-400 font-medium rounded-2xl border border-secondary-200">
            No customers match the query.
          </div>
        ) : (
          filteredCustomers.map((cust) => (
            <div
              key={cust.id}
              className="bg-white rounded-2xl border border-secondary-200 shadow-xs p-5 hover:shadow-md transition-shadow flex flex-col justify-between gap-5"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={cust.avatar}
                    alt={cust.name}
                    referrerPolicy="no-referrer"
                    className="h-12 w-12 rounded-xl object-cover bg-secondary-50 border border-secondary-100"
                  />
                  <div>
                    <h4 className="text-sm font-extrabold text-secondary-900 leading-tight">
                      {cust.name}
                    </h4>
                    <div className="flex items-center gap-1.5 mt-1 text-[11px] font-medium text-secondary-400">
                      <FaEnvelope className="h-3 w-3" />
                      <span className="truncate max-w-[150px]">{cust.email}</span>
                    </div>
                  </div>
                </div>

                <Badge variant={cust.status === 'active' ? 'success' : 'gray'}>
                  {cust.status === 'active' ? 'Active Account' : 'Inactive'}
                </Badge>
              </div>

              <div className="grid grid-cols-2 gap-3 bg-secondary-50/50 p-3.5 rounded-xl border border-secondary-100">
                <div>
                  <span className="text-[9px] font-bold text-secondary-400 uppercase tracking-wider block">
                    Lifetime Purchases
                  </span>
                  <div className="flex items-center gap-1 mt-1">
                    <FaShoppingBag className="h-3.5 w-3.5 text-primary-500" />
                    <span className="text-xs font-bold text-secondary-800">
                      {cust.ordersCount} orders
                    </span>
                  </div>
                </div>

                <div>
                  <span className="text-[9px] font-bold text-secondary-400 uppercase tracking-wider block">
                    Gross Spent Value
                  </span>
                  <div className="flex items-center gap-1 mt-1">
                    <FaDollarSign className="h-3.5 w-3.5 text-success-500" />
                    <span className="text-xs font-extrabold text-secondary-900">
                      ${cust.totalSpent.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="border-t border-secondary-100 pt-3.5 flex items-center justify-between text-[10px] font-semibold text-secondary-400">
                <span className="flex items-center gap-1">
                  <FaCalendar className="h-3 w-3" />
                  Last Activity Log
                </span>
                <span className="text-secondary-600 font-bold">
                  {new Date(cust.lastOrderDate).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' })}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default CustomerIndex;
