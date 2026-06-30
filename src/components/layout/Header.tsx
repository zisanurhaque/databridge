import React, { useEffect, useRef, useState } from "react";
import {
  FaBell,
  FaCalendar,
  FaCheckCircle,
  FaCheckDouble,
  FaExclamationTriangle,
  FaInfoCircle,
  FaSearch,
  FaTimesCircle,
} from "react-icons/fa";
import { useAppState } from "../../context/AppStateContext";

export const Header: React.FC = () => {
  const {
    activeTab,
    searchQuery,
    setSearchQuery,
    alerts,
    unreadAlertCount,
    markAlertAsRead,
    markAllAlertsAsRead,
  } = useAppState();

  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const getPageTitle = () => {
    switch (activeTab) {
      case "dashboard":
        return "Executive Overview";
      case "inventory":
        return "Inventory Stock Ledger";
      case "orders":
        return "Storefront Order Registry";
      case "customers":
        return "Customer Accounts Index";
      case "analytics":
        return "Performance & Margin Analysis";
      default:
        return "DataBridge";
    }
  };

  const getPageSubtitle = () => {
    switch (activeTab) {
      case "dashboard":
        return "Core performance channels and action alerts.";
      case "inventory":
        return "Track, restock, and filter product lines and SKUs.";
      case "orders":
        return "Fulfill client shipments and monitor payment flows.";
      case "customers":
        return "Manage client purchase records and loyalty activity.";
      case "analytics":
        return "Review gross profit margins and category distribution.";
      default:
        return "Data synchronization hub.";
    }
  };

  const getAlertIcon = (type: string) => {
    switch (type) {
      case "warning":
        return <FaExclamationTriangle className="h-4 w-4 text-warning-500" />;
      case "error":
        return <FaTimesCircle className="h-4 w-4 text-danger-500" />;
      case "success":
        return <FaCheckCircle className="h-4 w-4 text-success-500" />;
      default:
        return <FaInfoCircle className="h-4 w-4 text-primary-500" />;
    }
  };

  return (
    <header className="h-16 border-b border-secondary-200 bg-white px-6 flex items-center justify-between sticky top-0 z-40 select-none">
      {/* Search Bar & Page Context Title */}
      <div className="flex items-center gap-6 flex-1 max-w-xl">
        <div className="hidden md:block">
          <h2 className="text-sm font-bold text-secondary-900 leading-none">
            {getPageTitle()}
          </h2>
          <span className="text-[10px] font-medium text-secondary-400 mt-0.5 block">
            {getPageSubtitle()}
          </span>
        </div>

        {/* Global Tab-specific Search Input */}
        <div className="relative w-full max-w-xs ml-4">
          <FaSearch className="absolute left-3 top-2.5 h-4 w-4 text-secondary-400 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={`Search ${activeTab === "dashboard" ? "everything..." : activeTab}...`}
            className="w-full bg-secondary-50 border border-secondary-200 rounded-xl py-1.5 pl-9 pr-4 text-xs font-medium placeholder-secondary-400 focus:outline-hidden focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition-all duration-200"
          />
        </div>
      </div>

      {/* Right Utility Bar */}
      <div className="flex items-center gap-4">
        {/* Date Display */}
        <div className="hidden xl:flex items-center gap-2 text-xs font-semibold text-secondary-500 bg-secondary-50 px-3 py-1.5 rounded-xl border border-secondary-100">
          <FaCalendar className="h-3.5 w-3.5 text-secondary-400" />
          <span>June 29, 2026</span>
        </div>

        {/* Notifications Alert Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="relative p-2 rounded-xl text-secondary-400 hover:bg-secondary-50 hover:text-secondary-600 border border-transparent hover:border-secondary-100 transition-all duration-200 cursor-pointer"
          >
            <FaBell className="h-4.5 w-4.5" />
            {unreadAlertCount > 0 && (
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-accent-500 animate-pulse" />
            )}
          </button>

          {/* Alert Dropdown content */}
          {isOpen && (
            <div className="absolute right-0 mt-2 w-80 rounded-2xl bg-white border border-secondary-200 shadow-xl overflow-hidden z-50">
              <div className="px-4 py-3 border-b border-secondary-100 flex items-center justify-between bg-secondary-50/50">
                <span className="text-xs font-bold text-secondary-900">
                  System Alerts ({unreadAlertCount})
                </span>
                {unreadAlertCount > 0 && (
                  <button
                    onClick={markAllAlertsAsRead}
                    className="text-[10px] font-bold text-primary-600 hover:text-primary-800 flex items-center gap-1 cursor-pointer"
                  >
                    <FaCheckDouble className="h-3.5 w-3.5" />
                    Clear all
                  </button>
                )}
              </div>

              <div className="max-h-72 overflow-y-auto divide-y divide-secondary-50">
                {alerts.length === 0 ? (
                  <div className="p-4 text-center text-xs text-secondary-400 font-medium">
                    No system messages.
                  </div>
                ) : (
                  alerts.map((alert) => (
                    <div
                      key={alert.id}
                      onClick={() => markAlertAsRead(alert.id)}
                      className={`p-3 text-left transition-colors duration-150 cursor-pointer flex gap-2.5 ${
                        alert.read
                          ? "bg-white opacity-60"
                          : "bg-primary-50/20 hover:bg-primary-50/40"
                      }`}
                    >
                      <div className="mt-0.5 flex-shrink-0">
                        {getAlertIcon(alert.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p
                          className={`text-[11px] leading-relaxed font-medium text-secondary-700 ${!alert.read && "font-semibold text-secondary-900"}`}
                        >
                          {alert.message}
                        </p>
                        <span className="text-[9px] font-medium text-secondary-400 mt-1 block">
                          {new Date(alert.timestamp).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* User profile card */}
        <div className="flex items-center gap-2 pl-2 border-l border-secondary-200">
          <div className="h-8 w-8 rounded-full bg-primary-100 border border-primary-200 flex items-center justify-center text-xs font-bold text-primary-700">
            MB
          </div>
          <div className="hidden sm:block text-left leading-none">
            <span className="text-xs font-bold text-secondary-800 block">
              M. Abubakkar
            </span>
            <span className="text-[10px] font-medium text-secondary-400">
              Merchant Admin
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};
