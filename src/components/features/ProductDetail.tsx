import React, { useEffect, useState } from "react";
import {
  FaArrowLeft,
  FaAward,
  FaInfoCircle,
  FaMinus,
  FaPlus,
  FaShieldAlt,
  FaShoppingCart,
  FaHandSparkles,
  FaStar,
  FaChartLine,
  FaTruck,
} from "react-icons/fa";
import { useAppState } from "../../context/AppStateContext";
import { useCart } from "../../context/CartContext";
import { Product } from "../../types";
import { Button } from "../ui/Button";
import { useToast } from "../ui/Toast";

interface ProductDetailProps {
  productId: string | null;
}

export const ProductDetail: React.FC<ProductDetailProps> = ({ productId }) => {
  const { setActiveTab, products } = useAppState();
  const { addToCart } = useCart();
  const { toast } = useToast();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [qtyToAdd, setQtyToAdd] = useState(1);
  const [activeTabName, setActiveTabName] = useState<
    "desc" | "sync" | "shipping"
  >("desc");
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  useEffect(() => {
    if (!productId) {
      setLoading(false);
      return;
    }

    const fetchProduct = async () => {
      try {
        setLoading(true);
        const res = await fetch(`/api/products/${productId}`);
        if (res.ok) {
          const data = await res.json();
          setProduct(data);
        } else {
          const localProd = products.find((p) => p.id === productId);
          if (localProd) setProduct(localProd);
        }
      } catch (err) {
        console.error("Error fetching product detail:", err);
        const localProd = products.find((p) => p.id === productId);
        if (localProd) setProduct(localProd);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [productId, products]);

  if (loading) {
    return (
      <div className="w-full max-w-7xl mx-auto px-4 py-12 animate-pulse space-y-8 select-none">
        <div className="h-6 bg-neutral-100 rounded w-24" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="aspect-square bg-neutral-100 rounded-3xl" />
          <div className="space-y-6">
            <div className="h-4 bg-neutral-100 rounded w-1/4" />
            <div className="h-10 bg-neutral-100 rounded w-3/4" />
            <div className="h-6 bg-neutral-100 rounded w-1/3" />
            <div className="h-24 bg-neutral-100 rounded w-full" />
            <div className="h-12 bg-neutral-100 rounded-xl w-1/2" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="w-full max-w-7xl mx-auto px-4 py-16 text-center select-none">
        <div className="inline-flex p-4 bg-neutral-50 rounded-full text-neutral-400 mb-4 border border-neutral-200/80">
          <FaInfoCircle className="h-6 w-6" />
        </div>
        <h2 className="text-xl font-bold text-neutral-900">
          Product not found
        </h2>
        <p className="text-xs text-neutral-500 mt-2">
          The product you are trying to view does not exist or has been removed.
        </p>
        <Button
          variant="primary"
          className="mt-6 uppercase font-mono tracking-wider text-[11px] py-3.5"
          onClick={() => setActiveTab("shop")}
        >
          Back to Shop
        </Button>
      </div>
    );
  }

  const isOutOfStock = product.stock <= 0;
  const isLowStock = product.stock > 0 && product.stock <= 10;

  const handleAddToCartWithQty = () => {
    if (isOutOfStock) return;
    addToCart(product, qtyToAdd);
    toast.success(
      `Added ${qtyToAdd} x ${product.name} to cart!`,
      "Cart updated",
    );
  };

  const productIndex = products.findIndex((p) => p.id === product.id);
  const targetExcelCell = `Sheet1!C${productIndex !== -1 ? productIndex + 5 : 5}`;

  const chars = product.name.length;
  const simulatedRating = (4.3 + (chars % 8) / 10).toFixed(1);
  const simulatedReviewsCount = 8 + ((chars * 2) % 36);

  const galleryImages = [
    product.imageUrl ||
      product.image ||
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800",
    "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800",
    "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800",
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 select-none font-sans text-neutral-800 bg-white">
      <button
        onClick={() => setActiveTab("shop")}
        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-400 hover:text-primary-600 transition-colors mb-8 group cursor-pointer"
      >
        <FaArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform text-primary-500" />
        <span>Back to Marketplace</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        <div className="lg:col-span-6 space-y-4 lg:sticky lg:top-8">
          <div className="bg-white rounded-3xl border border-neutral-200 overflow-hidden shadow-sm relative group">
            <div className="absolute top-4 left-4 z-10 flex flex-col gap-1.5">
              <span className="bg-white/95 text-neutral-800 text-[9px] font-extrabold px-2.5 py-1 rounded-md border border-neutral-200/80 shadow-xs uppercase tracking-wider">
                {product.category}
              </span>
              {isOutOfStock ? (
                <span className="bg-red-50 text-red-700 text-[9px] font-bold px-2.5 py-1 rounded-md border border-red-200/60 shadow-xs uppercase tracking-wider">
                  Sold Out
                </span>
              ) : isLowStock ? (
                <span className="bg-amber-50 text-amber-700 text-[9px] font-extrabold px-2.5 py-1 rounded-md border border-amber-200/60 shadow-xs uppercase tracking-wider animate-pulse">
                  Only {product.stock} units left
                </span>
              ) : (
                <span className="bg-emerald-50 text-emerald-700 text-[9px] font-bold px-2.5 py-1 rounded-md border border-emerald-200/60 shadow-xs uppercase tracking-wider">
                  Active Sync ({product.stock} Units)
                </span>
              )}
            </div>

            <div className="aspect-square bg-neutral-50 flex items-center justify-center overflow-hidden">
              <img
                src={
                  selectedImageIndex === 0
                    ? galleryImages[0]
                    : galleryImages[selectedImageIndex]
                }
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {galleryImages.map((img, idx) => {
              const isSelected = selectedImageIndex === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`aspect-video rounded-xl overflow-hidden border bg-neutral-50 hover:bg-neutral-100 transition-all cursor-pointer relative ${isSelected ? "border-primary-500 ring-1 ring-primary-500 shadow-md" : "border-neutral-200 hover:border-neutral-300"}`}
                >
                  <img
                    src={img}
                    alt={`${product.name} angle ${idx}`}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute bottom-1 right-1 text-[8px] font-mono font-bold bg-black/60 text-white px-1.5 py-0.5 rounded uppercase">
                    {idx === 0 ? "Angle A" : idx === 1 ? "Angle B" : "Angle C"}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-2 gap-3.5 pt-2">
            <div className="bg-neutral-50 border border-neutral-200 rounded-2xl p-4">
              <span className="text-[9px] text-neutral-400 font-mono uppercase tracking-wider block">
                Sales velocity
              </span>
              <div className="flex items-center gap-2 mt-1">
                <FaChartLine className="h-4.5 w-4.5 text-emerald-600" />
                <span className="text-sm font-extrabold text-neutral-900">
                  {product.sales30Days || simulatedReviewsCount * 2} Units
                </span>
                <span className="text-[9px] text-neutral-400 font-mono">
                  / 30d
                </span>
              </div>
            </div>

            <div className="bg-neutral-50 border border-neutral-200 rounded-2xl p-4">
              <span className="text-[9px] text-neutral-400 font-mono uppercase tracking-wider block">
                Revenue pipeline
              </span>
              <div className="flex items-center gap-1.5 mt-1">
                <span className="text-sm font-extrabold text-neutral-900">
                  $
                  {(
                    product.revenue30Days ||
                    (product.sales30Days || simulatedReviewsCount * 2) *
                      product.price
                  ).toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </span>
                <FaHandSparkles className="h-3 w-3 text-amber-500" />
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-neutral-400">
              <span className="text-xs font-bold uppercase tracking-widest text-primary-600">
                {product.brand || "Enterprise Core"}
              </span>
              {product.sku && (
                <>
                  <span className="text-neutral-300">•</span>
                  <span className="text-xs font-mono font-bold">
                    SKU: {product.sku}
                  </span>
                </>
              )}
            </div>

            <h1 className="text-2xl font-black text-neutral-900 sm:text-3xl leading-tight tracking-tight">
              {product.name}
            </h1>

            <div className="flex items-center gap-2 pt-1">
              <div className="flex items-center text-amber-400">
                <FaStar className="h-4.5 w-4.5 fill-current" />
                <FaStar className="h-4.5 w-4.5 fill-current" />
                <FaStar className="h-4.5 w-4.5 fill-current" />
                <FaStar className="h-4.5 w-4.5 fill-current" />
                <FaStar className="h-4.5 w-4.5 fill-current opacity-70" />
              </div>
              <span className="text-xs font-extrabold text-neutral-900 font-mono">
                {simulatedRating}
              </span>
              <span className="text-xs text-neutral-500 font-medium">
                ({simulatedReviewsCount} reviews)
              </span>
            </div>
          </div>

          <div className="bg-neutral-50/50 border border-neutral-200 rounded-2xl p-5 flex items-center justify-between">
            <div>
              <p className="text-[10px] text-neutral-400 font-mono uppercase tracking-wider">
                Checkout price
              </p>
              <h2 className="text-3xl font-black text-neutral-900 tracking-tight mt-0.5">
                ${product.price.toFixed(2)}
              </h2>
            </div>

            {product.stock > 0 ? (
              <span className="text-xs text-emerald-700 font-bold bg-emerald-50 border border-emerald-200/60 px-3 py-2 rounded-xl flex items-center gap-2 shadow-xs">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
                </span>
                <span>Active Connection Ready</span>
              </span>
            ) : (
              <span className="text-xs text-red-700 font-bold bg-red-50 border border-red-200/50 px-3 py-2 rounded-xl flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
                <span>Replenishment in Progress</span>
              </span>
            )}
          </div>

          {!isOutOfStock ? (
            <div className="border border-neutral-200 rounded-2xl p-5 space-y-4 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase text-neutral-500 font-mono tracking-wider">
                  Configure Quantity
                </span>
                <span className="text-[10px] text-neutral-400 font-mono">
                  Max limit: {product.stock} units
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
                <div className="flex items-center border border-neutral-200 rounded-xl bg-white overflow-hidden justify-between sm:justify-start">
                  <button
                    type="button"
                    className="p-3 text-neutral-500 hover:bg-neutral-50 hover:text-neutral-900 transition-colors cursor-pointer"
                    disabled={qtyToAdd <= 1}
                    onClick={() => setQtyToAdd((prev) => prev - 1)}
                  >
                    <FaMinus className="h-4.5 w-4.5" />
                  </button>

                  <span className="px-6 text-sm font-extrabold text-neutral-900 w-12 text-center select-none font-mono">
                    {qtyToAdd}
                  </span>

                  <button
                    type="button"
                    className="p-3 text-neutral-500 hover:bg-neutral-50 hover:text-neutral-900 transition-colors cursor-pointer"
                    disabled={qtyToAdd >= product.stock}
                    onClick={() => setQtyToAdd((prev) => prev + 1)}
                  >
                    <FaPlus className="h-4.5 w-4.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAddToCartWithQty}
                  className="flex-1 bg-primary-600 hover:bg-primary-700 text-white font-mono text-xs font-bold tracking-wider uppercase py-3.5 px-6 rounded-xl shadow-lg shadow-primary-500/10 flex items-center justify-center gap-2 hover:scale-[1.02] transition-all cursor-pointer outline-hidden"
                >
                  <FaShoppingCart className="h-4 w-4" />
                  <span>
                    {qtyToAdd > 1 ? `${qtyToAdd} Items` : "Add to Cart"}
                  </span>
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-red-50 border border-red-200 rounded-2xl p-5 text-center">
              <p className="text-xs text-red-700 font-bold">
                This item is currently sold out in the synchronized Excel
                workbook.
              </p>
              <p className="text-[10px] text-red-500 mt-1 leading-relaxed">
                The safety stock cron has triggered an outbound replenishment
                request WR-401 to raw supply depot.
              </p>
            </div>
          )}

          <div className="border border-neutral-200 rounded-3xl overflow-hidden bg-white shadow-xs">
            <div className="flex border-b border-neutral-100 bg-neutral-50/50">
              <button
                type="button"
                onClick={() => setActiveTabName("desc")}
                className={`flex-1 py-3 px-4 text-xs font-bold font-mono tracking-wider uppercase text-center border-b-2 transition-all cursor-pointer ${activeTabName === "desc" ? "border-primary-600 text-primary-600 bg-white" : "border-transparent text-neutral-400 hover:text-neutral-700"}`}
              >
                Summary
              </button>
              <button
                type="button"
                onClick={() => setActiveTabName("sync")}
                className={`flex-1 py-3 px-4 text-xs font-bold font-mono tracking-wider uppercase text-center border-b-2 transition-all cursor-pointer ${activeTabName === "sync" ? "border-primary-600 text-primary-600 bg-white" : "border-transparent text-neutral-400 hover:text-neutral-700"}`}
              >
                Sync Specs
              </button>
              <button
                type="button"
                onClick={() => setActiveTabName("shipping")}
                className={`flex-1 py-3 px-4 text-xs font-bold font-mono tracking-wider uppercase text-center border-b-2 transition-all cursor-pointer ${activeTabName === "shipping" ? "border-primary-600 text-primary-600 bg-white" : "border-transparent text-neutral-400 hover:text-neutral-700"}`}
              >
                Coverage
              </button>
            </div>

            <div className="p-6">
              {activeTabName === "desc" && (
                <div className="space-y-4">
                  <h4 className="text-xs font-extrabold uppercase text-neutral-400 font-mono tracking-wider">
                    Product Description
                  </h4>
                  <p className="text-xs text-neutral-600 leading-relaxed font-semibold whitespace-pre-line">
                    {product.description ||
                      "No additional specifications listed."}
                  </p>
                </div>
              )}

              {activeTabName === "sync" && (
                <div className="space-y-4 font-mono text-[11px]">
                  <h4 className="text-[10px] font-extrabold uppercase text-neutral-400 tracking-wider">
                    Dynamic Workbook Coordinates
                  </h4>

                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between p-2.5 bg-neutral-50 rounded-lg border border-neutral-200">
                      <span className="text-neutral-500 font-bold">
                        Target Excel Cell:
                      </span>
                      <span className="bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded border border-emerald-200 font-bold">
                        {targetExcelCell}
                      </span>
                    </div>

                    <div className="flex items-center justify-between p-2.5 bg-neutral-50 rounded-lg border border-neutral-200">
                      <span className="text-neutral-500 font-bold">
                        Safety Stock Trigger:
                      </span>
                      <span className="text-neutral-700 font-bold">
                        {product.safetyStock || 10} Units Limit
                      </span>
                    </div>

                    <div className="flex items-center justify-between p-2.5 bg-neutral-50 rounded-lg border border-neutral-200">
                      <span className="text-neutral-500 font-bold">
                        Sync Verification Code:
                      </span>
                      <span className="text-primary-600 font-bold">
                        SHA256_E109
                      </span>
                    </div>

                    <div className="flex items-center justify-between p-2.5 bg-neutral-50 rounded-lg border border-neutral-200">
                      <span className="text-neutral-500 font-bold">
                        Bidirectional Bridge Channel:
                      </span>
                      <span className="text-emerald-600 font-bold flex items-center gap-1.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        Live
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {activeTabName === "shipping" && (
                <div className="space-y-4">
                  <h4 className="text-xs font-extrabold uppercase text-neutral-400 font-mono tracking-wider">
                    Fulfillment & Commitments
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="p-3 bg-neutral-50 border border-neutral-100 rounded-xl space-y-1">
                      <p className="text-[10px] font-bold text-neutral-800 font-mono uppercase">
                        Delivery Status
                      </p>
                      <p className="text-[11px] text-neutral-500 font-semibold leading-relaxed">
                        Dispatched within 24 hours via secure courier nodes.
                      </p>
                    </div>
                    <div className="p-3 bg-neutral-50 border border-neutral-100 rounded-xl space-y-1">
                      <p className="text-[10px] font-bold text-neutral-800 font-mono uppercase">
                        Return Coverage
                      </p>
                      <p className="text-[11px] text-neutral-500 font-semibold leading-relaxed">
                        30-day hassle-free sandbox transaction rollback.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="flex items-center gap-3 p-3 bg-white border border-neutral-200 rounded-2xl shadow-xs">
              <FaTruck className="h-5 w-5 text-primary-600 shrink-0" />
              <div>
                <h4 className="text-[10px] font-bold text-neutral-800 uppercase tracking-tight font-mono">
                  Free Shipping
                </h4>
                <p className="text-[9px] text-neutral-400 font-semibold">
                  Standard transit covered
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-white border border-neutral-200 rounded-2xl shadow-xs">
              <FaShieldAlt className="h-5 w-5 text-emerald-600 shrink-0" />
              <div>
                <h4 className="text-[10px] font-bold text-neutral-800 uppercase tracking-tight font-mono">
                  100% Secure
                </h4>
                <p className="text-[9px] text-neutral-400 font-semibold">
                  SSL transaction keys
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-white border border-neutral-200 rounded-2xl shadow-xs">
              <FaAward className="h-5 w-5 text-amber-600 shrink-0" />
              <div>
                <h4 className="text-[10px] font-bold text-neutral-800 uppercase tracking-tight font-mono">
                  2 Year Warranty
                </h4>
                <p className="text-[9px] text-neutral-400 font-semibold">
                  Certified support coverage
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
