import React, { useState } from "react";
import {
  FaBox,
  FaCheckCircle,
  FaClock,
  FaEye,
  FaMapMarkerAlt,
  FaTimesCircle,
  FaTruck,
  FaUser,
} from "react-icons/fa";
import { useAppState } from "../../context/AppStateContext";
import { Order } from "../../types";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/Card";

export const OrderRegistry: React.FC = () => {
  const { orders, updateOrderStatus, searchQuery } = useAppState();
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<string>("All");

  const filteredOrders = orders.filter((ord) => {
    const matchesSearch =
      searchQuery === "" ||
      ord.customerName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ord.orderNumber?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ord.customerEmail?.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus =
      selectedStatus === "All" || ord.status === selectedStatus.toLowerCase();

    return matchesSearch && matchesStatus;
  });

  const getOrderStatusBadge = (status: Order["status"]) => {
    const statusMap = {
      pending: { label: "Pending", variant: "warning" as const, icon: FaClock },
      processing: {
        label: "Processing",
        variant: "primary" as const,
        icon: FaClock,
      },
      shipped: { label: "Shipped", variant: "info" as const, icon: FaTruck },
      delivered: {
        label: "Delivered",
        variant: "success" as const,
        icon: FaCheckCircle,
      },
      cancelled: {
        label: "Cancelled",
        variant: "danger" as const,
        icon: FaTimesCircle,
      },
    };
    const config = statusMap[status] || statusMap.pending;
    const Icon = config.icon;
    return (
      <Badge
        variant={config.variant}
        className="flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider"
      >
        <Icon className="h-3 w-3" />
        {config.label}
      </Badge>
    );
  };

  const getPaymentStatusBadge = (status: Order["paymentStatus"]) => {
    const paymentMap = {
      paid: { label: "Paid", variant: "success" as const },
      pending: { label: "Awaiting Payment", variant: "warning" as const },
      failed: { label: "Failed", variant: "danger" as const },
      refunded: { label: "Refunded", variant: "gray" as const },
    };
    const config = paymentMap[status] || paymentMap.pending;
    return (
      <Badge
        variant={config.variant}
        className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5"
      >
        {config.label}
      </Badge>
    );
  };

  return (
    <div className="space-y-6 select-none animate-fade-in pb-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-2xl font-extrabold text-secondary-900 tracking-tight">
            Order Registry
          </h1>
          <p className="text-secondary-500 text-sm mt-1 font-medium">
            Manage and fulfill customer orders.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 space-y-4">
          <Card className="border-secondary-100/60 bg-secondary-50/50">
            <CardContent className="p-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-1 overflow-x-auto scrollbar-none">
                  {[
                    "All",
                    "Pending",
                    "Processing",
                    "Shipped",
                    "Delivered",
                    "Cancelled",
                  ].map((status) => (
                    <button
                      key={status}
                      onClick={() => setSelectedStatus(status)}
                      className={`px-4 py-2 rounded-lg text-[11px] font-extrabold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                        selectedStatus === status
                          ? "bg-white text-primary-600 border border-secondary-200 shadow-sm"
                          : "text-secondary-500 hover:bg-white/60 hover:text-secondary-800 border border-transparent"
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>

                <div className="text-[11px] font-bold text-secondary-400 uppercase tracking-wider">
                  {filteredOrders.length}{" "}
                  {filteredOrders.length === 1 ? "Order" : "Orders"}
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-3">
            {filteredOrders.length === 0 ? (
              <Card className="border border-dashed">
                <CardContent className="py-12 flex flex-col items-center justify-center gap-4 text-center">
                  <div className="h-12 w-12 bg-secondary-50 rounded-2xl flex items-center justify-center border border-secondary-100">
                    <FaBox className="h-6 w-6 text-secondary-300" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-secondary-900">
                      No Orders Found
                    </h3>
                    <p className="text-sm text-secondary-500 font-medium">
                      Try adjusting your search or filter criteria.
                    </p>
                  </div>
                </CardContent>
              </Card>
            ) : (
              filteredOrders.map((order) => {
                const itemCount = order.items.reduce(
                  (sum, item) => sum + (item.qty || item.quantity || 1),
                  0,
                );
                return (
                  <Card
                    key={order.id}
                    hoverable
                    onClick={() => setSelectedOrder(order)}
                    className={`${selectedOrder?.id === order.id ? "ring-2 ring-primary-500/20 border-primary-500/30" : ""}`}
                  >
                    <CardContent className="p-5">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
                        <div className="space-y-2 min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-[11px] font-extrabold font-mono text-secondary-500 bg-secondary-50 border border-secondary-100 px-2 py-1 rounded-lg">
                              {order.orderNumber}
                            </span>
                            <span className="text-[11px] font-medium text-secondary-400">
                              {new Date(
                                order.orderDate || order.createdAt,
                              ).toLocaleDateString([], {
                                month: "short",
                                day: "numeric",
                                year: "numeric",
                              })}
                            </span>
                          </div>

                          <div className="space-y-1">
                            <p className="text-sm font-extrabold text-secondary-900 leading-snug">
                              {order.customerName || "Customer"}
                            </p>
                            <p className="text-[11px] font-medium text-secondary-400 truncate">
                              {order.customerEmail}
                            </p>
                          </div>

                          <p className="text-[11px] font-medium text-secondary-500 truncate">
                            {order.items
                              .map(
                                (item) =>
                                  `${item.qty || item.quantity || 1}x ${item.name}`,
                              )
                              .join(" • ")}
                          </p>
                        </div>

                        <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-3 border-t sm:border-t-0 pt-4 sm:pt-0 border-secondary-100/50">
                          <div className="text-left sm:text-right">
                            <span className="text-[10px] font-extrabold text-secondary-400 uppercase tracking-wider block">
                              Total Amount
                            </span>
                            <span className="text-base font-extrabold text-secondary-900 font-mono block">
                              $
                              {order.totalAmount.toLocaleString(undefined, {
                                minimumFractionDigits: 2,
                              })}
                            </span>
                            <span className="text-[10px] text-secondary-400 block font-medium mt-0.5">
                              {itemCount} {itemCount === 1 ? "Item" : "Items"}
                            </span>
                          </div>

                          <div className="flex items-center gap-3">
                            {getOrderStatusBadge(order.status)}
                            <div className="p-1.5 rounded-lg text-secondary-400 hover:bg-secondary-50 hover:text-secondary-700 transition-colors">
                              <FaEye className="h-3.5 w-3.5" />
                            </div>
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

        <div className="lg:col-span-5">
          {selectedOrder ? (
            <Card className="sticky top-8">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="text-base font-extrabold">
                    Order Details
                  </span>
                  <span className="text-[11px] font-bold font-mono text-secondary-500">
                    {selectedOrder.orderNumber}
                  </span>
                </CardTitle>
                <CardDescription>
                  Manage order #{selectedOrder.orderNumber}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="flex items-center justify-between pb-4 border-b border-secondary-100/60">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-secondary-50 rounded-xl border border-secondary-100">
                      <FaUser className="h-4 w-4 text-secondary-400" />
                    </div>
                    <div className="space-y-0.5">
                      <p className="text-xs font-bold text-secondary-900">
                        {selectedOrder.customerName}
                      </p>
                      <p className="text-[11px] text-secondary-500">
                        {selectedOrder.customerEmail}
                      </p>
                    </div>
                  </div>
                  {getOrderStatusBadge(selectedOrder.status)}
                </div>

                <div className="space-y-3">
                  <p className="text-[10px] font-extrabold text-secondary-400 uppercase tracking-widest">
                    Fulfillment Actions
                  </p>
                  <div className="grid grid-cols-1 gap-2.5">
                    {selectedOrder.status === "pending" && (
                      <Button
                        variant="primary"
                        size="sm"
                        leftIcon={<FaClock className="h-4 w-4" />}
                        onClick={() =>
                          updateOrderStatus(selectedOrder.id, "processing")
                        }
                        className="w-full text-xs font-extrabold uppercase tracking-wider"
                      >
                        Start Processing
                      </Button>
                    )}
                    {selectedOrder.status === "processing" && (
                      <Button
                        variant="primary"
                        size="sm"
                        leftIcon={<FaTruck className="h-4 w-4" />}
                        onClick={() =>
                          updateOrderStatus(selectedOrder.id, "shipped")
                        }
                        className="w-full text-xs font-extrabold uppercase tracking-wider"
                      >
                        Mark as Shipped
                      </Button>
                    )}
                    {selectedOrder.status === "shipped" && (
                      <Button
                        variant="primary"
                        size="sm"
                        leftIcon={<FaCheckCircle className="h-4 w-4" />}
                        onClick={() =>
                          updateOrderStatus(selectedOrder.id, "delivered")
                        }
                        className="w-full text-xs font-extrabold uppercase tracking-wider"
                      >
                        Mark as Delivered
                      </Button>
                    )}
                    {selectedOrder.status !== "cancelled" &&
                      selectedOrder.status !== "delivered" && (
                        <Button
                          variant="outline"
                          size="sm"
                          leftIcon={<FaTimesCircle className="h-4 w-4" />}
                          onClick={() =>
                            updateOrderStatus(selectedOrder.id, "cancelled")
                          }
                          className="w-full text-xs font-extrabold uppercase tracking-wider text-rose-600 border-rose-200 hover:border-rose-100"
                        >
                          Cancel Order
                        </Button>
                      )}
                  </div>
                </div>

                <div className="space-y-3 pt-1 border-t border-secondary-100/40">
                  <p className="text-[10px] font-extrabold text-secondary-400 uppercase tracking-widest pt-4">
                    Order Items
                  </p>
                  <div className="space-y-2.5">
                    {selectedOrder.items.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between gap-3 bg-secondary-50/50 p-3 rounded-xl border border-secondary-100/40"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <img
                            src={item.image}
                            alt={item.name}
                            referrerPolicy="no-referrer"
                            className="h-9 w-9 rounded-xl object-cover bg-secondary-100 border border-secondary-200 flex-shrink-0"
                          />
                          <div className="min-w-0">
                            <span className="text-xs font-bold text-secondary-900 block truncate">
                              {item.name}
                            </span>
                            <span className="text-[10px] text-secondary-500 block font-medium">
                              Qty: {item.qty || item.quantity || 1}
                            </span>
                          </div>
                        </div>
                        <span className="text-xs font-extrabold text-secondary-900 font-mono">
                          $
                          {(
                            item.price * (item.qty || item.quantity || 1)
                          ).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center justify-between bg-secondary-50/50 p-3 rounded-xl border border-secondary-100/40">
                    <span className="text-xs font-extrabold text-secondary-700">
                      Grand Total
                    </span>
                    <span className="text-sm font-extrabold text-primary-600 font-mono">
                      ${selectedOrder.totalAmount.toFixed(2)}
                    </span>
                  </div>
                </div>

                <div className="space-y-3 pt-1 border-t border-secondary-100/40">
                  <p className="text-[10px] font-extrabold text-secondary-400 uppercase tracking-widest pt-4">
                    Payment Status
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-secondary-600">
                      Payment
                    </span>
                    {getPaymentStatusBadge(selectedOrder.paymentStatus)}
                  </div>
                </div>

                <div className="space-y-3 pt-1 border-t border-secondary-100/40">
                  <p className="text-[10px] font-extrabold text-secondary-400 uppercase tracking-widest pt-4">
                    Shipping Address
                  </p>
                  <div className="flex gap-3 text-xs bg-secondary-50/50 p-3.5 rounded-xl border border-secondary-100/40">
                    <FaMapMarkerAlt className="h-5 w-5 text-secondary-400 shrink-0 mt-0.5" />
                    <div className="space-y-0.5 text-secondary-600 font-medium">
                      <p className="font-bold text-secondary-900">
                        {selectedOrder.shippingAddress?.name}
                      </p>
                      <p>
                        {selectedOrder.shippingAddress?.street ||
                          selectedOrder.shippingAddress?.address}
                      </p>
                      <p>
                        {selectedOrder.shippingAddress?.city},{" "}
                        {selectedOrder.shippingAddress?.state}{" "}
                        {selectedOrder.shippingAddress?.zip}
                      </p>
                      <p className="text-secondary-400">
                        {selectedOrder.shippingAddress?.country ||
                          "United States"}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card className="border-dashed border-secondary-200/60 bg-secondary-50/50">
              <CardContent className="py-16 flex flex-col items-center justify-center gap-4 text-center">
                <div className="h-12 w-12 bg-secondary-100/60 rounded-2xl flex items-center justify-center">
                  <FaBox className="h-6 w-6 text-secondary-300" />
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-bold text-secondary-700">
                    Select an Order
                  </p>
                  <p className="text-xs text-secondary-500 font-medium max-w-sm">
                    Select an order from the list to view details, manage
                    fulfillment, and update status.
                  </p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default OrderRegistry;
