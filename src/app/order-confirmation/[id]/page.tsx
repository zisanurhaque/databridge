'use client';

import React, { use, useEffect, useState } from 'react';
import { useAppState } from '../../../context/AppStateContext';
import { Button } from '../../../components/ui/Button';
import { Card, CardContent } from '../../../components/ui/Card';
import { Badge } from '../../../components/ui/Badge';
import { Order } from '../../../types';
import { 
  FaCheckCircle, 
  FaMapMarkerAlt, 
  FaCreditCard, 
  FaCalendar, 
  FaShoppingBag, 
  FaArrowLeft, 
  FaExternalLinkAlt,
  FaChevronRight,
  FaPrint
} from 'react-icons/fa';

export default function OrderConfirmationPage({ params }: { params?: Promise<{ id: string }> }) {
  const { selectedOrderId, setActiveTab, setSelectedOrderId } = useAppState();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Use params.id if available (when navigated via URL), otherwise use selectedOrderId from context
  const resolvedParams = params ? use(params) : null;
  const id = resolvedParams?.id || selectedOrderId;


  useEffect(() => {
    if (!id) {
      setLoading(false);
      return;
    }

    const fetchOrderDetails = async () => {
      try {
        setLoading(true);
        const res = await fetch(`/api/orders/${id}`);
        if (res.ok) {
          const data = await res.json();
          setOrder(data);
        } else {
          setError(`Could not find order with ID ${id}`);
        }
      } catch (err) {
        console.error('Failed to fetch order details:', err);
        setError('Connection error fetching order details.');
      } finally {
        setLoading(false);
      }
    };

    fetchOrderDetails();
  }, [id]);

  // Handle case where no order was passed or found
  if (!id || error) {
    return (
      <div className="w-full max-w-xl mx-auto px-4 py-16 text-center font-sans">
        <div className="inline-flex p-4 bg-danger-50 rounded-full text-danger-600 mb-6 border border-danger-100">
          <FaCheckCircle className="h-10 w-10 text-danger-500" />
        </div>
        <h2 className="text-2xl font-extrabold text-neutral-900 tracking-tight">Order Confirmation Missing</h2>
        <p className="mt-2 text-sm text-neutral-500 max-w-md mx-auto leading-relaxed">
          {error || 'No active order transaction was found to verify. Please browse the shop catalogue.'}
        </p>
        <div className="mt-8 flex gap-3 justify-center">
          <Button variant="outline" size="sm" onClick={() => setActiveTab('order-history')}>
            View Order History
          </Button>
          <Button variant="primary" size="sm" onClick={() => setActiveTab('shop')}>
            Go to Shopfront
          </Button>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="w-full max-w-3xl mx-auto px-4 py-16 text-center font-sans animate-pulse">
        <div className="h-12 w-12 bg-neutral-200 rounded-full mx-auto mb-4" />
        <div className="h-6 w-48 bg-neutral-200 mx-auto rounded mb-3" />
        <div className="h-4 w-64 bg-neutral-200 mx-auto rounded" />
      </div>
    );
  }

  if (!order) {
    return null;
  }

  const getOrderStatusBadge = (status: Order['orderStatus']) => {
    switch (status) {
      case 'pending': return <Badge variant="warning">Order Placed</Badge>;
      case 'processing': return <Badge variant="primary">Processing</Badge>;
      case 'shipped': return <Badge variant="info">Shipped</Badge>;
      case 'delivered': return <Badge variant="success">Delivered</Badge>;
      default: return <Badge variant="danger">Cancelled</Badge>;
    }
  };

  const getPaymentStatusBadge = (status: Order['paymentStatus']) => {
    switch (status) {
      case 'paid': return <Badge variant="success">Paid</Badge>;
      case 'pending': return <Badge variant="warning">Cash Awaiting</Badge>;
      case 'failed': return <Badge variant="danger">Failed</Badge>;
      default: return <Badge variant="gray">Refunded</Badge>;
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto px-4 sm:px-6 py-10 font-sans animate-fade-in select-none">
      
      {/* Success Visual Banner */}
      <div className="text-center mb-8">
        <div className="inline-flex p-4 bg-success-50 rounded-full text-success-600 mb-4 border border-success-100 animate-bounce">
          <FaCheckCircle className="h-12 w-12" />
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-neutral-900">
          Order Confirmed!
        </h1>
        <p className="text-sm text-neutral-500 mt-2 max-w-md mx-auto leading-relaxed">
          Thank you for your purchase. Your order <span className="font-bold text-neutral-800 font-mono">#{order.orderNumber || order.id}</span> is successfully registered and awaiting full-stack dispatch.
        </p>
      </div>

      <div className="space-y-6">
        {/* Invoice details */}
        <Card className="bg-white border border-neutral-200 rounded-2xl overflow-hidden shadow-sm">
          <CardContent className="p-6 divide-y divide-neutral-100">
            {/* Metadata Header */}
            <div className="pb-4 flex flex-wrap gap-4 items-center justify-between">
              <div className="space-y-1">
                <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider block">Order Receipt Number</span>
                <span className="text-sm font-extrabold text-neutral-900 font-mono">{order.orderNumber || order.id}</span>
              </div>
              <div className="flex gap-2">
                <div className="text-right">
                  <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider block">Fulfillment Status</span>
                  <div className="mt-0.5">{getOrderStatusBadge(order.orderStatus || order.status)}</div>
                </div>
                <div className="text-right ml-3">
                  <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider block">Payment Status</span>
                  <div className="mt-0.5">{getPaymentStatusBadge(order.paymentStatus)}</div>
                </div>
              </div>
            </div>

            {/* Time / Date log */}
            <div className="py-4 flex gap-4 items-center">
              <FaCalendar className="h-5 w-5 text-neutral-400 shrink-0" />
              <div>
                <span className="text-xs font-bold text-neutral-700 block">Transaction Registered</span>
                <span className="text-xs text-neutral-500 font-medium">
                  {new Date(order.createdAt || order.orderDate || '').toLocaleString([], {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: 'numeric',
                    minute: '2-digit'
                  })}
                </span>
              </div>
            </div>

            {/* Destination details */}
            <div className="py-4 flex gap-4 items-start">
              <FaMapMarkerAlt className="h-5 w-5 text-neutral-400 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <span className="text-xs font-bold text-neutral-700 block">Shipping & Dropoff Destination</span>
                <div className="text-xs text-neutral-500 font-semibold space-y-0.5">
                  <p className="text-neutral-800 font-bold">{order.shippingAddress.name}</p>
                  <p>{order.shippingAddress.address || order.shippingAddress.street}</p>
                  <p>{order.shippingAddress.city}, {order.shippingAddress.state || 'Sandbox State'} {order.shippingAddress.zip || '00000'}</p>
                  <p className="text-neutral-400">Phone Contact: {order.shippingAddress.phone}</p>
                </div>
              </div>
            </div>

            {/* Payment channel */}
            <div className="py-4 flex gap-4 items-center">
              <FaCreditCard className="h-5 w-5 text-neutral-400 shrink-0" />
              <div>
                <span className="text-xs font-bold text-neutral-700 block">Payment Instrument Chosen</span>
                <span className="text-xs text-neutral-500 font-medium uppercase">
                  {order.paymentMethod === 'cod' ? 'Cash on Delivery (COD)' : 'Secure Online Gateway'}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Purchase breakdown */}
        <Card className="bg-white border border-neutral-200 rounded-2xl overflow-hidden shadow-sm">
          <CardContent className="p-6 space-y-4">
            <h3 className="text-sm font-extrabold text-neutral-900 border-b border-neutral-100 pb-3">
              Purchase Items Breakdown
            </h3>

            {/* List of items */}
            <div className="divide-y divide-neutral-100">
              {order.items.map((item, index) => (
                <div key={index} className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <img 
                      src={item.image || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100'} 
                      alt={item.name} 
                      referrerPolicy="no-referrer"
                      className="h-8 w-8 rounded-md object-cover bg-neutral-50 border border-neutral-100 flex-shrink-0"
                    />
                    <div className="min-w-0">
                      <span className="text-xs font-bold text-neutral-800 block truncate leading-tight">{item.name}</span>
                      <span className="text-[10px] text-neutral-400 block font-medium">Qty: {item.qty || item.quantity}</span>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-neutral-900 font-mono whitespace-nowrap">
                    ${((item.price) * (item.qty || item.quantity || 1)).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            {/* Total balance */}
            <div className="border-t border-neutral-100 pt-4 flex justify-between items-center bg-neutral-50 p-4 rounded-xl">
              <span className="text-xs font-bold text-neutral-700">Total Amount Invoiced:</span>
              <span className="text-base font-extrabold text-primary-600 font-mono">${order.totalAmount.toFixed(2)}</span>
            </div>
          </CardContent>
        </Card>

        {/* Control actions */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setSelectedOrderId(null);
              setActiveTab('shop');
            }}
            className="text-xs"
          >
            <FaArrowLeft className="h-4 w-4 mr-1.5" />
            <span>Return to Shopfront</span>
          </Button>

          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setSelectedOrderId(null);
                setActiveTab('order-history');
              }}
              className="text-xs"
            >
              <span>View Order History</span>
              <FaChevronRight className="h-4 w-4 ml-1" />
            </Button>
            
            <Button
              variant="outline"
              size="sm"
              onClick={() => window.print()}
              className="text-xs text-neutral-600 hover:text-neutral-800"
            >
              <FaPrint className="h-4 w-4" />
            </Button>
          </div>
        </div>

      </div>
    </div>
  );
}
