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
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../../components/ui/Card";
import { Input } from "../../components/ui/Input";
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
        const sorted = data.sort((a: Order, b: Order) => {
          return (
            new Date(b.createdAt || b.orderDate || "").getTime() -
            new Date(a.createdAt || a.orderDate || "").getTime()
          );
        });
        setOrders(sorted);
      } else {
        setError("Failed to fetch orders from server.");
      }
    } catch (err) {
      console.error("Failed to fetch orders:", err);
      setError("Connection error. Please check your internet.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const getOrderStatusBadge = (status: Order["orderStatus"] | Order["status"]) => {
    const statusMap: Record<string, { label: string; variant: "warning" | "primary" | "info" | "success" | "danger"; icon: React.ElementType }> = {
      pending: { label: "Order Placed", variant: "warning", icon: FaClock },
      processing: { label: "Processing", variant: "primary", icon: FaSyncAlt },
      shipped: { label: "Shipped", variant: "info", icon: FaTruck },
      delivered: { label: "Delivered", variant: "success", icon: FaCheckCircle },
      cancelled: { label: "Cancelled", variant: "danger", icon: FaTimesCircle },
    };
    const config = statusMap[status as string] || statusMap.pending;
    const Icon = config.icon;

    return (
      <Badge variant={config.variant} className="flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider">
        <Icon className="h-3.5 w-3.5" />
        {config.label}
      </Badge>
    );
  };

  const handleInspectOrder = (orderId: string) => {
    setSelectedOrderId(orderId);
    setActiveTab("order-confirmation");
  };

  // Filter orders by search term
  const filteredOrders = orders.filter((order) => {
    const term = searchTerm.toLowerCase();
    const orderNum = (order.orderNumber || order.id || "").toLowerCase();
    const customer = (order.shippingAddress?.name || "").toLowerCase();
    return orderNum.includes(term) || customer.includes(term);
  });

  if (loading) {
    return (
      <div className="w-full max-w-5xl mx-auto px-6 py-12 font-sans animate-fade-in">
        <div className="mb-8 space-y-2">
          <div className="h-8 w-48 bg-secondary-100 rounded-lg" />
          <div className="h-5 w-64 bg-secondary-100 rounded-lg" />
        </div>
        <div className="space-y-4">
          {[1, 2, 3].map((n) => (
            <Card key={n} className="animate-pulse">
              <CardContent className="p-5 h-24" />
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full max-w-xl mx-auto px-6 py-20 text-center font-sans animate-fade-in">
        <div className="inline-flex p-5 bg-danger-50 rounded-3xl border border-danger-100 mb-5">
          <FaTimesCircle className="h-10 w-10 text-danger-500" />
        </div>
        <h3 className="text-lg font-extrabold text-secondary-900 mb-2">Oops, Something Went Wrong</h3>
        <p className="text-sm text-secondary-500 mb-6">{error}</p>
        <Button variant="primary" leftIcon={<FaSyncAlt className="h-4 w-4" />} onClick={fetchOrders}>
          Try Again
        </Button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-5xl mx-auto px-6 py-12 font-sans animate-fade-in select-none">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-10">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-secondary-900">Order History</h1>
          <p className="text-sm text-secondary-500 mt-1 font-medium">
            View and track all your orders in one place.
          </p>
        </div>
        <Button
          variant="outline"
          leftIcon={<FaSyncAlt className="h-3.5 w-3.5" />}
          onClick={fetchOrders}
          className="text-xs font-bold"
        >
          Refresh
        </Button>
      </div>

      {orders.length === 0 ? (
        <Card className="border-dashed">
          <CardContent className="py-20 flex flex-col items-center justify-center gap-5 text-center">
            <div className="p-5 bg-secondary-50 rounded-3xl border border-secondary-100">
              <FaShoppingBag className="h-12 w-12 text-secondary-400" />
            </div>
            <div className="space-y-1">
              <h3 className="text-xl font-extrabold text-secondary-900">No Orders Yet</h3>
              <p className="text-sm text-secondary-500 font-medium max-w-sm">
                Start shopping and your orders will appear here.
              </p>
            </div>
            <Button
              variant="primary"
              onClick={() => setActiveTab("shop")}
              className="mt-2"
            >
              Start Shopping
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-5">
          <Input
            placeholder="Search orders by number or name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            leftIcon={<FaSearch className="h-4 w-4 text-secondary-400" />}
          />

          {filteredOrders.length === 0 ? (
            <Card className="border-dashed">
              <CardContent className="py-16 flex flex-col items-center justify-center gap-3 text-center">
                <FaSearch className="h-10 w-10 text-secondary-300" />
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-secondary-800">No Orders Found</h3>
                  <p className="text-sm text-secondary-500 font-medium">
                    Try adjusting your search term.
                  </p>
                </div>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3">
              {filteredOrders.map((order) => {
                const itemCount = order.items.reduce(
                  (sum, item) => sum + (item.qty || item.quantity || 1),
                  0
                );
                return (
                  <Card
                    key={order.id}
                    hoverable
                    onClick={() => handleInspectOrder(order.id)}
                    className="cursor-pointer"
                  >
                    <CardContent className="p-5">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div className="flex-1 min-w-0 space-y-2">
                          <div className="flex flex-wrap items-center gap-3">
                            <span className="text-xs font-extrabold font-mono text-secondary-500 bg-secondary-50 border border-secondary-100 px-2.5 py-1 rounded-lg">
                              #{order.orderNumber || order.id.slice(0, 12)}
                            </span>
                            <div className="flex items-center gap-1.5 text-xs text-secondary-500 font-medium">
                              <FaCalendar className="h-3.5 w-3.5 text-secondary-400" />
                              {new Date(
                                order.createdAt || order.orderDate || ""
                              ).toLocaleDateString([], {
                                month: "short",
                                day: "numeric",
                                year: "numeric",
                              })}
                            </div>
                          </div>

                          <div className="space-y-0.5">
                            <p className="text-sm font-extrabold text-secondary-900 truncate">
                              {order.shippingAddress?.name || "Customer"}
                            </p>
                            <p className="text-xs text-secondary-500 font-medium truncate">
                              {order.items
                                .map(
                                  (item) =>
                                    `${item.qty || item.quantity || 1}x ${item.name}`
                                )
                                .join(" • ")}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-row md:flex-col items-center md:items-end justify-between md:justify-center gap-3 border-t md:border-t-0 pt-3 md:pt-0 border-secondary-100/50">
                          <div className="text-left md:text-right">
                            <span className="text-[10px] font-extrabold text-secondary-400 uppercase tracking-wider block">
                              Total
                            </span>
                            <span className="text-lg font-extrabold text-secondary-900 font-mono block">
                              ${order.totalAmount.toFixed(2)}
                            </span>
                            <span className="text-[10px] text-secondary-400 block font-medium">
                              {itemCount} {itemCount === 1 ? "item" : "items"}
                            </span>
                          </div>

                          <div className="flex items-center gap-2">
                            {getOrderStatusBadge(order.orderStatus || order.status)}
                            <div className="p-2 rounded-xl bg-secondary-50 text-secondary-400 hover:text-secondary-700 transition-colors">
                              <FaEye className="h-4 w-4" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
