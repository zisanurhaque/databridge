"use client";

import React, { ReactNode } from "react";
import { Footer } from "../components/layout/Footer";
import { Navbar } from "../components/layout/Navbar";
import { Providers } from "../components/layout/Providers";
import { Sidebar } from "../components/layout/Sidebar";
import { useAppState } from "../context/AppStateContext";
import "./globals.css";

interface RootLayoutProps {
  children: ReactNode;
}

const LayoutContent: React.FC<RootLayoutProps> = ({ children }) => {
  const { activeTab } = useAppState();
  const isShop =
    activeTab === "home" ||
    activeTab === "shop" ||
    activeTab === "product-detail" ||
    activeTab === "cart" ||
    activeTab === "checkout" ||
    activeTab === "order-confirmation" ||
    activeTab === "order-history" ||
    activeTab === "login" ||
    activeTab === "register";
  const isAuthPage = activeTab === "login" || activeTab === "register";
  const isAdminPage =
    activeTab === "dashboard" ||
    activeTab === "inventory" ||
    activeTab === "orders" ||
    activeTab === "customers" ||
    activeTab === "analytics";

  return (
    <div
      className={`min-h-screen flex flex-col bg-secondary-50 font-sans ${isAdminPage ? "h-screen overflow-hidden" : ""}`}
    >
      {/* Responsive Navbar only shown on customer storefront */}
      {isShop && !isAuthPage && <Navbar />}

      {/* Dynamic Main Page Content */}
      {isAdminPage ? (
        <div className="flex flex-1 overflow-hidden">
          <Sidebar />
          <main className="flex-1 overflow-y-auto bg-secondary-50 p-6 overscroll-contain">
            {children}
          </main>
        </div>
      ) : (
        <main className="flex-1 flex flex-col w-full">{children}</main>
      )}

      {/* Global Footer only shown on customer storefront */}
      {isShop && !isAuthPage && <Footer />}
    </div>
  );
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <LayoutContent>{children}</LayoutContent>
        </Providers>
      </body>
    </html>
  );
}
