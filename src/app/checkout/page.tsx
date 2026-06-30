'use client';

import React, { useState } from 'react';
import { useCart } from '../../context/CartContext';
import { useAppState } from '../../context/AppStateContext';
import { useToast } from '../../components/ui/Toast';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Card, CardContent } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { 
  FaArrowLeft, 
  FaCreditCard, 
  FaMapMarkerAlt, 
  FaPhone, 
  FaUser, 
  FaShoppingBag, 
  FaTruck, 
  FaShieldAlt, 
  FaCheck, 
  FaDollarSign, 
  FaExclamationCircle,
  FaBuilding,
  FaLock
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
      <div className="w-full max-w-xl mx-auto px-4 py-20 text-center font-sans select-none animate-fade-in">
        <div className="inline-flex p-5 bg-neutral-50 rounded-3xl text-neutral-400 mb-6 border border-neutral-200/80 shadow-xs">
          <FaShoppingBag className="h-10 w-10 text-neutral-500" />
        </div>
        <h2 className="text-2xl font-black text-neutral-900 tracking-tight">Your checkout cart is empty</h2>
        <p className="mt-2.5 text-xs text-neutral-500 max-w-sm mx-auto leading-relaxed font-semibold">
          You must configure acquisitions and add items to your shopping cart before starting the secure checkout transfer.
        </p>
        <div className="mt-8">
          <Button 
            variant="primary" 
            className="uppercase font-mono tracking-wider text-[11px] py-3.5 px-6 rounded-xl shadow-lg shadow-primary-500/10 animate-pulse" 
            onClick={() => setActiveTab('shop')}
          >
            Browse Marketplace
          </Button>
        </div>
      </div>
    );
  }

  const shippingCost = totalPrice > 100 ? 0 : 9.99;
  const taxCost = totalPrice * 0.0825; // 8.25% sales tax
  const grandTotal = totalPrice + shippingCost + taxCost;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    if (!shippingForm.name.trim() || !shippingForm.phone.trim() || !shippingForm.address.trim() || !shippingForm.city.trim()) {
      toast.error('Please fill out all shipping fields', 'Validation Error');
      return;
    }

    setSubmitting(true);
    toast.info('Processing secure checkout transfer...', 'Fulfilling Transaction');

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
            address: shippingForm.address,
            city: shippingForm.city
          },
          paymentMethod: paymentMethod,
          paymentStatus: paymentMethod === 'cod' ? 'pending' : 'paid',
          orderStatus: 'pending'
        })
      });

      if (res.ok) {
        const createdOrder = await res.json();
        toast.success(`Order placed successfully! Order ID: ${createdOrder.orderNumber || createdOrder.id}`, 'Checkout Success');
        
        // Clear cart, refresh backend data sync
        clearCart();
        await refreshData();
        
        // Set dynamic state and redirect to confirmation
        setSelectedOrderId(createdOrder.id);
        setActiveTab('order-confirmation');
      } else {
        const errData = await res.json().catch(() => ({}));
        toast.error(errData.error || 'Failed to place order', 'System Failure');
      }
    } catch (err) {
      console.error('Error submitting order checkout:', err);
      toast.error('Network error placing your order. Please try again.', 'Connection Error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 select-none font-sans text-neutral-800 bg-white">
      
      {/* Navigation Breadcrumbs */}
      <button
        onClick={() => setActiveTab('cart')}
        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-400 hover:text-primary-600 transition-colors mb-8 group cursor-pointer"
      >
        <FaArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform text-primary-500" />
        <span>Return to Cart</span>
      </button>

      {/* Page Header */}
      <div className="mb-10 space-y-2">
        <h1 className="text-3xl font-black text-neutral-900 tracking-tight">
          Secure Session Checkout
        </h1>
        <p className="text-xs text-neutral-500 leading-relaxed font-semibold">
          Finalize your physical shipping destination details and assign sandbox payment methods to sync live records.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left Shipping and Method Form */}
        <form onSubmit={handleSubmit} className="lg:col-span-8 space-y-6">
          
          {/* Section 1: Shipping details */}
          <div className="bg-white rounded-3xl border border-neutral-200 overflow-hidden shadow-sm p-6 space-y-6">
            <div className="flex items-center gap-2.5 border-b border-neutral-100 pb-4">
              <div className="p-2 bg-neutral-50 rounded-xl text-neutral-800 border border-neutral-200">
                <FaMapMarkerAlt className="h-4.5 w-4.5" />
              </div>
              <div>
                <h2 className="text-sm font-black text-neutral-900 uppercase tracking-wider font-mono">Fulfillment Address</h2>
                <p className="text-[10px] text-neutral-400 font-semibold mt-0.5">Where your synchronized inventory parcel will be routed.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <Input
                label="Receiver Full Name"
                placeholder="Sarah Connor"
                required
                value={shippingForm.name}
                onChange={(e) => setShippingForm({ ...shippingForm, name: e.target.value})}
                leftIcon={<FaUser className="h-4.5 w-4.5 text-neutral-400" />}
                className="rounded-xl border-neutral-200 focus:border-primary-500 transition-all font-semibold"
              />
              
              <Input
                label="Fulfillment Contact Phone"
                placeholder="+1 (555) 4321"
                type="tel"
                required
                value={shippingForm.phone}
                onChange={(e) => setShippingForm({ ...shippingForm, phone: e.target.value})}
                leftIcon={<FaPhone className="h-4.5 w-4.5 text-neutral-400" />}
                className="rounded-xl border-neutral-200 focus:border-primary-500 transition-all font-semibold"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="md:col-span-2">
                <Input
                  label="Delivery Address"
                  placeholder="456 Cyberdyne Blvd"
                  required
                  value={shippingForm.address}
                  onChange={(e) => setShippingForm({ ...shippingForm, address: e.target.value})}
                  leftIcon={<FaBuilding className="h-4.5 w-4.5 text-neutral-400" />}
                  className="rounded-xl border-neutral-200 focus:border-primary-500 transition-all font-semibold"
                />
              </div>
              <div>
                <Input
                  label="Target City"
                  placeholder="Los Angeles"
                  required
                  value={shippingForm.city}
                  onChange={(e) => setShippingForm({ ...shippingForm, city: e.target.value})}
                  leftIcon={<FaMapMarkerAlt className="h-4.5 w-4.5 text-neutral-400" />}
                  className="rounded-xl border-neutral-200 focus:border-primary-500 transition-all font-semibold"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Payment options */}
          <div className="bg-white rounded-3xl border border-neutral-200 overflow-hidden shadow-sm p-6 space-y-6">
            <div className="flex items-center gap-2.5 border-b border-neutral-100 pb-4">
              <div className="p-2 bg-neutral-50 rounded-xl text-neutral-800 border border-neutral-200">
                <FaCreditCard className="h-4.5 w-4.5" />
              </div>
              <div>
                <h2 className="text-sm font-black text-neutral-900 uppercase tracking-wider font-mono">Payment Protocol</h2>
                <p className="text-[10px] text-neutral-400 font-semibold mt-0.5">Select a supported virtual transaction configuration.</p>
              </div>
            </div>

            <div className="space-y-3.5">
              
              {/* Cash on Delivery option (Standard COD) */}
              <label className="flex items-center justify-between p-4 border border-emerald-200 bg-emerald-50/15 rounded-2xl cursor-pointer hover:bg-emerald-50/30 transition-colors duration-200 shadow-xs group">
                <div className="flex items-center gap-3.5">
                  <div className="relative flex items-center justify-center">
                    <input 
                      type="radio" 
                      name="payment-method" 
                      value="cod" 
                      checked={paymentMethod === 'cod'}
                      onChange={() => setPaymentMethod('cod')}
                      className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-neutral-300"
                    />
                  </div>
                  <div>
                    <span className="text-xs font-black text-neutral-900 block leading-none">Cash on Delivery (COD)</span>
                    <span className="text-[10px] text-neutral-500 block font-semibold mt-1.5 leading-normal">Pay safely with virtual cash upon synchronized physical dropoff.</span>
                  </div>
                </div>
                
                <span className="bg-emerald-50 text-emerald-700 text-[8px] font-extrabold px-2 py-1 rounded border border-emerald-200/80 uppercase tracking-wider font-mono shrink-0">
                  Recommended
                </span>
              </label>

              {/* Disabled Gateway Option */}
              <label className="flex items-center justify-between p-4 border border-neutral-200 bg-neutral-50/50 rounded-2xl cursor-not-allowed opacity-65 group">
                <div className="flex items-center gap-3.5">
                  <div className="relative flex items-center justify-center">
                    <input 
                      type="radio" 
                      name="payment-method" 
                      value="gateway" 
                      disabled
                      checked={paymentMethod === 'gateway'}
                      className="h-4 w-4 text-neutral-300 focus:ring-neutral-300 border-neutral-200 cursor-not-allowed"
                    />
                  </div>
                  <div>
                    <span className="text-xs font-black text-neutral-400 block leading-none">Stripe / Online Banking Gateway</span>
                    <span className="text-[10px] text-neutral-400 block font-semibold mt-1.5 leading-normal">Corporate accounts, major card systems, and automatic invoice rolling.</span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 bg-neutral-100 text-neutral-400 border border-neutral-200 text-[8px] font-extrabold px-2 py-1 rounded uppercase tracking-wider font-mono shrink-0">
                  <FaLock className="h-2.5 w-2.5" />
                  <span>Locked</span>
                </div>
              </label>

            </div>
          </div>

          {/* Sandbox Integrity Notice */}
          <div className="p-4 bg-neutral-50 border border-neutral-200 rounded-2xl flex items-start gap-3.5 text-xs text-neutral-600 leading-relaxed">
            <FaShieldAlt className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <span className="font-extrabold text-neutral-800 block">Sandbox Environmental Protocol</span>
              <p className="text-[11px] text-neutral-500 font-medium">
                No actual credit cards are processed. All data syncs live with our custom database rules to simulate seamless back-end catalog updates and invoice records.
              </p>
            </div>
          </div>

        </form>

        {/* Right Order Cart Summary Area */}
        <div className="lg:col-span-4">
          <div className="bg-white border border-neutral-200 rounded-3xl overflow-hidden shadow-sm sticky top-8 p-6 space-y-6">
            
            <h2 className="text-xs font-extrabold text-neutral-400 uppercase tracking-wider font-mono border-b border-neutral-100 pb-3">
              Order Specification
            </h2>

            {/* Configured Item Scroll area */}
            <div className="divide-y divide-neutral-100 max-h-56 overflow-y-auto pr-1">
              {cartItems.map((item) => (
                <div key={item.product.id} className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0">
                  <div className="flex items-center gap-3 min-w-0">
                    <img 
                      src={item.product.imageUrl || item.product.image || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100'} 
                      alt={item.product.name} 
                      referrerPolicy="no-referrer"
                      className="h-10 w-10 rounded-xl object-cover bg-neutral-50 border border-neutral-200 shrink-0"
                    />
                    <div className="min-w-0">
                      <span className="text-xs font-black text-neutral-900 block truncate leading-tight">
                        {item.product.name}
                      </span>
                      <span className="text-[9px] text-neutral-400 block font-bold uppercase tracking-wider font-mono mt-0.5">
                        Qty: {item.quantity}
                      </span>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-neutral-900 font-mono shrink-0">
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            {/* Financial Totals */}
            <div className="space-y-3 border-t border-neutral-100 pt-4">
              <div className="flex justify-between items-center text-xs text-neutral-500 font-semibold">
                <span>Configure Subtotal:</span>
                <span className="font-mono text-neutral-900 font-bold">${totalPrice.toFixed(2)}</span>
              </div>
              
              <div className="flex justify-between items-center text-xs text-neutral-500 font-semibold">
                <span>Logistics Route:</span>
                <span className="font-mono text-neutral-900 font-bold">
                  {shippingCost === 0 ? (
                    <span className="text-emerald-600 font-extrabold uppercase">FREE</span>
                  ) : (
                    `$${shippingCost.toFixed(2)}`
                  )}
                </span>
              </div>
              
              <div className="flex justify-between items-center text-xs text-neutral-500 font-semibold">
                <span>Estimated Tax (8.25%):</span>
                <span className="font-mono text-neutral-900 font-bold">${taxCost.toFixed(2)}</span>
              </div>

              <div className="border-t border-neutral-100 pt-4 mt-2 flex justify-between items-center">
                <span className="text-xs font-bold text-neutral-900 uppercase font-mono">Total Estimate</span>
                <span className="font-black text-primary-600 font-mono text-lg">${grandTotal.toFixed(2)}</span>
              </div>
            </div>

            {/* Action dispatch button */}
            <button
              onClick={handleSubmit}
              type="button"
              disabled={submitting}
              className="w-full bg-primary-600 hover:bg-primary-700 text-white font-mono text-xs font-bold tracking-wider uppercase py-3.5 px-6 rounded-xl shadow-lg shadow-primary-500/10 flex items-center justify-center gap-2 hover:scale-[1.01] transition-all cursor-pointer outline-hidden disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitting ? (
                <span className="animate-pulse">Verifying Sync...</span>
              ) : (
                <>
                  <FaCheck className="h-4 w-4" />
                  <span>Authorize Order (${grandTotal.toFixed(2)})</span>
                </>
              )}
            </button>

          </div>
        </div>

      </div>

    </div>
  );
}
