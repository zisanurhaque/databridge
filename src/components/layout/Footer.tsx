import React from 'react';
import { FaDatabase, FaGithub, FaTwitter, FaExternalLinkAlt } from 'react-icons/fa';
import { useAppState } from '../../context/AppStateContext';

export const Footer: React.FC = () => {
  const { setActiveTab } = useAppState();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary-50/50 border-t border-secondary-200/50 font-sans mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 lg:gap-8 mb-16">
          
          {/* Brand Segment - Spans 2 columns */}
          <div className="lg:col-span-2 space-y-5">
            <button
              onClick={() => setActiveTab('home')}
              className="flex items-center gap-2.5 text-secondary-900 hover:text-primary-600 transition-colors duration-200 outline-hidden group"
              aria-label="DataBridge Home"
            >
              <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-primary-600 to-indigo-500 flex items-center justify-center text-white shadow-lg shadow-primary-500/10 group-hover:scale-105 transition-all duration-300">
                <FaDatabase className="h-4.5 w-4.5" />
              </div>
              <span className="text-base font-extrabold tracking-tight text-secondary-900">
                Data<span className="bg-gradient-to-r from-primary-600 to-indigo-600 bg-clip-text text-transparent">Bridge</span>
              </span>
            </button>
            <p className="text-xs leading-relaxed text-secondary-500 max-w-xs font-semibold">
              Eliminate manual data updates. Turn complex spreadsheet cells into enterprise storefronts, auto-restocking alerts, and live ERP webhook dispatches.
            </p>
            
            {/* Minimalist Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://github.com"
                target="_blank"
                referrerPolicy="no-referrer"
                className="p-2 rounded-lg bg-white border border-secondary-200 hover:border-secondary-300 hover:bg-secondary-50 text-secondary-500 hover:text-secondary-950 transition-all duration-200 shadow-xs"
                aria-label="GitHub Repository"
              >
                <FaGithub className="h-4 w-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                referrerPolicy="no-referrer"
                className="p-2 rounded-lg bg-white border border-secondary-200 hover:border-secondary-300 hover:bg-secondary-50 text-secondary-500 hover:text-secondary-950 transition-all duration-200 shadow-xs"
                aria-label="Twitter Account"
              >
                <FaTwitter className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Product Category */}
          <div className="space-y-4">
            <h4 className="text-[10px] font-extrabold text-secondary-400 uppercase tracking-widest">
              Storefront
            </h4>
            <ul className="space-y-2.5">
              {[
                { id: 'shop', label: 'Browse Products' },
                { id: 'cart', label: 'View Cart' },
                { id: 'order-history', label: 'My Order History' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => setActiveTab(link.id)}
                    className="text-xs font-semibold text-secondary-500 hover:text-primary-600 transition-colors duration-200 cursor-pointer block text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Admin Suite Category */}
          <div className="space-y-4">
            <h4 className="text-[10px] font-extrabold text-secondary-400 uppercase tracking-widest">
              Admin Suite
            </h4>
            <ul className="space-y-2.5">
              {[
                { id: 'dashboard', label: 'Executive Dashboard' },
                { id: 'inventory', label: 'Stock Ledger Registry' },
                { id: 'orders', label: 'Order Dispatch Center' },
                { id: 'analytics', label: 'Margin Analytics Panel' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => setActiveTab(link.id)}
                    className="text-xs font-semibold text-secondary-500 hover:text-primary-600 transition-colors duration-200 cursor-pointer block text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Developer Resources Category */}
          <div className="space-y-4">
            <h4 className="text-[10px] font-extrabold text-secondary-400 uppercase tracking-widest">
              Developers
            </h4>
            <ul className="space-y-2.5 text-xs font-semibold text-secondary-500">
              <li>
                <a
                  href="https://ai.studio/build"
                  target="_blank"
                  referrerPolicy="no-referrer"
                  className="inline-flex items-center gap-1 hover:text-primary-600 transition-colors duration-200"
                >
                  AI Studio Platform
                  <FaExternalLinkAlt className="h-3 w-3 text-secondary-400" />
                </a>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab('home')}
                  className="hover:text-primary-600 transition-colors duration-200 cursor-pointer text-left"
                >
                  Excel Sync Rules
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab('home')}
                  className="hover:text-primary-600 transition-colors duration-200 cursor-pointer text-left"
                >
                  API Reference Docs
                </button>
              </li>
            </ul>
          </div>

          {/* Company / Legal Category */}
          <div className="space-y-4">
            <h4 className="text-[10px] font-extrabold text-secondary-400 uppercase tracking-widest">
              Enterprise
            </h4>
            <ul className="space-y-2.5 text-xs font-semibold text-secondary-500">
              <li>
                <a href="#privacy" className="hover:text-primary-600 transition-colors duration-200">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#terms" className="hover:text-primary-600 transition-colors duration-200">
                  Terms of Service
                </a>
              </li>
              <li>
                <span className="text-secondary-400 font-mono text-[10px] block mt-1">Status: Operational</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Divider and Copyright */}
        <div className="pt-8 border-t border-secondary-200/50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11px] font-semibold text-secondary-400 text-center sm:text-left leading-relaxed">
            &copy; {currentYear} DataBridge Inc. All rights reserved. Precision-engineered bi-directional synchronization solutions.
          </p>
        </div>
      </div>
    </footer>
  );
};
