
// TODO: replace with Auth.js session in Phase 6
import React, { useState } from "react";
import {
  FaBars,
  FaChevronDown,
  FaDatabase,
  FaShareAlt,
  FaShieldAlt,
  FaShoppingCart,
  FaSignInAlt,
  FaSignOutAlt,
  FaSyncAlt,
  FaTimes,
  FaUserPlus,
} from "react-icons/fa";
import { useAppState } from "../../context/AppStateContext";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const { activeTab, setActiveTab } = useAppState();
  const { totalItems } = useCart();
  const { currentUser, logout } = useAuth();

  const cartItemCount = totalItems;

  // Build navItems based on user role
  const navItems = [
    { id: "home", label: "Home" },
    { id: "shop", label: "Shop" },
  ];

  if (currentUser) {
    navItems.push({ id: "order-history", label: "My Orders" });

    if (currentUser.role === "admin") {
      navItems.push({ id: "dashboard", label: "Admin Dashboard" });
    }
  }

  const handleLogout = () => {
    logout();
    setActiveTab("home");
    setIsOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-secondary-200/50 bg-white/75 backdrop-blur-md transition-all duration-300 font-sans shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo & Desktop Nav Links */}
          <div className="flex items-center gap-8">
            <button
              onClick={() => setActiveTab("home")}
              className="flex items-center gap-2.5 text-secondary-900 hover:text-primary-600 transition-colors duration-200 outline-hidden group"
              aria-label="DataBridge Home"
            >
              <div className="h-9 w-9 rounded-xl bg-linear-to-tr from-primary-600 to-indigo-500 flex items-center justify-center text-white shadow-lg shadow-primary-500/15 group-hover:scale-105 transition-all duration-300">
                <FaDatabase className="h-5 w-5" />
              </div>
              <span className="text-base font-extrabold tracking-tight text-secondary-900">
                Data
                <span className="bg-linear-to-r from-primary-600 to-indigo-600 bg-clip-text text-transparent">
                  Bridge
                </span>
              </span>
            </button>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1.5">
              {navItems.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      setSolutionsOpen(false);
                    }}
                    className={`relative px-3.5 py-1.5 rounded-lg text-xs font-bold tracking-tight transition-all duration-200 outline-hidden ${
                      isActive
                        ? "text-primary-600 bg-primary-50/50"
                        : "text-secondary-600 hover:text-secondary-900 hover:bg-secondary-50/70"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="absolute bottom-0 left-3.5 right-3.5 h-0.5 bg-primary-600 rounded-full" />
                    )}
                  </button>
                );
              })}

              {/* Solutions Dropdown Menu */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setSolutionsOpen(!solutionsOpen)}
                  onMouseEnter={() => setSolutionsOpen(true)}
                  className={`flex items-center gap-1 px-3.5 py-1.5 rounded-lg text-xs font-bold tracking-tight transition-all duration-200 outline-hidden cursor-pointer ${
                    solutionsOpen
                      ? "text-primary-600 bg-primary-50/50"
                      : "text-secondary-600 hover:text-secondary-900 hover:bg-secondary-50/70"
                  }`}
                >
                  <span>Solutions</span>
                  <FaChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${solutionsOpen ? "rotate-180 text-primary-600" : "text-secondary-400"}`}
                  />
                </button>

                {solutionsOpen && (
                  <div
                    className="absolute top-full left-0 mt-2 w-80 bg-white border border-secondary-200 rounded-2xl p-4 shadow-xl z-50 animate-fade-in"
                    onMouseLeave={() => setSolutionsOpen(false)}
                  >
                    <div className="space-y-2">
                      <div
                        className="flex items-start gap-3 hover:bg-secondary-50 p-2.5 rounded-xl transition-all cursor-pointer group/item"
                        onClick={() => {
                          setActiveTab("home");
                          setSolutionsOpen(false);
                        }}
                      >
                        <div className="h-8 w-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                          <FaDatabase className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-secondary-900 group-hover/item:text-primary-600 transition-colors">
                            Excel Ledger Sync
                          </p>
                          <p className="text-[10px] text-secondary-400 leading-tight">
                            Bi-directional cell-mapping system.
                          </p>
                        </div>
                      </div>

                      <div
                        className="flex items-start gap-3 hover:bg-secondary-50 p-2.5 rounded-xl transition-all cursor-pointer group/item"
                        onClick={() => {
                          setActiveTab("home");
                          setSolutionsOpen(false);
                        }}
                      >
                        <div className="h-8 w-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                          <FaSyncAlt className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-secondary-900 group-hover/item:text-primary-600 transition-colors">
                            Safety Trigger Alerts
                          </p>
                          <p className="text-[10px] text-secondary-400 leading-tight">
                            Automate restocks and scan thresholds.
                          </p>
                        </div>
                      </div>

                      <div
                        className="flex items-start gap-3 hover:bg-secondary-50 p-2.5 rounded-xl transition-all cursor-pointer group/item"
                        onClick={() => {
                          setActiveTab("home");
                          setSolutionsOpen(false);
                        }}
                      >
                        <div className="h-8 w-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                          <FaShareAlt className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-secondary-900 group-hover/item:text-primary-600 transition-colors">
                            Enterprise Webhooks
                          </p>
                          <p className="text-[10px] text-secondary-400 leading-tight">
                            Broadcast dispatch alerts instantly.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Utilities (Cart, Auth, Mobile Menu Btn) */}
          <div className="flex items-center gap-4">
            {/* Cart Icon Link */}
            <button
              onClick={() => setActiveTab("cart")}
              className="relative p-2.5 rounded-xl text-secondary-500 hover:text-secondary-800 hover:bg-secondary-50 transition-all duration-200 outline-hidden cursor-pointer"
              aria-label="Shopping Cart"
            >
              <FaShoppingCart className="h-5 w-5" />
              {cartItemCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-5 h-5 px-1.5 rounded-full bg-accent-500 text-[10px] font-bold text-white flex items-center justify-center border-2 border-white animate-pulse">
                  {cartItemCount}
                </span>
              )}
            </button>

            {/* Desktop Auth Links */}
            <div className="hidden md:flex items-center gap-3 pl-3.5 border-l border-secondary-200/60">
              {currentUser ? (
                <div className="flex items-center gap-3">
                  <div className="flex flex-col items-end">
                    <span className="text-xs font-bold text-secondary-900">
                      {currentUser.name}
                    </span>
                    <span className="text-[10px] text-secondary-400 font-mono capitalize flex items-center gap-1">
                      {currentUser.role === "admin" && (
                        <FaShieldAlt className="h-3 w-3 text-primary-500" />
                      )}
                      {currentUser.role}
                    </span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-danger-600 hover:text-danger-700 px-3 py-2 rounded-xl transition-colors hover:bg-danger-50 cursor-pointer"
                  >
                    <FaSignOutAlt className="h-3.5 w-3.5" />
                    <span>Logout</span>
                  </button>
                </div>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => setActiveTab("login")}
                    className={`inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-2.5 rounded-xl transition-all duration-150 cursor-pointer outline-hidden ${
                      activeTab === "login"
                        ? "text-primary-600"
                        : "text-secondary-600 hover:text-secondary-900 hover:bg-secondary-50/70"
                    }`}
                  >
                    <FaSignInAlt className="h-3.5 w-3.5" />
                    <span>Sign In</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("register")}
                    className={`inline-flex items-center gap-1.5 text-xs font-bold px-4 py-2.5 rounded-xl shadow-md shadow-primary-500/10 transition-all duration-150 cursor-pointer outline-hidden ${
                      activeTab === "register"
                        ? "bg-primary-700 text-white"
                        : "bg-primary-600 text-white hover:bg-primary-700 hover:scale-[1.02]"
                    }`}
                  >
                    <FaUserPlus className="h-3.5 w-3.5 text-primary-200" />
                    <span>Get Started</span>
                  </button>
                </>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl text-secondary-500 hover:text-secondary-800 hover:bg-secondary-50 transition-colors md:hidden outline-hidden"
              aria-expanded={isOpen}
              aria-label="Toggle Main Navigation Menu"
            >
              {isOpen ? (
                <FaTimes className="h-5 w-5" />
              ) : (
                <FaBars className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isOpen && (
        <div className="md:hidden border-t border-secondary-50 bg-white">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setIsOpen(false);
                  }}
                  className={`w-full text-left block px-4 py-2.5 rounded-xl text-sm font-semibold tracking-tight transition-all ${
                    isActive
                      ? "bg-primary-50 text-primary-600"
                      : "text-secondary-600 hover:text-secondary-900 hover:bg-secondary-50"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Mobile Auth Area */}
          <div className="pt-4 pb-4 border-t border-secondary-100 px-4 space-y-2">
            {currentUser ? (
              <div className="space-y-2">
                <div className="px-4 py-1.5 bg-secondary-50 rounded-xl">
                  <p className="text-xs font-bold text-secondary-800">
                    {currentUser.name}
                  </p>
                  <p className="text-[10px] text-secondary-400 font-mono">
                    {currentUser.email}
                  </p>
                </div>
                <button
                  onClick={handleLogout}
                  className="w-full text-center block px-4 py-2.5 rounded-xl text-sm font-semibold text-danger-600 bg-danger-50/50 hover:bg-danger-50 transition-colors"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab("login");
                    setIsOpen(false);
                  }}
                  className="inline-flex items-center justify-center gap-1.5 text-xs font-bold text-secondary-600 hover:text-secondary-900 px-3.5 py-2.5 rounded-xl transition-all hover:bg-secondary-50 border border-secondary-200"
                >
                  <FaSignInAlt className="h-3.5 w-3.5 text-secondary-400" />
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab("register");
                    setIsOpen(false);
                  }}
                  className="inline-flex items-center justify-center gap-1.5 bg-primary-600 text-white hover:bg-primary-700 text-xs font-bold px-3.5 py-2.5 rounded-xl shadow-xs transition-all"
                >
                  <FaUserPlus className="h-3.5 w-3.5 text-primary-200" />
                  Register
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};
