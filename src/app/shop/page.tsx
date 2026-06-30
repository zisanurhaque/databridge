'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../components/ui/Toast';
import { Card, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { Pagination } from '../../components/ui/Pagination';
import { 
  FaSearch, 
  FaFilter, 
  FaShoppingBag, 
  FaEye, 
  FaSlidersH, 
  FaArrowUp,
  FaArrowDown,
  FaDollarSign, 
  FaCheckCircle, 
  FaRedo, 
  FaExclamationTriangle, 
  FaStar, 
  FaTimes, 
  FaChevronRight, 
  FaBox, 
  FaLayerGroup
} from 'react-icons/fa';
import { Product } from '../../types';

export default function ShopPage() {
  const { setActiveTab, setSelectedProductId } = useAppState();
  const { addToCart } = useCart();
  const { toast } = useToast();
  
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Advanced Filtering and Sorting State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('default');
  const [minPrice, setMinPrice] = useState<string>('');
  const [maxPrice, setMaxPrice] = useState<string>('');
  const [stockStatus, setStockStatus] = useState<'all' | 'in-stock' | 'low-stock'>('all');
  const [showFiltersMobile, setShowFiltersMobile] = useState(false);

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Reset page when search filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedCategory, minPrice, maxPrice, stockStatus, sortBy]);

  // Fetch products from GET /api/products
  useEffect(() => {
    let active = true;
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const res = await fetch('/api/products');
        if (!res.ok) {
          throw new Error(`Failed to fetch products: ${res.statusText}`);
        }
        const data = await res.json();
        if (active) {
          setProducts(data);
          setError(null);
        }
      } catch (err: any) {
        if (active) {
          setError(err.message || 'Something went wrong fetching products.');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchProducts();
    return () => {
      active = false;
    };
  }, []);

  // Compute stats and category options
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: products.length };
    products.forEach((p) => {
      if (p.category) {
        counts[p.category] = (counts[p.category] || 0) + 1;
      }
    });
    return counts;
  }, [products]);

  const categories = useMemo(() => {
    return Object.keys(categoryCounts).sort((a, b) => {
      if (a === 'all') return -1;
      if (b === 'all') return 1;
      return a.localeCompare(b);
    });
  }, [categoryCounts]);

  // Compute maximum price for quick filters or validation
  const maxProductPrice = useMemo(() => {
    if (products.length === 0) return 1000;
    return Math.max(...products.map(p => p.price));
  }, [products]);

  // Handle Quick Price Ranges
  const handlePricePreset = (min: number | null, max: number | null) => {
    setMinPrice(min !== null ? min.toString() : '');
    setMaxPrice(max !== null ? max.toString() : '');
  };

  // Reset all filters
  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSortBy('default');
    setMinPrice('');
    setMaxPrice('');
    setStockStatus('all');
  };

  // Filter and Sort implementation
  const filteredAndSortedProducts = useMemo(() => {
    // 1. Filtering
    let result = products.filter((p) => {
      const matchesSearch = 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (p.brand && p.brand.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (p.sku && p.sku.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;

      const priceVal = p.price;
      const minVal = minPrice !== '' ? parseFloat(minPrice) : 0;
      const maxVal = maxPrice !== '' ? parseFloat(maxPrice) : Infinity;
      const matchesPrice = priceVal >= minVal && priceVal <= maxVal;

      const matchesStock = 
        stockStatus === 'all' ||
        (stockStatus === 'in-stock' && p.stock > 0) ||
        (stockStatus === 'low-stock' && p.stock > 0 && p.stock <= 10);

      return matchesSearch && matchesCategory && matchesPrice && matchesStock;
    });

    // 2. Sorting
    result = [...result].sort((a, b) => {
      switch (sortBy) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'name-asc':
          return a.name.localeCompare(b.name);
        case 'name-desc':
          return b.name.localeCompare(a.name);
        case 'stock-desc':
          return b.stock - a.stock;
        case 'stock-asc':
          return a.stock - b.stock;
        default:
          return 0; // Natural API sort
      }
    });

    return result;
  }, [products, searchQuery, selectedCategory, sortBy, minPrice, maxPrice, stockStatus]);

  const handleViewDetail = (productId: string) => {
    setSelectedProductId(productId);
    setActiveTab('product-detail');
  };

  // Quick rating score simulation based on product properties
  const getProductRating = (product: Product) => {
    const chars = product.name.length;
    const rating = 4.0 + ((chars % 10) / 10);
    const count = 12 + (chars * 3) % 45;
    return { rating: rating.toFixed(1), count };
  };

  // Derive total pages and slice products for the current page
  const totalPages = useMemo(() => {
    return Math.ceil(filteredAndSortedProducts.length / itemsPerPage);
  }, [filteredAndSortedProducts, itemsPerPage]);

  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredAndSortedProducts.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredAndSortedProducts, currentPage, itemsPerPage]);

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 select-none font-sans text-neutral-800 bg-white">
      
      {/* 1. Header with Breadcrumbs & Dynamic Count Banner */}
      <div className="mb-8 border-b border-neutral-100 pb-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="flex items-center gap-1.5 text-xs text-neutral-400 font-mono mb-2 uppercase tracking-wider">
              <span>Catalog</span>
              <FaChevronRight className="h-3 w-3" />
              <span className="text-primary-600 font-bold">Shopping Hub</span>
            </div>
            
            <h1 className="text-3xl font-extrabold tracking-tight text-neutral-900 sm:text-4xl flex items-center gap-2.5">
              <FaShoppingBag className="h-8 w-8 text-primary-600" />
              <span>Premium Marketplace</span>
            </h1>
            
            <p className="mt-1 text-xs text-neutral-500 max-w-xl leading-relaxed font-semibold">
              Browse top-tier inventory connected with bi-directional spreadsheet synchronization. Check real-time stock levels, purchase sandboxed samples, or explore active specs.
            </p>
          </div>
          
          <div className="flex items-center gap-3.5 bg-neutral-50 border border-neutral-200/80 rounded-2xl p-4 self-start md:self-auto shadow-xs">
            <div className="h-10 w-10 bg-primary-50 rounded-xl flex items-center justify-center text-primary-600 border border-primary-200/50">
              <FaBox className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[10px] text-neutral-400 font-mono uppercase tracking-wider">Total Inventory Nodes</p>
              <p className="text-base font-extrabold text-neutral-900">{products.length} Live Items</p>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Top-Level Rapid Filter Bar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* SIDEBAR FILTERS (Desktop-only sidebar, collapsing on mobile) */}
        <div className={`lg:col-span-3 space-y-6 ${showFiltersMobile ? 'block' : 'hidden lg:block'}`}>
          
          {/* Active Search & Filters reset */}
          <div className="bg-neutral-50/50 border border-neutral-200 rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-bold text-neutral-900">
                <FaFilter className="h-4 w-4 text-primary-600" />
                <span>ACTIVE FILTERS</span>
              </div>
              <button
                type="button"
                onClick={resetFilters}
                className="text-[11px] font-mono font-bold text-neutral-400 hover:text-primary-600 flex items-center gap-1 transition-colors cursor-pointer"
              >
                <FaRedo className="h-3 w-3" />
                Reset
              </button>
            </div>

            {/* Keyword Input */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-extrabold text-neutral-400 uppercase tracking-wider block font-mono">
                Keyword Search
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="ID, brand, description..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white border border-neutral-200 focus:border-primary-500 focus:ring-1 focus:ring-primary-500 text-xs rounded-xl py-2.5 pl-9 pr-4 transition-all outline-hidden text-neutral-800"
                />
                <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 cursor-pointer"
                  >
                    <FaTimes className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Sorting Select */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-extrabold text-neutral-400 uppercase tracking-wider block font-mono">
                Sort Sequence
              </label>
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full bg-white border border-neutral-200 focus:border-primary-500 focus:ring-1 focus:ring-primary-500 text-xs rounded-xl py-2.5 pl-9 pr-4 transition-all appearance-none outline-hidden text-neutral-800"
                >
                  <option value="default">Default Sync Priority</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="name-asc">Name: A to Z</option>
                  <option value="name-desc">Name: Z to A</option>
                  <option value="stock-desc">Quantity: High to Low</option>
                  <option value="stock-asc">Quantity: Low to High</option>
                </select>
                <div className="absolute left-3.5 top-1/2 -translate-y-1/2">
                  <FaArrowUp className="h-2 w-2 text-neutral-400" />
                  <FaArrowDown className="h-2 w-2 text-neutral-400 mt-0.5" />
                </div>
              </div>
            </div>
          </div>

          {/* Category Filter Panel */}
          <div className="bg-neutral-50/50 border border-neutral-200 rounded-2xl p-5 space-y-3">
            <h3 className="text-xs font-bold text-neutral-900 flex items-center gap-2">
              <FaLayerGroup className="h-4 w-4 text-primary-600" />
              <span>CATEGORIES</span>
            </h3>

            <div className="space-y-1">
              {categories.map((cat) => {
                const isActive = selectedCategory === cat;
                const count = categoryCounts[cat];
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`w-full flex items-center justify-between p-2 rounded-xl text-left text-xs transition-all cursor-pointer outline-hidden ${
                      isActive 
                        ? 'bg-primary-600 text-white font-bold shadow-md shadow-primary-500/15' 
                        : 'hover:bg-neutral-100 text-neutral-600 hover:text-neutral-900 font-semibold'
                    }`}
                  >
                    <span className="capitalize">{cat === 'all' ? 'All Inventory' : cat}</span>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-mono ${
                      isActive ? 'bg-primary-500 text-white' : 'bg-neutral-200/60 text-neutral-500 font-bold'
                    }`}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Price Range Panel */}
          <div className="bg-neutral-50/50 border border-neutral-200 rounded-2xl p-5 space-y-4">
            <h3 className="text-xs font-bold text-neutral-900 flex items-center gap-2">
              <FaDollarSign className="h-4 w-4 text-primary-600" />
              <span>PRICE BOUNDARIES</span>
            </h3>

            {/* Custom min/max inputs */}
            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <span className="text-[9px] text-neutral-400 font-mono block uppercase">Min Price</span>
                <div className="relative">
                  <input
                    type="number"
                    placeholder="Min"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                    className="w-full bg-white border border-neutral-200 focus:border-primary-500 text-xs rounded-lg py-2 pl-6 pr-2 outline-hidden text-neutral-800"
                  />
                  <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[10px] text-neutral-400 font-mono">$</span>
                </div>
              </div>

              <div className="space-y-1">
                <span className="text-[9px] text-neutral-400 font-mono block uppercase">Max Price</span>
                <div className="relative">
                  <input
                    type="number"
                    placeholder="Max"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                    className="w-full bg-white border border-neutral-200 focus:border-primary-500 text-xs rounded-lg py-2 pl-6 pr-2 outline-hidden text-neutral-800"
                  />
                  <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[10px] text-neutral-400 font-mono">$</span>
                </div>
              </div>
            </div>

            {/* Quick Pricing Presets */}
            <div className="space-y-1.5 pt-1">
              <span className="text-[9px] text-neutral-400 font-mono block uppercase tracking-wider">Quick Presets</span>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => handlePricePreset(null, 100)}
                  className="bg-white hover:bg-neutral-100 border border-neutral-200 rounded-lg py-1.5 px-2 text-[10px] text-neutral-600 hover:text-neutral-900 font-bold text-center transition-all cursor-pointer outline-hidden"
                >
                  Under $100
                </button>
                <button
                  type="button"
                  onClick={() => handlePricePreset(100, 500)}
                  className="bg-white hover:bg-neutral-100 border border-neutral-200 rounded-lg py-1.5 px-2 text-[10px] text-neutral-600 hover:text-neutral-900 font-bold text-center transition-all cursor-pointer outline-hidden"
                >
                  $100 - $500
                </button>
                <button
                  type="button"
                  onClick={() => handlePricePreset(500, null)}
                  className="bg-white hover:bg-neutral-100 border border-neutral-200 rounded-lg py-1.5 px-2 text-[10px] text-neutral-600 hover:text-neutral-900 font-bold text-center transition-all cursor-pointer outline-hidden"
                >
                  $500+
                </button>
                <button
                  type="button"
                  onClick={() => handlePricePreset(null, null)}
                  className="bg-white hover:bg-neutral-100 border border-neutral-200 rounded-lg py-1.5 px-2 text-[10px] text-neutral-600 hover:text-neutral-900 font-bold text-center transition-all cursor-pointer outline-hidden"
                >
                  Any Price
                </button>
              </div>
            </div>
          </div>

          {/* Stock Availability Toggle */}
          <div className="bg-neutral-50/50 border border-neutral-200 rounded-2xl p-5 space-y-3">
            <h3 className="text-xs font-bold text-neutral-900 flex items-center gap-2">
              <FaBox className="h-4 w-4 text-primary-600" />
              <span>STOCK CRITERIA</span>
            </h3>

            <div className="space-y-2">
              <label className="flex items-center gap-2.5 text-xs text-neutral-600 hover:text-neutral-900 cursor-pointer">
                <input
                  type="radio"
                  name="stock-status"
                  checked={stockStatus === 'all'}
                  onChange={() => setStockStatus('all')}
                  className="text-primary-600 focus:ring-primary-500 h-3.5 w-3.5 border-neutral-300"
                />
                <span className="font-semibold">All Items</span>
              </label>

              <label className="flex items-center gap-2.5 text-xs text-neutral-600 hover:text-neutral-900 cursor-pointer">
                <input
                  type="radio"
                  name="stock-status"
                  checked={stockStatus === 'in-stock'}
                  onChange={() => setStockStatus('in-stock')}
                  className="text-primary-600 focus:ring-primary-500 h-3.5 w-3.5 border-neutral-300"
                />
                <span className="font-semibold text-emerald-700">In Stock Only</span>
              </label>

              <label className="flex items-center gap-2.5 text-xs text-neutral-600 hover:text-neutral-900 cursor-pointer">
                <input
                  type="radio"
                  name="stock-status"
                  checked={stockStatus === 'low-stock'}
                  onChange={() => setStockStatus('low-stock')}
                  className="text-primary-600 focus:ring-primary-500 h-3.5 w-3.5 border-neutral-300"
                />
                <span className="font-semibold text-amber-700">Low Stock Trigger (≤ 10)</span>
              </label>
            </div>
          </div>

        </div>

        {/* PRIMARY PRODUCTS GRID VIEW */}
        <div className="lg:col-span-9 space-y-6">

          {/* Filter toggle bar for responsive mobile views */}
          <div className="flex lg:hidden items-center justify-between bg-neutral-50 p-4 border border-neutral-200 rounded-2xl">
            <div className="text-xs font-bold text-neutral-700">
              Showing <span className="text-primary-600 font-extrabold">{filteredAndSortedProducts.length}</span> matching items
            </div>
            
            <button
              type="button"
              onClick={() => setShowFiltersMobile(!showFiltersMobile)}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-neutral-200 hover:border-neutral-300 rounded-xl text-xs font-bold text-neutral-700 shadow-xs cursor-pointer"
            >
              <FaSlidersH className="h-4 w-4 text-primary-600" />
              <span>{showFiltersMobile ? 'Hide Filters' : 'Show Filters & Sort'}</span>
            </button>
          </div>

          {/* Active filter pills summary */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-extrabold text-neutral-400 uppercase tracking-wider font-mono">Filters active:</span>
            
            {selectedCategory !== 'all' && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary-50 border border-primary-200 text-primary-700 text-xs font-semibold rounded-full capitalize">
                Category: {selectedCategory}
                <FaTimes className="h-3 w-3 hover:text-primary-900 cursor-pointer" onClick={() => setSelectedCategory('all')} />
              </span>
            )}

            {searchQuery && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary-50 border border-primary-200 text-primary-700 text-xs font-semibold rounded-full max-w-[180px] truncate">
                Query: "{searchQuery}"
                <FaTimes className="h-3 w-3 hover:text-primary-900 cursor-pointer" onClick={() => setSearchQuery('')} />
              </span>
            )}

            {(minPrice || maxPrice) && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary-50 border border-primary-200 text-primary-700 text-xs font-semibold rounded-full">
                Price: ${minPrice || '0'} - ${maxPrice || '∞'}
                <FaTimes className="h-3 w-3 hover:text-primary-900 cursor-pointer" onClick={() => handlePricePreset(null, null)} />
              </span>
            )}

            {stockStatus !== 'all' && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary-50 border border-primary-200 text-primary-700 text-xs font-semibold rounded-full capitalize">
                Stock: {stockStatus === 'in-stock' ? 'In Stock Only' : 'Low Stock Only'}
                <FaTimes className="h-3 w-3 hover:text-primary-900 cursor-pointer" onClick={() => setStockStatus('all')} />
              </span>
            )}

            {sortBy !== 'default' && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary-50 border border-primary-200 text-primary-700 text-xs font-semibold rounded-full capitalize">
                Sort: {sortBy.replace('-', ' ')}
                <FaTimes className="h-3 w-3 hover:text-primary-900 cursor-pointer" onClick={() => setSortBy('default')} />
              </span>
            )}

            {selectedCategory === 'all' && !searchQuery && !minPrice && !maxPrice && stockStatus === 'all' && sortBy === 'default' && (
              <span className="text-[11px] text-neutral-400 italic">No specific filters active (showing whole workbook)</span>
            )}
          </div>

          {/* Loading Skeleton State */}
          {loading && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((n) => (
              <div key={n} className="bg-white rounded-2xl border border-neutral-100 p-4 space-y-4 animate-pulse">
                <div className="aspect-square bg-neutral-100 rounded-xl" />
                <div className="space-y-2">
                  <div className="h-4 bg-neutral-100 rounded w-1/3" />
                  <div className="h-5 bg-neutral-100 rounded w-3/4" />
                  <div className="h-4 bg-neutral-100 rounded w-1/2" />
                </div>
                <div className="h-10 bg-neutral-100 rounded-xl w-full" />
              </div>
            ))}
            </div>
          )}

          {/* Error View State */}
          {error && !loading && (
            <div className="text-center py-12 bg-white rounded-2xl border border-neutral-200 max-w-sm mx-auto p-6 shadow-xs">
              <div className="inline-flex p-3.5 bg-red-50 rounded-full text-red-600 mb-4 border border-red-100">
                <FaExclamationTriangle className="h-10 w-10" />
              </div>
              <h3 className="text-sm font-bold text-neutral-900 mb-1">Failed to load shopfront</h3>
              <p className="text-xs text-neutral-500 mb-5">{error}</p>
              <Button variant="primary" onClick={() => window.location.reload()}>
                Retry Workbook Syncer
              </Button>
            </div>
          )}

          {/* Empty Matching Items View */}
          {!loading && !error && filteredAndSortedProducts.length === 0 && (
            <div className="text-center py-20 bg-neutral-50 border border-neutral-200/80 rounded-2xl max-w-lg mx-auto p-8 shadow-xs">
              <div className="inline-flex p-4 bg-white border border-neutral-200 rounded-2xl text-neutral-400 mb-4 shadow-sm">
                <FaSearch className="h-10 w-10 text-primary-500" />
              </div>
              <h3 className="text-lg font-bold text-neutral-900 mb-1">No matching products</h3>
              <p className="text-xs text-neutral-500 leading-relaxed mb-6 font-semibold">
                We couldn't find any products in our database matching your current filters. Click reset to restore standard catalog listings.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="px-6 py-3 bg-primary-600 text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-md hover:bg-primary-700 transition-all cursor-pointer outline-hidden"
              >
                Clear Search Filter Constraints
              </button>
            </div>
          )}

          {/* Grid list of Products */}
          {!loading && !error && paginatedProducts.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {paginatedProducts.map((product) => {
                const isOutOfStock = product.stock <= 0;
                const isLowStock = product.stock > 0 && product.stock <= 10;
                const { rating, count } = getProductRating(product);

                // Stock progress level calculation
                const stockPct = Math.min((product.stock / 50) * 100, 100);

                return (
                  <div
                    key={product.id}
                    onClick={() => handleViewDetail(product.id)}
                    className="group bg-white rounded-2xl border border-neutral-200/80 hover:border-primary-500 hover:shadow-lg hover:scale-[1.01] transition-all duration-300 flex flex-col justify-between overflow-hidden cursor-pointer relative shadow-xs"
                  >
                    
                    {/* Visual Badge overlay */}
                    <div className="absolute top-3.5 left-3.5 z-10 flex flex-col gap-1.5 pointer-events-none">
                      <span className="bg-white/95 text-neutral-800 text-[9px] font-bold font-mono px-2 py-1 rounded-md border border-neutral-200 shadow-xs uppercase tracking-wider">
                        {product.category}
                      </span>
                      
                      {isOutOfStock ? (
                        <span className="bg-red-50 text-red-700 text-[9px] font-bold font-mono px-2 py-1 rounded-md border border-red-200 shadow-xs uppercase tracking-wider">
                          Sold Out
                        </span>
                      ) : isLowStock ? (
                        <span className="bg-amber-50 text-amber-700 text-[9px] font-extrabold font-mono px-2 py-1 rounded-md border border-amber-200 shadow-xs uppercase tracking-wider animate-pulse">
                          Low Stock ({product.stock})
                        </span>
                      ) : (
                        <span className="bg-emerald-50 text-emerald-700 text-[9px] font-bold font-mono px-2 py-1 rounded-md border border-emerald-200 shadow-xs uppercase tracking-wider">
                          In Stock ({product.stock})
                        </span>
                      )}
                    </div>

                    {/* Image frame */}
                    <div className="aspect-square bg-neutral-50 relative overflow-hidden border-b border-neutral-100 flex items-center justify-center">
                      <img
                        src={product.imageUrl || product.image || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400'}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                        referrerPolicy="no-referrer"
                      />
                      
                      {/* Premium Hover Detail Layover */}
                      <div className="absolute inset-0 bg-neutral-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <div className="bg-white/95 backdrop-blur-xs text-neutral-800 px-3 py-1.5 rounded-lg text-[10px] font-bold shadow-md flex items-center gap-1.5 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 border border-neutral-200">
                          <FaEye className="h-3.5 w-3.5 text-primary-600" />
                          <span>Inspect Node</span>
                        </div>
                      </div>
                    </div>

                    {/* Content Section */}
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-[10px] font-mono font-bold tracking-wider text-neutral-400 uppercase">
                          <span>{product.brand || 'Enterprise'}</span>
                          {product.sku && <span className="text-neutral-400 text-[9px]">SKU: {product.sku}</span>}
                        </div>

                        <h3 className="text-sm font-bold text-neutral-900 line-clamp-1 group-hover:text-primary-600 transition-colors duration-200 pt-0.5">
                          {product.name}
                        </h3>

                        <p className="text-[11px] text-neutral-500 font-medium line-clamp-2 leading-relaxed">
                          {product.description}
                        </p>
                      </div>

                      {/* Micro ratings and Stock Gauge */}
                      <div className="space-y-2.5 pt-0.5">
                        
                        {/* Rating Stars block */}
                        <div className="flex items-center gap-2">
                          <div className="flex items-center text-amber-400">
                            <FaStar className="h-3 w-3" />
                            <FaStar className="h-3 w-3" />
                            <FaStar className="h-3 w-3" />
                            <FaStar className="h-3 w-3" />
                            <FaStar className="h-3 w-3" />
                          </div>
                          <span className="text-[10px] font-bold text-neutral-500 font-mono">{rating} ({count} views)</span>
                        </div>

                        {/* Inventory stock progress gauge */}
                        <div className="space-y-1">
                          <div className="flex justify-between items-center text-[9px] font-mono font-bold">
                            <span className="text-neutral-400 uppercase">Synced Cell Load</span>
                            <span className={isOutOfStock ? 'text-red-600' : isLowStock ? 'text-amber-600' : 'text-emerald-600'}>
                              {product.stock} units
                            </span>
                          </div>
                          <div className="h-1 w-full bg-neutral-100 rounded-full overflow-hidden border border-neutral-200/40">
                            <div 
                              className={`h-full rounded-full transition-all duration-500 ${
                                isOutOfStock 
                                  ? 'bg-red-400' 
                                  : isLowStock 
                                    ? 'bg-gradient-to-r from-amber-500 to-amber-300' 
                                    : 'bg-gradient-to-r from-emerald-500 to-emerald-300'
                              }`} 
                              style={{ width: `${isOutOfStock ? 100 : stockPct}%` }} 
                            />
                          </div>
                        </div>
                      </div>

                      {/* Footer Actions Panel */}
                      <div className="flex items-center justify-between pt-3 border-t border-neutral-100 gap-3" onClick={(e) => e.stopPropagation()}>
                        
                        {/* Elegant Price layout */}
                        <div>
                          <p className="text-[9px] text-neutral-400 font-mono uppercase font-bold">Checkout Price</p>
                          <p className="text-base font-extrabold text-neutral-900 font-sans tracking-tight">
                            ${product.price.toFixed(2)}
                          </p>
                        </div>

                        {/* Interactive cart actions */}
                        <div className="flex gap-1.5">
                          <button
                            type="button"
                            disabled={isOutOfStock}
                            onClick={() => {
                              addToCart(product);
                              toast.success(`${product.name} added to cart!`, 'Cart updated');
                            }}
                            className={`px-4 py-2.5 text-[10px] font-bold uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer outline-hidden ${
                              isOutOfStock
                                ? 'bg-neutral-100 border border-neutral-200 text-neutral-400 cursor-not-allowed'
                                : 'bg-primary-600 hover:bg-primary-700 text-white font-mono shadow-xs hover:scale-[1.02]'
                            }`}
                          >
                            <FaShoppingBag className="h-3.5 w-3.5" />
                            <span>{isOutOfStock ? 'Sold Out' : 'Add'}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleViewDetail(product.id)}
                            className="p-2.5 bg-neutral-50 hover:bg-neutral-100 border border-neutral-200/80 hover:border-neutral-300 rounded-xl text-neutral-500 hover:text-neutral-950 transition-colors shadow-xs cursor-pointer outline-hidden"
                            title="Inspect product specs"
                          >
                            <FaEye className="h-3.5 w-3.5" />
                          </button>
                        </div>

                      </div>

                    </div>

                  </div>
                );
              })}
            </div>
          )}

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="mt-8 pt-6 border-t border-neutral-100 flex justify-center">
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={(page) => {
                  setCurrentPage(page);
                  // Scroll to top of catalog section smoothly
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
