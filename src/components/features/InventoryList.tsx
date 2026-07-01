import React, { useMemo, useState } from "react";
import {
  FaBoxOpen,
  FaChartLine,
  FaDollarSign,
  FaEdit,
  FaExclamationTriangle,
  FaPlus,
  FaSearch,
  FaSyncAlt,
  FaTrashAlt,
} from "react-icons/fa";
import { useAppState } from "../../context/AppStateContext";
import { Product } from "../../types";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { Modal } from "../ui/Modal";
import { Pagination } from "../ui/Pagination";
import { Select } from "../ui/Select";

export const InventoryList: React.FC = () => {
  const {
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    quickRestock,
    searchQuery,
  } = useAppState();

  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedStatus, setSelectedStatus] = useState<string>("All");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    sku: "",
    description: "",
    price: 0,
    cost: 0,
    stock: 0,
    safetyStock: 10,
    category: "Electronics",
    brand: "",
    status: "active" as Product["status"],
    image: "",
  });

  const categories = [
    "All",
    "Electronics",
    "Apparel",
    "Home & Living",
    "Outdoor",
    "Beauty",
  ];

  // Derived stats for the overview
  const stats = useMemo(() => {
    const totalValue = products.reduce((acc, p) => acc + p.price * p.stock, 0);
    const lowStockCount = products.filter(
      (p) => p.stock <= p.safetyStock && p.stock > 0,
    ).length;
    const outOfStockCount = products.filter((p) => p.stock === 0).length;
    const totalSales = products.reduce((acc, p) => acc + p.revenue30Days, 0);

    return [
      {
        label: "Total Inventory Value",
        value: `$${totalValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
        icon: FaDollarSign,
        color: "text-emerald-600",
        bg: "bg-emerald-50",
      },
      {
        label: "Low Stock Items",
        value: lowStockCount,
        icon: FaExclamationTriangle,
        color: "text-amber-600",
        bg: "bg-amber-50",
      },
      {
        label: "Out of Stock",
        value: outOfStockCount,
        icon: FaBoxOpen,
        color: "text-rose-600",
        bg: "bg-rose-50",
      },
      {
        label: "30-Day Revenue",
        value: `$${totalSales.toLocaleString()}`,
        icon: FaChartLine,
        color: "text-indigo-600",
        bg: "bg-indigo-50",
      },
    ];
  }, [products]);

  // Reset page when filters or search change
  React.useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, selectedStatus, searchQuery]);

  const filteredProducts = products.filter((prod) => {
    const matchesSearch =
      searchQuery === "" ||
      prod.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.brand.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" || prod.category === selectedCategory;

    let matchesStatus = true;
    if (selectedStatus === "Low Stock") {
      matchesStatus =
        prod.stock > 0 &&
        prod.stock <= prod.safetyStock &&
        prod.status === "active";
    } else if (selectedStatus === "Out of Stock") {
      matchesStatus = prod.stock === 0 && prod.status === "active";
    } else if (selectedStatus === "Active") {
      matchesStatus = prod.status === "active";
    } else if (selectedStatus === "Draft") {
      matchesStatus = prod.status === "draft";
    }

    return matchesSearch && matchesCategory && matchesStatus;
  });

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedProducts = filteredProducts.slice(startIndex, endIndex);

  const handleOpenAdd = () => {
    setFormData({
      name: "",
      sku: `DB-${Math.random().toString(36).substring(2, 6).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`,
      description: "",
      price: 99.0,
      cost: 40.0,
      stock: 50,
      safetyStock: 15,
      category: "Electronics",
      brand: "",
      status: "active",
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&auto=format&fit=crop&q=80",
    });
    setIsAddOpen(true);
  };

  const handleOpenEdit = (prod: Product) => {
    setEditingProduct(prod);
    setFormData({
      name: prod.name,
      sku: prod.sku,
      description: prod.description,
      price: prod.price,
      cost: prod.cost,
      stock: prod.stock,
      safetyStock: prod.safetyStock,
      category: prod.category,
      brand: prod.brand,
      status: prod.status,
      image: prod.image,
    });
    setIsEditOpen(true);
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addProduct({
      ...formData,
      image: formData.image,
      imageUrl: formData.image,
      createdAt: new Date().toISOString(),
      id: `prod-${Math.random().toString(36).substring(2, 9)}`,
      sales30Days: 0,
      revenue30Days: 0,
    } as Product);
    setIsAddOpen(false);
  };

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingProduct) {
      updateProduct({
        ...editingProduct,
        ...formData,
        imageUrl: formData.image,
      });
    }
    setIsEditOpen(false);
  };

  const handleDelete = (id: string) => {
    if (
      window.confirm(
        "Are you sure you want to de-list this product from the inventory ledger?",
      )
    ) {
      deleteProduct(id);
    }
  };

  const calculateMargin = (price: number, cost: number) => {
    if (price <= 0) return 0;
    return ((price - cost) / price) * 100;
  };

  return (
    <div className="space-y-8 select-none animate-fade-in pb-12">
      {/* Header & Main Actions */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-2xl font-extrabold text-secondary-900 tracking-tight">
            Inventory Management
          </h1>
          <p className="text-secondary-500 text-sm mt-1 font-medium">
            Track, manage, and optimize your product stock levels.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="md"
            leftIcon={<FaSyncAlt className="text-secondary-400" />}
            className="hidden sm:flex"
          >
            Export Ledger
          </Button>
          <Button
            variant="primary"
            size="md"
            onClick={handleOpenAdd}
            leftIcon={<FaPlus />}
          >
            New Product
          </Button>
        </div>
      </div>

      {/* Quick Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <div
            key={idx}
            className="bg-white p-5 rounded-2xl border border-secondary-100 shadow-[0_1px_3px_0_rgba(0,0,0,0.02),0_1px_2px_-1px_rgba(0,0,0,0.02)] flex items-center gap-4 transition-all hover:shadow-md hover:border-secondary-200/60"
          >
            <div className={`${stat.bg} ${stat.color} p-3 rounded-xl`}>
              <stat.icon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[11px] font-bold text-secondary-400 uppercase tracking-wider">
                {stat.label}
              </p>
              <p className="text-xl font-extrabold text-secondary-900">
                {stat.value}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white p-2 rounded-2xl border border-secondary-100 shadow-[0_1px_3px_0_rgba(0,0,0,0.02)] flex flex-col lg:flex-row lg:items-center gap-2">
        <div className="flex items-center gap-1 p-1 bg-secondary-50/50 rounded-xl flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-lg text-[13px] font-semibold transition-all duration-200 cursor-pointer ${
                selectedCategory === cat
                  ? "bg-white text-primary-600 shadow-sm border border-secondary-100"
                  : "text-secondary-500 hover:text-secondary-900 hover:bg-secondary-100/30"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="h-8 w-px bg-secondary-100/60 hidden lg:block mx-2" />

        <div className="flex items-center gap-2 flex-1 px-2">
          <div className="relative flex-1 group">
            <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-secondary-400 group-focus-within:text-primary-500 transition-colors" />
            <input
              type="text"
              placeholder="Search by name, SKU or brand..."
              className="w-full pl-9 pr-4 py-2 bg-transparent text-sm font-medium text-secondary-900 placeholder:text-secondary-400 focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-1.5 ml-auto">
            <span className="text-xs font-bold text-secondary-400 uppercase tracking-tighter mr-1 hidden sm:inline">
              Status:
            </span>
            <div className="flex items-center bg-secondary-50/50 p-1 rounded-lg border border-secondary-100/60">
              {[
                { id: "All", label: "All" },
                { id: "Active", label: "Active" },
                { id: "Low Stock", label: "Low" },
              ].map((status) => (
                <button
                  key={status.id}
                  onClick={() => setSelectedStatus(status.id)}
                  className={`px-3 py-1 rounded-md text-[11px] font-bold transition-all ${
                    selectedStatus === status.id
                      ? "bg-white text-secondary-900 shadow-xs border border-secondary-100"
                      : "text-secondary-400 hover:text-secondary-600"
                  }`}
                >
                  {status.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Table Section */}
      <div className="bg-white rounded-2xl border border-secondary-100 shadow-[0_1px_3px_0_rgba(0,0,0,0.02)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-secondary-50/30 border-b border-secondary-100/60">
                <th className="px-6 py-4 text-[11px] font-bold text-secondary-400 uppercase tracking-widest">
                  Product details
                </th>
                <th className="px-6 py-4 text-[11px] font-bold text-secondary-400 uppercase tracking-widest">
                  Identifiers
                </th>
                <th className="px-6 py-4 text-[11px] font-bold text-secondary-400 uppercase tracking-widest text-right">
                  Unit Price
                </th>
                <th className="px-6 py-4 text-[11px] font-bold text-secondary-400 uppercase tracking-widest text-center">
                  Margin
                </th>
                <th className="px-6 py-4 text-[11px] font-bold text-secondary-400 uppercase tracking-widest text-center">
                  Inventory
                </th>
                <th className="px-6 py-4 text-[11px] font-bold text-secondary-400 uppercase tracking-widest text-right">
                  Performance
                </th>
                <th className="px-6 py-4 text-[11px] font-bold text-secondary-400 uppercase tracking-widest text-right"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-secondary-100/40">
              {filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-20 text-center">
                    <div className="flex flex-col items-center justify-center gap-3">
                      <div className="h-12 w-12 bg-secondary-50/50 rounded-2xl flex items-center justify-center">
                        <FaSearch className="h-5 w-5 text-secondary-300" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-secondary-900">
                          No products found
                        </p>
                        <p className="text-xs text-secondary-400 font-medium mt-1">
                          Try adjusting your search or filters to find what
                          you&apos;re looking for.
                        </p>
                      </div>
                    </div>
                  </td>
                </tr>
              ) : (
                paginatedProducts.map((prod) => {
                  const margin = calculateMargin(prod.price, prod.cost);
                  const isLow =
                    prod.stock > 0 && prod.stock <= prod.safetyStock;
                  const isOut = prod.stock === 0;

                  return (
                    <tr
                      key={prod.id}
                      className="group hover:bg-secondary-50/20 transition-all duration-200"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-4">
                          <div className="relative h-12 w-12 rounded-xl bg-secondary-50/50 border border-secondary-100 overflow-hidden flex-shrink-0 group-hover:scale-105 transition-transform duration-300 shadow-xs">
                            <img
                              src={prod.image}
                              alt={prod.name}
                              referrerPolicy="no-referrer"
                              className="h-full w-full object-cover"
                            />
                            {isOut && (
                              <div className="absolute inset-0 bg-secondary-900/40 backdrop-blur-[1px] flex items-center justify-center">
                                <span className="text-[8px] font-black text-white uppercase tracking-tighter">
                                  OOS
                                </span>
                              </div>
                            )}
                          </div>
                          <div className="min-w-0">
                            <h4 className="text-[14px] font-bold text-secondary-900 truncate leading-tight group-hover:text-primary-600 transition-colors">
                              {prod.name}
                            </h4>
                            <div className="flex items-center gap-2 mt-1">
                              <span className="text-[11px] font-bold text-secondary-400 uppercase tracking-tight">
                                {prod.brand}
                              </span>
                              <span className="h-1 w-1 rounded-full bg-secondary-200/50" />
                              <span className="text-[11px] font-semibold text-secondary-500">
                                {prod.category}
                              </span>
                            </div>
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex flex-col gap-1.5">
                          <span className="text-[11px] font-bold font-mono text-secondary-500 bg-secondary-50 border border-secondary-100/60 px-2 py-0.5 rounded-md w-fit">
                            {prod.sku}
                          </span>
                          <div>
                            {prod.status === "active" ? (
                              isOut ? (
                                <Badge
                                  variant="danger"
                                  className="text-[9px] py-0 px-2 h-5 bg-rose-50/50 border-rose-100/60 text-rose-600"
                                >
                                  Out of Stock
                                </Badge>
                              ) : isLow ? (
                                <Badge
                                  variant="warning"
                                  className="text-[9px] py-0 px-2 h-5 bg-amber-50/50 border-amber-100/60 text-amber-600"
                                >
                                  Low Stock
                                </Badge>
                              ) : (
                                <Badge
                                  variant="success"
                                  className="text-[9px] py-0 px-2 h-5 bg-emerald-50/50 border-emerald-100/60 text-emerald-600"
                                >
                                  Active
                                </Badge>
                              )
                            ) : (
                              <Badge
                                variant="gray"
                                className="text-[9px] py-0 px-2 h-5 bg-secondary-50/80 border-secondary-100 text-secondary-500"
                              >
                                Draft
                              </Badge>
                            )}
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-4 text-right">
                        <div className="flex flex-col">
                          <span className="text-[14px] font-extrabold text-secondary-900 tracking-tight">
                            ${prod.price.toFixed(2)}
                          </span>
                          <span className="text-[10px] font-bold text-secondary-400 uppercase tracking-tighter mt-0.5">
                            Cost: ${prod.cost.toFixed(2)}
                          </span>
                        </div>
                      </td>

                      <td className="px-6 py-4 text-center">
                        <div className="inline-flex flex-col items-center">
                          <span
                            className={`text-[11px] font-bold px-2 py-1 rounded-lg border ${
                              margin > 60
                                ? "text-emerald-700 bg-emerald-50/50 border-emerald-100/60"
                                : margin > 40
                                  ? "text-indigo-700 bg-indigo-50/50 border-indigo-100/60"
                                  : "text-secondary-600 bg-secondary-50/50 border-secondary-100/60"
                            }`}
                          >
                            {margin.toFixed(0)}%
                          </span>
                        </div>
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex flex-col items-center gap-2">
                          <span
                            className={`text-[13px] font-extrabold tracking-tight ${
                              isOut
                                ? "text-rose-600"
                                : isLow
                                  ? "text-amber-600"
                                  : "text-secondary-900"
                            }`}
                          >
                            {prod.stock}{" "}
                            <span className="text-[10px] text-secondary-400 font-bold uppercase">
                              Units
                            </span>
                          </span>
                          <div className="w-16 bg-secondary-50 h-1.5 rounded-full overflow-hidden shadow-inner border border-secondary-100/40">
                            <div
                              className={`h-full rounded-full transition-all duration-700 ease-out ${
                                isOut
                                  ? "bg-rose-500"
                                  : isLow
                                    ? "bg-amber-500"
                                    : "bg-emerald-500"
                              }`}
                              style={{
                                width: `${Math.min((prod.stock / 200) * 100, 100)}%`,
                              }}
                            />
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-4 text-right">
                        <div className="flex flex-col">
                          <span className="text-[13px] font-extrabold text-secondary-900">
                            {prod.sales30Days}{" "}
                            <span className="text-[10px] text-secondary-400 uppercase font-bold">
                              sold
                            </span>
                          </span>
                          <span className="text-[10px] font-bold text-emerald-600 flex items-center justify-end gap-1 mt-0.5 uppercase tracking-tighter">
                            <FaChartLine className="h-2.5 w-2.5" />$
                            {prod.revenue30Days.toLocaleString()}
                          </span>
                        </div>
                      </td>

                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
                          <button
                            onClick={() => quickRestock(prod.id, 25)}
                            className="p-2 rounded-xl text-secondary-400 hover:text-primary-600 hover:bg-primary-50 transition-all active:scale-90"
                            title="Quick Restock (+25)"
                          >
                            <FaSyncAlt className="h-3.5 w-3.5" />
                          </button>
                          <button
                            onClick={() => handleOpenEdit(prod)}
                            className="p-2 rounded-xl text-secondary-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all active:scale-90"
                            title="Edit Product"
                          >
                            <FaEdit className="h-3.5 w-3.5" />
                          </button>
                          <button
                            onClick={() => handleDelete(prod.id)}
                            className="p-2 rounded-xl text-secondary-400 hover:text-rose-600 hover:bg-rose-50 transition-all active:scale-90"
                            title="De-list Product"
                          >
                            <FaTrashAlt className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Footer info */}
        <div className="px-6 py-4 bg-secondary-50/20 border-t border-secondary-100/60 flex items-center justify-between text-[11px] font-bold text-secondary-400 uppercase tracking-widest">
          <span>
            Showing {filteredProducts.length > 0 ? startIndex + 1 : 0}-
            {Math.min(endIndex, filteredProducts.length)} of{" "}
            {filteredProducts.length} Products (Total: {products.length})
          </span>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-500" /> Healthy
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-amber-500" /> Low Stock
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-rose-500" /> Out of Stock
            </span>
          </div>
        </div>
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </div>

      {/* Product Form Modal (Shared for Add/Edit) */}
      <Modal
        isOpen={isAddOpen || isEditOpen}
        onClose={() => {
          setIsAddOpen(false);
          setIsEditOpen(false);
        }}
        title={
          isAddOpen
            ? "Create New Inventory Entry"
            : "Modify Product Specifications"
        }
        size="lg"
      >
        <form
          onSubmit={isAddOpen ? handleAddSubmit : handleEditSubmit}
          className="space-y-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
            {/* Essential Details */}
            <div className="space-y-6">
              <h3 className="text-[11px] font-black text-secondary-400 uppercase tracking-[0.2em] border-b border-secondary-100 pb-2">
                Core Identity
              </h3>

              <div className="space-y-4">
                <Input
                  label="Product Commercial Name"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="e.g., AeroSound Elite Headset"
                />

                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="SKU Identifier"
                    required
                    disabled={isEditOpen}
                    value={formData.sku}
                    onChange={(e) =>
                      setFormData({ ...formData, sku: e.target.value })
                    }
                    className="font-mono font-bold"
                  />
                  <Input
                    label="Brand Name"
                    required
                    value={formData.brand}
                    onChange={(e) =>
                      setFormData({ ...formData, brand: e.target.value })
                    }
                    placeholder="e.g., Apple"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Select
                    label="Classification"
                    value={formData.category}
                    onChange={(e) =>
                      setFormData({ ...formData, category: e.target.value })
                    }
                    options={categories
                      .filter((c) => c !== "All")
                      .map((c) => ({ label: c, value: c }))}
                  />
                  <Select
                    label="Lifecycle Status"
                    value={formData.status}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        status: e.target.value as Product["status"],
                      })
                    }
                    options={[
                      { label: "Active Listing", value: "active" },
                      { label: "Internal Draft", value: "draft" },
                    ]}
                  />
                </div>
              </div>
            </div>

            {/* Commercials & Logistics */}
            <div className="space-y-6">
              <h3 className="text-[11px] font-black text-secondary-400 uppercase tracking-[0.2em] border-b border-secondary-100 pb-2">
                Economics & Inventory
              </h3>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="Retail Price ($)"
                    type="number"
                    step="0.01"
                    min="0"
                    required
                    value={formData.price || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        price: parseFloat(e.target.value) || 0,
                      })
                    }
                  />
                  <Input
                    label="Unit Cost / COGS ($)"
                    type="number"
                    step="0.01"
                    min="0"
                    required
                    value={formData.cost || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        cost: parseFloat(e.target.value) || 0,
                      })
                    }
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="Available Units"
                    type="number"
                    min="0"
                    required
                    value={formData.stock}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        stock: parseInt(e.target.value) || 0,
                      })
                    }
                  />
                  <Input
                    label="Safety Threshold"
                    type="number"
                    min="1"
                    required
                    value={formData.safetyStock}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        safetyStock: parseInt(e.target.value) || 10,
                      })
                    }
                  />
                </div>

                <Input
                  label="Visual Asset URL"
                  type="url"
                  value={formData.image}
                  onChange={(e) =>
                    setFormData({ ...formData, image: e.target.value })
                  }
                  placeholder="https://images.unsplash.com/..."
                />
              </div>
            </div>

            <div className="md:col-span-2 space-y-4">
              <h3 className="text-[11px] font-black text-secondary-400 uppercase tracking-[0.2em] border-b border-secondary-100 pb-2">
                Product Description
              </h3>
              <textarea
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                placeholder="Describe the product value proposition and key technical specifications..."
                rows={4}
                className="w-full bg-secondary-50/50 border border-secondary-200 rounded-xl px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all placeholder:text-secondary-400"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-6 border-t border-secondary-100">
            <Button
              variant="ghost"
              onClick={() => {
                setIsAddOpen(false);
                setIsEditOpen(false);
              }}
            >
              Discard Changes
            </Button>
            <Button type="submit" variant="primary" className="px-8">
              {isAddOpen ? "Confirm Entry" : "Apply Updates"}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default InventoryList;
