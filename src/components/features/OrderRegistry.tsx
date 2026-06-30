import React, { useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { Order } from '../../types';
import {
  FaSearch,
  FaMapMarkerAlt,
  FaEnvelope,
  FaUser,
  FaCalendar,
  FaCreditCard,
  FaClock,
  FaTruck,
  FaCheckCircle,
  FaTimesCircle,
  FaEye,
  FaArrowRight
} from 'react-icons/fa';
import { Badge } from '../ui/Badge';
import { Modal } from '../ui/Modal';

export const OrderRegistry: React.FC = () => {
  const { orders, updateOrderStatus, searchQuery } = useAppState();
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const [selectedStatus, setSelectedStatus] = useState<string>('All');

  const filteredOrders = orders.filter(ord => {
    const matchesSearch = searchQuery === '' ||
      ord.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ord.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ord.customerEmail.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = selectedStatus === 'All' || ord.status === selectedStatus.toLowerCase();

    return matchesSearch && matchesStatus;
  });

  const getOrderStatusBadge = (status: Order['status']) => {
    const colors: Record<string, string> = {
      pending: "bg-neutral-100 text-neutral-600 border-neutral-200",
      processing: "bg-blue-50 text-blue-700 border-blue-200",
      shipped: "bg-indigo-50 text-indigo-700 border-indigo-200",
      delivered: "bg-emerald-50 text-emerald-700 border-emerald-200",
      cancelled: "bg-red-50 text-red-700 border-red-200",
    };
    const style = colors[status] || colors.cancelled;
    return (
      <span className={`px-2 py-0.5 rounded-md border text-[11px] font-medium capitalize ${style}`}>
        {status}
      </span>
    );
  };

  const getPaymentStatusBadge = (status: Order['paymentStatus']) => {
    const colors: Record<string, string> = {
      paid: "bg-emerald-50 text-emerald-700 border-emerald-200",
      pending: "bg-amber-50 text-amber-700 border-amber-200",
      failed: "bg-red-50 text-red-700 border-red-200",
      refunded: "bg-neutral-100 text-neutral-600 border-neutral-200",
    };
    const style = colors[status] || colors.refunded;
    return (
      <span className={`px-2 py-0.5 rounded-md border text-[11px] font-medium capitalize ${style}`}>
        {status === 'pending' ? 'Awaiting Pay' : status}
      </span>
    );
  };

  const handleOpenDetails = (order: Order) => {
    setSelectedOrder(order);
    setIsDetailOpen(true);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 select-none animate-fade-in font-sans">
      <div className="lg:col-span-2 space-y-4">
        <div className="bg-white p-3 rounded-xl border border-neutral-200 shadow-sm flex items-center justify-between">
          <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none">
            {['All', 'Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'].map(status => (
              <button
                key={status}
                onClick={() => setSelectedStatus(status)}
                className={`px-3 py-1.5 rounded-md text-[13px] font-medium transition-all duration-150 cursor-pointer ${selectedStatus === status ? 'bg-neutral-900 text-white shadow-sm' : 'bg-transparent text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900 border border-transparent'}`}
              >
                {status}
              </button>
            ))}
          </div>
          <span className="text-[12px] font-medium text-neutral-400 hidden sm:inline pr-2">
            {filteredOrders.length} matches
          </span>
        </div>

        <div className="space-y-3">
          {filteredOrders.length === 0 ? (
            <div className="bg-white p-10 text-center text-[13px] text-neutral-500 font-medium rounded-xl border border-neutral-200 shadow-sm">
              No orders found matching criteria.
            </div>
          ) : (
            filteredOrders.map((order) => (
              <div
                key={order.id}
                onClick={() => handleOpenDetails(order)}
                className={`bg-white p-5 rounded-xl border transition-all duration-200 cursor-pointer hover:border-neutral-300 hover:shadow-md flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 ${selectedOrder?.id === order.id ? 'border-neutral-900 ring-1 ring-neutral-900 shadow-sm' : 'border-neutral-200 shadow-sm'}`}
              >
                <div className="space-y-1.5 flex-1 min-w-0">
                  <div className="flex items-center gap-2.5">
                    <span className="text-[12px] font-medium font-mono text-neutral-500">
                      {order.orderNumber}
                    </span>
                    <span className="text-[12px] font-medium text-neutral-400">
                      {new Date(order.orderDate).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <h4 className="text-[15px] font-semibold text-neutral-900 truncate tracking-tight">
                      {order.customerName}
                    </h4>
                    <span className="text-[13px] font-medium text-neutral-400 truncate">
                      ({order.customerEmail})
                    </span>
                  </div>

                  <p className="text-[12px] font-medium text-neutral-500 leading-tight line-clamp-1">
                    {order.items.map(item => `${item.qty || item.quantity || 1}x ${item.name}`).join(', ')}
                  </p>
                </div>

                <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-3 shrink-0 border-t sm:border-t-0 pt-4 sm:pt-0 border-neutral-100">
                  <div className="text-left sm:text-right">
                    <span className="text-[11px] font-medium text-neutral-400 block tracking-wide">TOTAL</span>
                    <span className="text-[15px] font-semibold text-neutral-900 font-mono block">
                      ${order.totalAmount.toFixed(2)}
                    </span>
                    <span className="text-[11px] text-neutral-400 block font-medium mt-0.5">
                      {order.items.reduce((sum, item) => sum + (item.qty || item.quantity || 1), 0)} items
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    {getOrderStatusBadge(order.status)}
                    <div className="p-1 rounded-md text-neutral-400 group-hover:text-neutral-900 transition-colors">
                      <FaArrowRight className="h-3 w-3" />
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="lg:col-span-1">
        {selectedOrder ? (
          <div className="bg-white p-6 rounded-xl border border-neutral-200 shadow-sm space-y-6 sticky top-20 animate-fade-in">
            <div className="border-b border-neutral-100 pb-5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[15px] font-semibold text-neutral-900 font-mono tracking-tight">
                  {selectedOrder.orderNumber}
                </span>
                {getOrderStatusBadge(selectedOrder.status)}
              </div>
              <p className="text-[12px] font-medium text-neutral-500">
                Ordered: {new Date(selectedOrder.orderDate).toLocaleString()}
              </p>
            </div>

            <div className="space-y-3">
              <span className="text-[12px] font-semibold text-neutral-900 tracking-tight block">
                Fulfillment Controls
              </span>
              <div className="grid grid-cols-2 gap-3">
                {selectedOrder.status === 'pending' && (
                  <button
                    onClick={() => updateOrderStatus(selectedOrder.id, 'processing')}
                    className="col-span-2 bg-neutral-900 hover:bg-neutral-800 text-white text-[13px] font-medium py-2 rounded-md flex items-center justify-center gap-2 shadow-sm cursor-pointer transition-colors"
                  >
                    <FaClock className="h-3.5 w-3.5" /> Start Processing
                  </button>
                )}
                {selectedOrder.status === 'processing' && (
                  <button
                    onClick={() => updateOrderStatus(selectedOrder.id, 'shipped')}
                    className="col-span-2 bg-neutral-900 hover:bg-neutral-800 text-white text-[13px] font-medium py-2 rounded-md flex items-center justify-center gap-2 shadow-sm cursor-pointer transition-colors"
                  >
                    <FaTruck className="h-3.5 w-3.5" /> Ship Order
                  </button>
                )}
                {selectedOrder.status === 'shipped' && (
                  <button
                    onClick={() => updateOrderStatus(selectedOrder.id, 'delivered')}
                    className="col-span-2 bg-emerald-600 hover:bg-emerald-700 text-white text-[13px] font-medium py-2 rounded-md flex items-center justify-center gap-2 shadow-sm cursor-pointer transition-colors"
                  >
                    <FaCheckCircle className="h-3.5 w-3.5" /> Mark Delivered
                  </button>
                )}

                {selectedOrder.status !== 'cancelled' && selectedOrder.status !== 'delivered' && (
                  <button
                    onClick={() => updateOrderStatus(selectedOrder.id, 'cancelled')}
                    className="col-span-2 border border-neutral-200 text-red-600 hover:bg-red-50 hover:border-red-200 text-[13px] font-medium py-2 rounded-md flex items-center justify-center gap-2 cursor-pointer transition-all"
                  >
                    <FaTimesCircle className="h-3.5 w-3.5" /> Cancel Order
                  </button>
                )}
              </div>
            </div>

            <div className="space-y-3">
              <span className="text-[10px] font-bold text-secondary-400 uppercase tracking-wider block">
                Storefront invoice
              </span>
              <div className="space-y-2.5">
                {selectedOrder.items.map((item, index) => (
                  <div key={index} className="flex items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-2 min-w-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        referrerPolicy="no-referrer"
                        className="h-8 w-8 rounded-md object-cover bg-secondary-50 border border-secondary-100 flex-shrink-0"
                      />
                      <span className="font-bold text-secondary-800 truncate">
                        {item.name}
                      </span>
                    </div>
                    <span className="font-semibold text-secondary-400 whitespace-nowrap">
                      {item.qty || item.quantity || 1}x @ ${item.price.toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t border-secondary-100 pt-3 space-y-1.5">
                <div className="flex justify-between text-xs font-medium text-secondary-500">
                  <span>Payment status:</span>
                  {getPaymentStatusBadge(selectedOrder.paymentStatus)}
                </div>
                <div className="flex justify-between text-xs font-bold text-secondary-900 pt-1">
                  <span>Grand Total:</span>
                  <span>${selectedOrder.totalAmount.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <span className="text-[10px] font-bold text-secondary-400 uppercase tracking-wider block">
                Destination Log
              </span>
              <div className="flex gap-3 text-xs bg-secondary-50 p-3.5 rounded-xl border border-secondary-100">
                <FaMapMarkerAlt className="h-5 w-5 text-secondary-400 shrink-0 mt-0.5" />
                <div className="space-y-0.5 text-secondary-600 font-medium">
                  <p className="font-bold text-secondary-800">{selectedOrder.shippingAddress.name}</p>
                  <p>{selectedOrder.shippingAddress.street}</p>
                  <p>{selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.state} {selectedOrder.shippingAddress.zip}</p>
                  <p>{selectedOrder.shippingAddress.country}</p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-secondary-50 text-center py-24 px-5 rounded-2xl border border-dashed border-secondary-200 text-secondary-400 text-xs font-medium h-full flex flex-col justify-center items-center gap-3">
            <FaTruck className="h-8 w-8 text-secondary-300" />
            Select an order record to inspect shipment logistics, generate invoice summaries, and progress fulfillment stages.
          </div>
        )}
      </div>

      <Modal isOpen={isDetailOpen} onClose={() => setIsDetailOpen(false)} title="Order Details">
        {selectedOrder && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-secondary-500 uppercase tracking-wider">Order Number</p>
                <p className="text-sm font-extrabold text-secondary-900 font-mono">{selectedOrder.orderNumber}</p>
              </div>
              <div>{getOrderStatusBadge(selectedOrder.status)}</div>
            </div>

            <div className="border-t border-secondary-100 pt-4">
              <p className="text-xs font-bold text-secondary-500 uppercase tracking-wider mb-2">Customer</p>
              <div className="flex items-center gap-2 text-xs">
                <FaUser className="h-4 w-4 text-secondary-400" />
                <span className="font-semibold text-secondary-900">{selectedOrder.customerName}</span>
              </div>
              <div className="flex items-center gap-2 text-xs mt-1">
                <FaEnvelope className="h-4 w-4 text-secondary-400" />
                <span className="font-medium text-secondary-600">{selectedOrder.customerEmail}</span>
              </div>
            </div>

            <div className="border-t border-secondary-100 pt-4">
              <p className="text-xs font-bold text-secondary-500 uppercase tracking-wider mb-2">Shipping Address</p>
              <div className="text-xs space-y-1">
                <p className="font-semibold text-secondary-900">{selectedOrder.shippingAddress.name}</p>
                <p className="text-secondary-600">{selectedOrder.shippingAddress.street}</p>
                <p className="text-secondary-600">{selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.state} {selectedOrder.shippingAddress.zip}</p>
                <p className="text-secondary-600">{selectedOrder.shippingAddress.country}</p>
              </div>
            </div>

            <div className="border-t border-secondary-100 pt-4">
              <p className="text-xs font-bold text-secondary-500 uppercase tracking-wider mb-3">Items</p>
              <div className="space-y-2">
                {selectedOrder.items.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between text-xs bg-secondary-50 p-2 rounded-lg border border-secondary-100">
                    <div className="flex items-center gap-2">
                      <img src={item.image} alt={item.name} className="h-8 w-8 rounded-md object-cover" />
                      <div>
                        <p className="font-semibold text-secondary-900">{item.name}</p>
                        <p className="text-secondary-500">Qty: {item.qty || item.quantity || 1}</p>
                      </div>
                    </div>
                    <p className="font-bold text-secondary-900 font-mono">${(item.price * (item.qty || item.quantity || 1)).toFixed(2)}</p>
                  </div>
                ))}
              </div>
              <div className="flex justify-between items-center mt-4 pt-3 border-t border-secondary-100 text-sm">
                <span className="font-bold text-secondary-900">Total</span>
                <span className="font-extrabold text-primary-600 font-mono">${selectedOrder.totalAmount.toFixed(2)}</span>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default OrderRegistry;
