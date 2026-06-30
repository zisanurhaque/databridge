import React from 'react';
import { useAppState } from '../../context/AppStateContext';
import { 
  FaHome,
  FaBox, 
  FaShoppingCart, 
  FaUsers, 
  FaChartBar, 
  FaLayerGroup, 
  FaArrowLeft
} from 'react-icons/fa';

export const Sidebar: React.FC = () => {
  const { activeTab, setActiveTab, unreadAlertCount } = useAppState();

  const navItems = [
    { id: 'dashboard', label: 'Overview', icon: FaHome },
    { id: 'inventory', label: 'Inventory', icon: FaBox },
    { id: 'orders', label: 'Orders', icon: FaShoppingCart },
    { id: 'customers', label: 'Customers', icon: FaUsers },
    { id: 'analytics', label: 'Analytics', icon: FaChartBar },
  ];

  return (
    <aside className="w-64 border-r border-neutral-200 bg-neutral-50/50 h-screen sticky top-0 flex flex-col justify-between font-sans">
      <div className="flex flex-col flex-1">
        {/* Workspace Brand */}
        <div className="h-14 flex items-center px-5 border-b border-neutral-200 gap-3">
          <div className="h-6 w-6 rounded bg-neutral-900 flex items-center justify-center text-white shadow-sm">
            <FaLayerGroup className="h-3.5 w-3.5" />
          </div>
          <div>
            <h1 className="text-sm font-semibold text-neutral-900 tracking-tight leading-none">
              DataBridge
            </h1>
          </div>
        </div>

        {/* Navigation Elements */}
        <nav className="p-3 space-y-1 flex-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-[13px] font-medium transition-all group ${
                  isActive 
                    ? 'bg-white shadow-sm border border-neutral-200/60 text-neutral-900' 
                    : 'text-neutral-600 hover:bg-neutral-200/50 hover:text-neutral-900 border border-transparent'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`h-4 w-4 ${
                    isActive ? 'text-neutral-900' : 'text-neutral-400 group-hover:text-neutral-600'
                  }`} />
                  <span>{item.label}</span>
                </div>

                {item.id === 'orders' && unreadAlertCount > 0 && (
                  <span className="bg-neutral-900 text-white text-[10px] font-medium px-1.5 py-0.5 rounded-full">
                    {unreadAlertCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="p-3 border-t border-neutral-200/80">
        <button
          onClick={() => setActiveTab('shop')}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-md text-[13px] font-medium text-neutral-600 hover:bg-neutral-200/50 hover:text-neutral-900 transition-colors border border-transparent mb-4"
        >
          <FaArrowLeft className="h-3.5 w-3.5 text-neutral-400" />
          <span>Back to Storefront</span>
        </button>

        <div className="px-3 flex items-center gap-3">
          <div className="relative flex items-center justify-center">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span className="absolute h-2 w-2 rounded-full bg-emerald-500 animate-ping opacity-75" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[11px] font-medium text-neutral-500 truncate">
              System Operational
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
};

