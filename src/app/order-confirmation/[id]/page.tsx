'use client';

import React, { use, useEffect, useState } from 'react';
import { useAppState } from '../../../context/AppStateContext';
import { Button } from '../../../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../../components/ui/Card';
import { Badge } from '../../../components/ui/Badge';
import { Order } from '../../../types';
import {
  FaCheckCircle,
  FaMapMarkerAlt,
  FaCreditCard,
  FaCalendar,
  FaShoppingBag,
  FaArrowLeft,
  FaChevronRight,
  FaPrint,
} from 'react-icons/fa';

export default function OrderConfirmationPage({ params }: { params?: Promise<{ id: string }> }) {
  const { selectedOrderId, setActiveTab, setSelectedOrderId } = useAppState();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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
        setError(null);
        const res = await fetch(`/api/orders/${id}`);
        if (res.ok) {
          const data = await res.json();
          setOrder(data);
        } else {
          setError('Could not find order details.');
        }
      } catch (err) {
        console.error('Failed to fetch order:', err);
        setError('Connection error loading order.');
      } finally {
        setLoading(false);
      }
    };

    fetchOrderDetails();
  }, [id]);

  const getOrderStatusBadge = (status: Order['orderStatus'] | Order['status']) => {
    const statusMap: Record<string, { label: string; variant: 'warning' | 'primary' | 'info' | 'success' | 'danger' }> = {
      pending: { label: 'Order Placed', variant: 'warning' },
      processing: { label: 'Processing', variant: 'primary' },
      shipped: { label: 'Shipped', variant: 'info' },
      delivered: { label: 'Delivered', variant: 'success' },
      cancelled: { label: 'Cancelled', variant: 'danger' },
    };
    const config = statusMap[status as string] || statusMap.pending;
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  const getPaymentStatusBadge = (status: Order['paymentStatus']) => {
    const paymentMap: Record<string, { label: string; variant: 'success' | 'warning' | 'danger' | 'gray' }> = {
      paid: { label: 'Paid', variant: 'success' },
      pending: { label: 'Cash on Delivery', variant: 'warning' },
      failed: { label: 'Failed', variant: 'danger' },
      refunded: { label: 'Refunded', variant: 'gray' },
    };
    const config = paymentMap[status] || paymentMap.pending;
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  if (loading) {
    return (
      <div className="w-full max-w-4xl mx-auto px-6 py-20 text-center font-sans animate-fade-in">
        <div className="inline-flex p-5 bg-secondary-100 rounded-3xl mb-6 animate-pulse">
          <div className="h-12 w-12" />
        </div>
        <div className="space-y-3">
          <div className="h-8 w-64 bg-secondary-100 rounded-lg mx-auto" />
          <div className="h-5 w-96 bg-secondary-100 rounded-lg mx-auto" />
        </div>
      </div>
    );
  }

  if (!id || error || !order) {
    return (
      <div className="w-full max-w-xl mx-auto px-6 py-20 text-center font-sans animate-fade-in">
        <div className="inline-flex p-5 bg-danger-50 rounded-3xl border border-danger-100 mb-6">
          <FaCheckCircle className="h-10 w-10 text-danger-500" />
        </div>
        <h2 className="text-2xl font-extrabold tracking-tight text-secondary-900 mb-2">
          Order Not Found
        </h2>
        <p className="text-sm text-secondary-500 max-w-md mx-auto mb-8">
          {error || "We couldn't find an order with that ID."}
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <Button
            variant="outline"
            leftIcon={<FaArrowLeft className="h-4 w-4" />}
            onClick={() => {
              setSelectedOrderId(null);
              setActiveTab('order-history');
            }}
          >
            View Order History
          </Button>
          <Button
            variant="primary"
            onClick={() => {
              setSelectedOrderId(null);
              setActiveTab('shop');
            }}
          >
            Continue Shopping
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto px-6 py-12 font-sans animate-fade-in select-none">
      <div className="text-center mb-12">
        <div className="inline-flex p-5 bg-success-50 rounded-3xl border border-success-100 mb-6">
          <FaCheckCircle className="h-12 w-12 text-success-600" />
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-secondary-900 mb-2">
          Order Confirmed!
        </h1>
        <p className="text-sm text-secondary-500 font-medium max-w-lg mx-auto">
          Thank you for your purchase! Your order{' '}
          <span className="font-extrabold text-secondary-800 font-mono">
            #{order.orderNumber || order.id}
          </span>{' '}
          is being processed.
        </p>
      </div>

      <div className="space-y-5">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              Order Information
              <div className="flex items-center gap-3">
                {getOrderStatusBadge(order.orderStatus || order.status)}
              </div>
            </CardTitle>
            <CardDescription>Order #{order.orderNumber || order.id}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-secondary-50 rounded-xl border border-secondary-100">
                <FaCalendar className="h-5 w-5 text-secondary-500" />
              </div>
              <div className="space-y-0.5">
                <p className="text-xs font-extrabold text-secondary-400 uppercase tracking-wider">
                  Date Placed
                </p>
                <p className="text-sm text-secondary-800 font-medium">
                  {new Date(order.createdAt || order.orderDate || '').toLocaleDateString([], {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: 'numeric',
                    minute: '2-digit',
                  })}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2 bg-secondary-50 rounded-xl border border-secondary-100">
                <FaMapMarkerAlt className="h-5 w-5 text-secondary-500" />
              </div>
              <div className="space-y-0.5">
                <p className="text-xs font-extrabold text-secondary-400 uppercase tracking-wider">
                  Shipping Address
                </p>
                <div className="text-sm text-secondary-700 font-medium space-y-0.5">
                  <p className="font-bold text-secondary-900">{order.shippingAddress.name}</p>
                  <p>{order.shippingAddress.street || order.shippingAddress.address}</p>
                  <p>
                    {order.shippingAddress.city}, {order.shippingAddress.state || 'CA'}{' '}
                    {order.shippingAddress.zip || '00000'}
                  </p>
                  {order.shippingAddress.phone && (
                    <p className="text-xs text-secondary-500 mt-1">
                      Phone: {order.shippingAddress.phone}
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2 bg-secondary-50 rounded-xl border border-secondary-100">
                <FaCreditCard className="h-5 w-5 text-secondary-500" />
              </div>
              <div className="space-y-0.5">
                <p className="text-xs font-extrabold text-secondary-400 uppercase tracking-wider">
                  Payment Method
                </p>
                <div className="text-sm text-secondary-700 font-medium flex items-center gap-2">
                  <span>
                    {order.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Credit Card'}
                  </span>
                  {getPaymentStatusBadge(order.paymentStatus)}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Order Items</CardTitle>
            <CardDescription>What you ordered</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              {order.items.map((item, index) => {
                const itemQty = item.qty || item.quantity || 1;
                const itemTotal = item.price * itemQty;
                return (
                  <div
                    key={index}
                    className="flex items-center justify-between gap-3 py-2"
                  >
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      <img
                        src={item.image || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100'}
                        alt={item.name}
                        referrerPolicy="no-referrer"
                        className="h-12 w-12 rounded-xl object-cover bg-secondary-100 border border-secondary-200 shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-secondary-900 truncate leading-snug">
                          {item.name}
                        </p>
                        <p className="text-xs text-secondary-500 font-medium">
                          Qty: {itemQty}
                        </p>
                      </div>
                    </div>
                    <p className="text-sm font-extrabold text-secondary-900 font-mono shrink-0">
                      ${itemTotal.toFixed(2)}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="border-t border-secondary-100 pt-4 mt-2">
              <div className="flex items-center justify-between bg-secondary-50 p-4 rounded-xl border border-secondary-100">
                <span className="text-sm font-extrabold uppercase tracking-wider text-secondary-900">
                  Total
                </span>
                <span className="text-xl font-extrabold text-primary-600 font-mono">
                  ${order.totalAmount.toFixed(2)}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-4">
          <Button
            variant="outline"
            leftIcon={<FaArrowLeft className="h-4 w-4" />}
            onClick={() => {
              setSelectedOrderId(null);
              setActiveTab('shop');
            }}
            className="text-sm"
          >
            Continue Shopping
          </Button>

          <div className="flex gap-2">
            <Button
              variant="outline"
              rightIcon={<FaChevronRight className="h-4 w-4" />}
              onClick={() => {
                setSelectedOrderId(null);
                setActiveTab('order-history');
              }}
              className="text-sm"
            >
              View All Orders
            </Button>
            <Button
              variant="outline"
              leftIcon={<FaPrint className="h-4 w-4" />}
              onClick={() => window.print()}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
