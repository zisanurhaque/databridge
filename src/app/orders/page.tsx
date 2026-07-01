"use client";

import { useEffect, useState } from "react";
import {
  FaCalendar,
  FaCheckCircle,
  FaClock,
  FaEye,
  FaSearch,
  FaShoppingBag,
  FaSyncAlt,
  FaTimesCircle,
  FaTruck,
} from "react-icons/fa";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";
import { Card, CardContent } from "../../components/ui/Card";
import { useAppState } from "../../context/AppStateContext";
import { Order } from "../../types";

export default function OrderHistoryPage() {
  const { setActiveTab, setSelectedOrderId } = useAppState();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch("/api/orders");
      if (res.ok) {
        const data = await res.json();
        // Sort orders so most recent is first
        const sorted = data.sort((a: Order, b: Order) => {
          return (
            new Date(b.createdAt || b.orderDate || "").getTime() -
            new Date(a.createdAt || a.orderDate || "").getTime()
          );
        });
        setOrders(sorted);
      } else {
        setError("Failed to fetch orders from full-stack server.");
      }
    } catch (err) {
      console.error("Failed to fetch orders:", err);
      setError("Connection error sync. Check backend server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const getOrderStatusBadge = (status: Order["orderStatus"]) => {
    switch (status) {
      case "pending":
        return (
          <Badge
            variant="warning"
            className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold font-sans"
          >
            <FaClock className="h-3.5 w-3.5" />
            <span>Order Placed</span>
          </Badge>
        );
      case "processing":
        return (
          <Badge
            variant="primary"
            className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold font-sans"
          >
            <FaSyncAlt className="h-3.5 w-3.5 animate-spin" />
            <span>Processing</span>
          </Badge>
        );
      case "shipped":
        return (
          <Badge
            variant="info"
            className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold font-sans"
          >
            <FaTruck className="h-3.5 w-3.5" />
            <span>Shipped</span>
          </Badge>
        );
      case "delivered":
        return (
          <Badge
            variant="success"
            className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold font-sans"
          >
            <FaCheckCircle className="h-3.5 w-3.5" />
            <span>Delivered</span>
          </Badge>
        );
      default:
        return (
          <Badge
            variant="danger"
            className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold font-sans"
          >
            <FaTimesCircle className="h-3.5 w-3.5" />
            <span>Cancelled</span>
          </Badge>
        );
    }
  };

  const handleInspectOrder = (orderId: string) => {
    setSelectedOrderId(orderId);
    setActiveTab("order-confirmation");
  };

  // Filter orders by search term (Order Number or Customer Name)
  const filteredOrders = orders.filter((order) => {
    const term = searchTerm.toLowerCase();
    const orderNum = (order.orderNumber || order.id || "").toLowerCase();
    const customer = (order.shippingAddress?.name || "").toLowerCase();
    return orderNum.includes(term) || customer.includes(term);
  });

  return (
    <div className="w-full max-w-5xl mx-auto font-sans animate-fade-in select-none">
      {/* Header section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-neutral-900">
            Order History
          </h1>
          <p className="text-sm text-neutral-500 mt-1">
            Track and manage your premium purchases and transaction details
            dynamically.
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={fetchOrders}
          className="self-start sm:self-auto text-xs"
        >
          <FaSyncAlt className="h-3.5 w-3.5 mr-1.5" />
          <span>Refresh List</span>
        </Button>
      </div>

      {/* Main content split */}
      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((n) => (
            <Card
              key={n}
              className="bg-white border border-neutral-200 animate-pulse"
            >
              <CardContent className="p-6 h-24" />
            </Card>
          ))}
        </div>
      ) : error ? (
        <div className="bg-danger-50 border border-danger-200 text-danger-700 p-6 rounded-2xl flex flex-col items-center text-center gap-3">
          <FaTimesCircle className="h-10 w-10 text-danger-500" />
          <h3 className="text-sm font-bold">Sync Error</h3>
          <p className="text-xs text-neutral-500 max-w-sm">{error}</p>
          <Button
            variant="outline"
            size="sm"
            onClick={fetchOrders}
            className="mt-2"
          >
            Retry Connection
          </Button>
        </div>
      ) : orders.length === 0 ? (
        <div className="text-center py-16 bg-white border border-neutral-100 rounded-2xl p-8">
          <div className="inline-flex p-4 bg-neutral-50 rounded-full text-neutral-400 mb-4">
            <FaShoppingBag className="h-10 w-10" />
          </div>
          <h3 className="text-lg font-bold text-neutral-900">
            No Orders Logged Yet
          </h3>
          <p className="text-sm text-neutral-500 mt-1 max-w-md mx-auto">
            Once you check out items from your shopping cart, they will appear
            in this persistent history portal.
          </p>
          <div className="mt-6">
            <Button
              variant="primary"
              size="sm"
              onClick={() => setActiveTab("shop")}
            >
              Go Shopping Now
            </Button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Search bar helper */}
          <div className="relative">
            <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
            <input
              type="text"
              placeholder="Search by Order # or recipient name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white border border-neutral-200 rounded-xl py-2.5 pl-10 pr-4 text-xs font-medium text-neutral-800 placeholder-neutral-400 focus:outline-hidden focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
            />
          </div>

          {/* Orders ledger */}
          <div className="space-y-3">
            {filteredOrders.length === 0 ? (
              <div className="text-center py-10 text-xs text-neutral-400 font-medium">
                No orders match your search criteria.
              </div>
            ) : (
              filteredOrders.map((order) => {
                const itemCount = order.items.reduce(
                  (sum, item) => sum + (item.qty || item.quantity || 1),
                  0,
                );
                return (
                  <Card
                    key={order.id}
                    className="bg-white border border-neutral-200 rounded-2xl hover:border-primary-300 hover:shadow-md transition-all duration-200 overflow-hidden cursor-pointer"
                    onClick={() => handleInspectOrder(order.id)}
                  >
                    <CardContent className="p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
                      {/* Left: Info details */}
                      <div className="space-y-2 flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="text-xs font-bold font-mono text-neutral-500 bg-neutral-100 px-2 py-0.5 rounded">
                            #{order.orderNumber || order.id.slice(0, 12)}
                          </span>

                          <div className="flex items-center gap-1.5 text-xs text-neutral-400 font-semibold">
                            <FaCalendar className="h-3.5 w-3.5 text-neutral-300" />
                            <span>
                              {new Date(
                                order.createdAt || order.orderDate || "",
                              ).toLocaleDateString([], {
                                month: "short",
                                day: "numeric",
                                year: "numeric",
                              })}
                            </span>
                          </div>
                        </div>

                        <div className="space-y-0.5">
                          <p className="text-sm font-extrabold text-neutral-900 truncate">
                            Recipient:{" "}
                            {order.shippingAddress?.name || "Customer"}
                          </p>
                          <p className="text-xs text-neutral-500 font-semibold line-clamp-1">
                            {order.items
                              .map(
                                (item) =>
                                  `${item.qty || item.quantity || 1}x ${item.name}`,
                              )
                              .join(", ")}
                          </p>
                        </div>
                      </div>

                      {/* Right: Badge, Cost, Action link */}
                      <div className="flex flex-row md:flex-col items-center md:items-end justify-between md:justify-center gap-4 shrink-0 border-t md:border-t-0 pt-4 md:pt-0 border-neutral-100">
                        <div className="text-left md:text-right">
                          <span className="text-xs font-bold text-neutral-400 block uppercase tracking-wider">
                            Total amount
                          </span>
                          <span className="text-base font-extrabold text-neutral-900 font-mono block">
                            ${order.totalAmount.toFixed(2)}
                          </span>
                          <span className="text-[10px] text-neutral-400 block font-semibold">
                            {itemCount} {itemCount === 1 ? "item" : "items"}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          {getOrderStatusBadge(
                            order.orderStatus || order.status,
                          )}
                          <div className="p-1.5 rounded-lg bg-neutral-50 text-neutral-500 hover:text-neutral-800 transition-colors">
                            <FaEye className="h-4 w-4" />
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
