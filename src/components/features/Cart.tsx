import React from 'react';
import { useCart } from '../../context/CartContext';
import { useAppState } from '../../context/AppStateContext';
import { Button } from '../ui/Button';
import { Card, CardContent } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { useToast } from '../ui/Toast';
import {
  FaShoppingBag,
  FaTrashAlt,
  FaMinus,
  FaPlus,
  FaArrowLeft,
  FaCreditCard,
  FaTruck,
  FaShieldAlt,
  FaChevronRight,
  FaInfoCircle
} from 'react-icons/fa';

export const Cart: React.FC = () => {
  const { cartItems, updateQty, removeFromCart, clearCart, totalPrice, totalItems } = useCart();
  const { setActiveTab } = useAppState();
  const { toast } = useToast();

  const handleQtyChange = (productId: string, currentQty: number, change: number, maxStock: number) => {
    const newQty = currentQty + change;
    if (newQty <= 0) {
      removeFromCart(productId);
      toast.info('Item removed from cart', 'Cart updated');
    } else if (newQty > maxStock) {
      toast.warning(`Cannot exceed available stock (${maxStock})`, 'Stock Limit');
    } else {
      updateQty(productId, newQty);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="w-full max-w-xl mx-auto px-4 py-20 text-center font-sans select-none">
        <div className="inline-flex p-5 bg-neutral-50 rounded-3xl text-neutral-400 mb-6 border border-neutral-200/80 shadow-xs">
          <FaShoppingBag className="h-10 w-10 text-neutral-500" />
        </div>
        <h2 className="text-2xl font-black text-neutral-900 tracking-tight">Your shopping cart is empty</h2>
        <p className="mt-2.5 text-xs text-neutral-500 max-w-sm mx-auto leading-relaxed font-semibold">
          Explore our synchronized catalogs, check active inventory nodes, and add high-quality mock resources to get started.
        </p>
        <div className="mt-8">
          <Button
            variant="primary"
            className="uppercase font-mono tracking-wider text-[11px] py-3.5 px-6 rounded-xl shadow-lg shadow-primary-500/10"
            onClick={() => setActiveTab('shop')}
          >
            Browse Marketplace
          </Button>
        </div>
      </div>
    );
  }

  const shippingCost = totalPrice > 100 ? 0 : 9.99;
  const taxCost = totalPrice * 0.0825;
  const grandTotal = totalPrice + shippingCost + taxCost;

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 select-none font-sans text-neutral-800 bg-white">
      <button
        onClick={() => setActiveTab('shop')}
        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-400 hover:text-primary-600 transition-colors mb-8 group cursor-pointer"
      >
        <FaArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform text-primary-500" />
        <span>Back to Marketplace</span>
      </button>

      <div className="mb-10 space-y-2">
        <h1 className="text-3xl font-black text-neutral-900 tracking-tight">
          Your Shopping Cart
        </h1>
        <p className="text-xs text-neutral-500 leading-relaxed font-semibold">
          Review your configured acquisitions and prepare secure session transfers to our delivery nodes.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white rounded-3xl border border-neutral-200 shadow-sm divide-y divide-neutral-100 overflow-hidden">
            {cartItems.map((item) => {
              const subtotal = item.product.price * item.quantity;
              const isLowStock = item.product.stock > 0 && item.product.stock <= 10;

              return (
                <div
                  key={item.product.id}
                  className="p-6 flex flex-col sm:flex-row items-start sm:items-center gap-6 hover:bg-neutral-50/20 transition-colors duration-150"
                >
                  <div className="h-24 w-24 rounded-2xl bg-neutral-50 overflow-hidden border border-neutral-200 shrink-0 flex items-center justify-center relative">
                    <img
                      src={item.product.imageUrl || item.product.image || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200'}
                      alt={item.product.name}
                      className="h-full w-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex flex-wrap gap-2 items-center">
                      <span className="bg-neutral-100 text-neutral-800 text-[9px] font-extrabold px-2 py-0.5 rounded uppercase tracking-wider border border-neutral-200">
                        {item.product.category}
                      </span>
                      {isLowStock && (
                        <span className="bg-amber-50 text-amber-700 text-[9px] font-extrabold px-2 py-0.5 rounded uppercase tracking-wider border border-amber-200/50 animate-pulse">
                          Only {item.product.stock} units left
                        </span>
                      )}
                    </div>

                    <h3 className="text-sm font-black text-neutral-900 truncate">
                      {item.product.name}
                    </h3>

                    <p className="text-[10px] text-neutral-400 font-bold uppercase font-mono tracking-wider">
                      Brand: {item.product.brand || 'Enterprise Core'}
                    </p>

                    <p className="text-xs text-neutral-900 font-extrabold font-mono pt-1">
                      ${item.product.price.toFixed(2)} <span className="text-neutral-400 font-medium font-sans">/ unit</span>
                    </p>
                  </div>

                  <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-4 w-full sm:w-auto shrink-0 pt-4 sm:pt-0 border-t sm:border-t-0 border-neutral-100">
                    <div className="flex items-center border border-neutral-200 rounded-xl bg-white overflow-hidden p-0.5 shadow-xs">
                      <button
                        type="button"
                        onClick={() => handleQtyChange(item.product.id, item.quantity, -1, item.product.stock)}
                        className="p-2 text-neutral-500 hover:bg-neutral-50 hover:text-neutral-900 transition-colors cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        <FaMinus className="h-3.5 w-3.5" />
                      </button>

                      <span className="px-3 text-xs font-black text-neutral-900 min-w-8 text-center font-mono">
                        {item.quantity}
                      </span>

                      <button
                        type="button"
                        onClick={() => handleQtyChange(item.product.id, item.quantity, 1, item.product.stock)}
                        className="p-2 text-neutral-500 hover:bg-neutral-50 hover:text-neutral-900 transition-colors cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        <FaPlus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="text-right">
                      <p className="text-sm font-black text-neutral-900 font-mono">
                        ${subtotal.toFixed(2)}
                      </p>

                      <button
                        type="button"
                        onClick={() => {
                          removeFromCart(item.product.id);
                          toast.info('Item removed', 'Cart updated');
                        }}
                        className="text-[10px] text-red-500 hover:text-red-700 font-mono font-bold inline-flex items-center gap-1 mt-1 uppercase tracking-wider cursor-pointer"
                      >
                        <FaTrashAlt className="h-3.5 w-3.5" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-center gap-3.5 p-4 bg-white border border-neutral-200 rounded-2xl shadow-xs">
              <FaTruck className="h-5 w-5 text-primary-600 shrink-0" />
              <div>
                <h4 className="text-[10px] font-bold text-neutral-800 uppercase tracking-tight font-mono">Shipping Logistics</h4>
                <p className="text-[10px] text-neutral-400 font-semibold leading-relaxed">Free transit dispatch applied dynamically for bills above $100.00.</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 p-4 bg-white border border-neutral-200 rounded-2xl shadow-xs">
              <FaShieldAlt className="h-5 w-5 text-emerald-600 shrink-0" />
              <div>
                <h4 className="text-[10px] font-bold text-neutral-800 uppercase tracking-tight font-mono">Sandbox Encrypted</h4>
                <p className="text-[10px] text-neutral-400 font-semibold leading-relaxed">Receipt nodes and state records are fully contained locally.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4">
          <div className="bg-white border border-neutral-200 rounded-3xl overflow-hidden shadow-sm sticky top-8">
            <div className="p-6 space-y-6">
              <h2 className="text-xs font-extrabold text-neutral-400 uppercase tracking-wider font-mono border-b border-neutral-100 pb-3">
                Acquisition Summary
              </h2>

              <div className="space-y-3.5">
                <div className="flex justify-between items-center text-xs text-neutral-500 font-semibold">
                  <span>Authorized Items:</span>
                  <span className="font-mono text-neutral-900 font-bold">{totalItems}</span>
                </div>

                <div className="flex justify-between items-center text-xs text-neutral-500 font-semibold">
                  <span>Resource Subtotal:</span>
                  <span className="font-mono text-neutral-900 font-bold">${totalPrice.toFixed(2)}</span>
                </div>

                <div className="flex justify-between items-center text-xs text-neutral-500 font-semibold">
                  <span>Transit Surcharge:</span>
                  <span className="font-mono text-neutral-900 font-bold">
                    {shippingCost === 0 ? (
                      <span className="text-emerald-600 font-extrabold uppercase">FREE</span>
                    ) : (
                      "$" + shippingCost.toFixed(2)
                    )}
                  </span>
                </div>

                <div className="flex justify-between items-center text-xs text-neutral-500 font-semibold">
                  <span>Estimated Duty (8.25%):</span>
                  <span className="font-mono text-neutral-900 font-bold">${taxCost.toFixed(2)}</span>
                </div>

                <div className="border-t border-neutral-100 pt-4 mt-2 flex justify-between items-center">
                  <span className="text-xs font-bold text-neutral-900 uppercase font-mono">Grand Estimate</span>
                  <span className="font-black text-primary-600 font-mono text-xl">${grandTotal.toFixed(2)}</span>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('checkout')}
                  className="w-full bg-primary-600 hover:bg-primary-700 text-white font-mono text-xs font-bold tracking-wider uppercase py-3.5 px-6 rounded-xl shadow-lg shadow-primary-500/10 flex items-center justify-center gap-2 hover:scale-[1.02] transition-all cursor-pointer outline-hidden"
                >
                  <FaCreditCard className="h-4 w-4" />
                  <span>Proceed to Checkout</span>
                  <FaChevronRight className="h-3.5 w-3.5" />
                </button>

                <button
                  type="button"
                  onClick={clearCart}
                  className="w-full border border-neutral-200 hover:border-neutral-300 text-neutral-500 hover:text-neutral-800 font-mono text-[10px] font-bold tracking-wider uppercase py-2.5 rounded-lg transition-colors cursor-pointer outline-hidden"
                >
                  Clear Configured Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
