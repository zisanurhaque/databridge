'use client';

import React, { useState } from 'react';
import { useCart } from '../../context/CartContext';
import { useAppState } from '../../context/AppStateContext';
import { useToast } from '../../components/ui/Toast';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import {
  FaArrowLeft,
  FaCreditCard,
  FaMapMarkerAlt,
  FaPhone,
  FaUser,
  FaShoppingBag,
  FaShieldAlt,
  FaCheck,
  FaLock,
  FaBuilding
} from 'react-icons/fa';

export default function CheckoutPage() {
  const { cartItems, totalPrice, clearCart } = useCart();
  const { setActiveTab, setSelectedOrderId, refreshData } = useAppState();
  const { toast } = useToast();

  const [shippingForm, setShippingForm] = useState({
    name: '',
    phone: '',
    address: '',
    city: ''
  });

  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'gateway'>('cod');
  const [submitting, setSubmitting] = useState(false);

  // Empty state handling
  if (cartItems.length === 0) {
    return (
      <div className="w-full max-w-2xl mx-auto px-6 py-20 text-center font-sans select-none animate-fade-in">
        <div className="inline-flex p-6 bg-secondary-50 rounded-3xl border border-secondary-100 shadow-sm mb-6">
          <FaShoppingBag className="h-11 w-11 text-secondary-400" />
        </div>
        <h2 className="text-2xl font-extrabold tracking-tight text-secondary-900 mb-2">
          Your Cart is Empty
        </h2>
        <p className="text-sm text-secondary-500 font-medium max-w-md mx-auto">
          Add items to your cart before proceeding to checkout.
        </p>
        <div className="mt-8">
          <Button
            variant="primary"
            leftIcon={<FaArrowLeft className="h-4 w-4" />}
            onClick={() => setActiveTab('shop')}
          >
            Browse Products
          </Button>
        </div>
      </div>
    );
  }

  const shippingCost = totalPrice > 100 ? 0 : 9.99;
  const taxCost = totalPrice * 0.0825;
  const grandTotal = totalPrice + shippingCost + taxCost;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    if (!shippingForm.name.trim() || !shippingForm.phone.trim() || !shippingForm.address.trim() || !shippingForm.city.trim()) {
      toast.error('Please fill out all shipping fields', 'Validation Error');
      return;
    }

    setSubmitting(true);
    toast.info('Processing your order...', 'Secure Checkout');

    const orderItems = cartItems.map(item => ({
      productId: item.product.id,
      name: item.product.name,
      price: item.product.price,
      qty: item.quantity,
      image: item.product.imageUrl || item.product.image
    }));

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: orderItems,
          shippingAddress: {
            name: shippingForm.name,
            phone: shippingForm.phone,
            street: shippingForm.address,
            city: shippingForm.city
          },
          paymentMethod: paymentMethod,
          paymentStatus: paymentMethod === 'cod' ? 'pending' : 'paid',
          status: 'pending'
        })
      });

      if (res.ok) {
        const createdOrder = await res.json();
        toast.success('Order placed successfully!', 'Checkout Complete');

        // Clear cart, refresh backend data sync
        clearCart();
        await refreshData();

        // Set dynamic state and redirect to confirmation
        setSelectedOrderId(createdOrder.id);
        setActiveTab('order-confirmation');
      } else {
        const errData = await res.json().catch(() => ({}));
        toast.error(errData.error || 'Failed to place order', 'System Error');
      }
    } catch (err) {
      console.error('Error submitting order checkout:', err);
      toast.error('Network error placing your order. Please try again.', 'Connection Error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-6 py-8 select-none font-sans">
      <button
        onClick={() => setActiveTab('cart')}
        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-secondary-400 hover:text-secondary-800 transition-colors mb-8 cursor-pointer"
      >
        <FaArrowLeft className="h-4 w-4" />
        Back to Cart
      </button>

      <div className="mb-10 space-y-2">
        <h1 className="text-3xl font-extrabold tracking-tight text-secondary-900">Checkout</h1>
        <p className="text-sm text-secondary-500 font-medium">
          Complete your purchase by providing shipping details.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className="p-2 bg-secondary-50 rounded-xl border border-secondary-100">
                  <FaMapMarkerAlt className="h-4.5 w-4.5 text-secondary-500" />
                </div>
                Shipping Address
              </CardTitle>
              <CardDescription>Enter your shipping information</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Full Name"
                  placeholder="John Doe"
                  required
                  value={shippingForm.name}
                  onChange={(e) => setShippingForm({ ...shippingForm, name: e.target.value })}
                  leftIcon={<FaUser className="h-4 w-4 text-secondary-400" />}
                />
                <Input
                  label="Phone Number"
                  placeholder="+1 (555) 000-0000"
                  type="tel"
                  required
                  value={shippingForm.phone}
                  onChange={(e) => setShippingForm({ ...shippingForm, phone: e.target.value })}
                  leftIcon={<FaPhone className="h-4 w-4 text-secondary-400" />}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                <div className="md:col-span-2">
                  <Input
                    label="Street Address"
                    placeholder="123 Main St, Apt 4B"
                    required
                    value={shippingForm.address}
                    onChange={(e) => setShippingForm({ ...shippingForm, address: e.target.value })}
                    leftIcon={<FaBuilding className="h-4 w-4 text-secondary-400" />}
                  />
                </div>
                <div>
                  <Input
                    label="City"
                    placeholder="New York"
                    required
                    value={shippingForm.city}
                    onChange={(e) => setShippingForm({ ...shippingForm, city: e.target.value })}
                    leftIcon={<FaMapMarkerAlt className="h-4 w-4 text-secondary-400" />}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className="p-2 bg-secondary-50 rounded-xl border border-secondary-100">
                  <FaCreditCard className="h-4.5 w-4.5 text-secondary-500" />
                </div>
                Payment Method
              </CardTitle>
              <CardDescription>Choose your preferred payment method</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 gap-3">
                <label
                  className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                    paymentMethod === 'cod'
                      ? 'border-primary-500/30 bg-primary-50/30'
                      : 'border-secondary-100 hover:border-secondary-200 bg-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="payment-method"
                      value="cod"
                      checked={paymentMethod === 'cod'}
                      onChange={() => setPaymentMethod('cod')}
                      className="h-4 w-4 text-primary-600 focus:ring-primary-500"
                    />
                    <div>
                      <p className="text-sm font-bold text-secondary-900">Cash on Delivery</p>
                      <p className="text-xs text-secondary-500 font-medium">Pay when your order arrives.</p>
                    </div>
                  </div>
                  <Badge variant="success" className="text-[10px] font-extrabold uppercase tracking-wider">
                    Recommended
                  </Badge>
                </label>

                <label className="flex items-center justify-between p-4 rounded-xl border-2 border-secondary-100 bg-secondary-50 cursor-not-allowed opacity-60">
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="payment-method"
                      value="gateway"
                      disabled
                      checked={paymentMethod === 'gateway'}
                      onChange={() => setPaymentMethod('gateway')}
                      className="h-4 w-4 text-secondary-300 focus:ring-secondary-200 cursor-not-allowed"
                    />
                    <div>
                      <p className="text-sm font-bold text-secondary-400">Online Payment</p>
                      <p className="text-xs text-secondary-400 font-medium">Credit/debit cards and digital wallets.</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 bg-secondary-100 px-2.5 py-1 rounded-lg border border-secondary-200">
                    <FaLock className="h-2.5 w-2.5 text-secondary-400" />
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-secondary-500">
                      Coming Soon
                    </span>
                  </div>
                </label>
              </div>
            </CardContent>
          </Card>

          <Card className="border-secondary-200/50 bg-secondary-50/30">
            <CardContent className="flex items-start gap-3 py-4">
              <FaShieldAlt className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                <p className="text-sm font-bold text-secondary-800">Secure Checkout</p>
                <p className="text-xs text-secondary-600 font-medium">
                  All data is securely transmitted. We never store your payment information.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-4">
          <Card className="sticky top-8">
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
              <CardDescription>
                {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="max-h-64 overflow-y-auto pr-1 space-y-3">
                {cartItems.map((item) => {
                  const itemTotal = item.product.price * item.quantity;
                  return (
                    <div key={item.product.id} className="flex items-center gap-3">
                      <img
                        src={item.product.imageUrl || item.product.image || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100'}
                        alt={item.product.name}
                        referrerPolicy="no-referrer"
                        className="h-11 w-11 rounded-xl object-cover bg-secondary-100 border border-secondary-200 shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-bold text-secondary-900 truncate leading-snug">
                          {item.product.name}
                        </p>
                        <p className="text-[11px] text-secondary-500 font-medium">
                          Qty: {item.quantity}
                        </p>
                      </div>
                      <p className="text-sm font-extrabold text-secondary-900 font-mono shrink-0">
                        ${itemTotal.toFixed(2)}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="space-y-2 border-t border-secondary-100 pt-4">
                <div className="flex items-center justify-between text-sm text-secondary-600">
                  <span className="font-medium">Subtotal</span>
                  <span className="font-extrabold font-mono text-secondary-900">
                    ${totalPrice.toFixed(2)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm text-secondary-600">
                  <span className="font-medium">Shipping</span>
                  <span className="font-extrabold font-mono text-secondary-900">
                    {shippingCost === 0 ? (
                      <span className="text-emerald-600">Free</span>
                    ) : (
                      `$${shippingCost.toFixed(2)}`
                    )}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm text-secondary-600">
                  <span className="font-medium">Tax (8.25%)</span>
                  <span className="font-extrabold font-mono text-secondary-900">
                    ${taxCost.toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between bg-secondary-50 p-4 rounded-xl border border-secondary-100">
                <span className="text-sm font-extrabold uppercase tracking-wider text-secondary-900">Total</span>
                <span className="text-xl font-extrabold text-primary-600 font-mono">
                  ${grandTotal.toFixed(2)}
                </span>
              </div>

              <Button
                variant="primary"
                size="lg"
                fullWidth
                leftIcon={submitting ? undefined : <FaCheck className="h-4 w-4" />}
                onClick={handleSubmit}
                disabled={submitting}
                className="text-sm font-extrabold uppercase tracking-wider"
              >
                {submitting ? (
                  <span className="flex items-center gap-2">
                    <span className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Processing...
                  </span>
                ) : (
                  `Place Order (${grandTotal.toFixed(2)})`
                )}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
