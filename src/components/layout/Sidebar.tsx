import React from "react";
import {
  FaArrowLeft,
  FaBox,
  FaChartBar,
  FaHome,
  FaLayerGroup,
  FaShoppingCart,
  FaUsers,
} from "react-icons/fa";
import { useAppState } from "../../context/AppStateContext";

export const Sidebar: React.FC = () => {
  const { activeTab, setActiveTab, unreadAlertCount } = useAppState();

  const navItems = [
    { id: "dashboard", label: "Overview", icon: FaHome },
    { id: "inventory", label: "Inventory", icon: FaBox },
    { id: "orders", label: "Orders", icon: FaShoppingCart },
    { id: "customers", label: "Customers", icon: FaUsers },
    { id: "analytics", label: "Analytics", icon: FaChartBar },
  ];

  return (
    <aside className="w-64 border-r border-secondary-200 bg-secondary-50 h-screen flex flex-col justify-between font-sans flex-shrink-0">
      <div className="flex flex-col flex-1 overflow-hidden">
        {/* Workspace Brand */}
        <div className="h-14 flex items-center px-5 border-b border-secondary-200 gap-3 flex-shrink-0">
          <div className="h-7 w-7 rounded-xl bg-gradient-to-br from-primary-600 to-indigo-700 flex items-center justify-center text-white shadow-md">
            <FaLayerGroup className="h-4 w-4" />
          </div>
          <div>
            <h1 className="text-sm font-bold text-secondary-900 tracking-tight leading-none">
              DataBridge
            </h1>
          </div>
        </div>

        {/* Navigation Elements */}
        <nav className="p-4 space-y-1.5 flex-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 group ${
                  isActive
                    ? "bg-white shadow-sm border border-secondary-200 text-secondary-900"
                    : "text-secondary-600 hover:bg-white hover:text-secondary-900 border border-transparent hover:border-secondary-100"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={`h-4.5 w-4.5 ${
                      isActive
                        ? "text-primary-600"
                        : "text-secondary-400 group-hover:text-secondary-600"
                    }`}
                  />
                  <span>{item.label}</span>
                </div>

                {item.id === "orders" && unreadAlertCount > 0 && (
                  <span className="bg-primary-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                    {unreadAlertCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="p-4 border-t border-secondary-200 flex-shrink-0">
        <button
          onClick={() => setActiveTab("shop")}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-secondary-600 hover:bg-white hover:text-secondary-900 transition-all duration-200 border border-transparent mb-4"
        >
          <FaArrowLeft className="h-4 w-4 text-secondary-400" />
          <span>Back to Storefront</span>
        </button>

        <div className="px-4 flex items-center gap-3">
          <div className="relative flex items-center justify-center">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
            <span className="absolute h-2.5 w-2.5 rounded-full bg-emerald-500 animate-ping opacity-75" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-secondary-600 truncate">
              System Operational
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
};
