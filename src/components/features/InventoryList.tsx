import React, { useState } from "react";
import { FaEdit, FaPlus, FaSyncAlt, FaTrashAlt } from "react-icons/fa";
import { useAppState } from "../../context/AppStateContext";
import { Product } from "../../types";
import { Badge } from "../ui/Badge";
import { Modal } from "../ui/Modal";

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
      imageUrl: formData.image,
      createdAt: new Date().toISOString()
    } as any);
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
    <div className="space-y-6 select-none animate-fade-in">
      <div className="bg-white p-4 rounded-2xl border border-neutral-200 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-md text-[13px] font-medium transition-all duration-200 cursor-pointer ${selectedCategory === cat ? "bg-neutral-900 text-white shadow-sm" : "bg-neutral-50/50 text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 border border-neutral-200/50 hover:border-neutral-200"}`}
              >
                {cat}
              </button>
            ))}
          </div>

          <button
            onClick={handleOpenAdd}
            className="bg-neutral-900 hover:bg-neutral-800 text-white text-[13px] font-medium px-4 py-2 rounded-md shadow-sm flex items-center justify-center gap-2 cursor-pointer transition-colors"
          >
            <FaPlus className="h-3.5 w-3.5" />
            Add Product Line
          </button>
        </div>

        <div className="flex items-center gap-3 border-t border-neutral-200/80 pt-4">
          <span className="text-[12px] font-semibold text-neutral-500 tracking-tight">
            Filter:
          </span>
          <div className="flex items-center gap-2">
            {[
              { id: "All", label: "All Items" },
              { id: "Active", label: "Active" },
              { id: "Low Stock", label: "Low stock" },
              { id: "Out of Stock", label: "Out of stock" },
              { id: "Draft", label: "Drafts" },
            ].map((status) => (
              <button
                key={status.id}
                onClick={() => setSelectedStatus(status.id)}
                className={`px-3 py-1.5 rounded-md text-[12px] font-medium border transition-all duration-150 cursor-pointer ${selectedStatus === status.id ? "bg-white text-neutral-900 border-neutral-300 shadow-sm" : "bg-transparent text-neutral-500 border-transparent hover:bg-neutral-100 hover:text-neutral-900"}`}
              >
                {status.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-neutral-200 shadow-sm overflow-hidden font-sans">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-neutral-50 border-b border-neutral-200">
                <th className="px-5 py-3 text-[12px] font-semibold text-neutral-500 tracking-tight">
                  Item details
                </th>
                <th className="px-5 py-3 text-[12px] font-semibold text-neutral-500 tracking-tight">
                  Category
                </th>
                <th className="px-5 py-3 text-[12px] font-semibold text-neutral-500 tracking-tight">
                  SKU & status
                </th>
                <th className="px-5 py-3 text-[12px] font-semibold text-neutral-500 tracking-tight text-right">
                  Pricing (COGS)
                </th>
                <th className="px-5 py-3 text-[12px] font-semibold text-neutral-500 tracking-tight text-center">
                  Gross Margin
                </th>
                <th className="px-5 py-3 text-[12px] font-semibold text-neutral-500 tracking-tight text-center">
                  Stock level
                </th>
                <th className="px-5 py-3 text-[12px] font-semibold text-neutral-500 tracking-tight text-right">
                  30-day Sales
                </th>
                <th className="px-5 py-3 text-[12px] font-semibold text-neutral-500 tracking-tight text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {filteredProducts.length === 0 ? (
                <tr>
                  <td
                    colSpan={8}
                    className="p-10 text-center text-[13px] text-neutral-500 font-medium"
                  >
                    No products found matching the filter criteria.
                  </td>
                </tr>
              ) : (
                filteredProducts.map((prod) => {
                  const margin = calculateMargin(prod.price, prod.cost);
                  const isLow =
                    prod.stock > 0 && prod.stock <= prod.safetyStock;
                  const isOut = prod.stock === 0;

                  return (
                    <tr
                      key={prod.id}
                      className="hover:bg-neutral-50/80 transition-colors group"
                    >
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-3 max-w-xs">
                          <img
                            src={prod.image}
                            alt={prod.name}
                            referrerPolicy="no-referrer"
                            className="h-10 w-10 rounded-md object-cover bg-neutral-50 border border-neutral-200 flex-shrink-0"
                          />
                          <div>
                            <h4 className="text-[13px] font-semibold text-neutral-900 line-clamp-2 leading-snug">
                              {prod.name}
                            </h4>
                            <span className="text-[11px] font-medium text-neutral-500 block mt-0.5">
                              {prod.brand}
                            </span>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-3 text-[13px] font-medium text-neutral-600">
                        {prod.category}
                      </td>

                      <td className="px-5 py-3">
                        <div className="flex flex-col gap-1.5 items-start">
                          <span className="text-[11px] font-medium font-mono text-neutral-500">
                            {prod.sku}
                          </span>
                          <div>
                            {prod.status === "active" ? (
                              isOut ? (
                                <span className="px-2 py-0.5 rounded-md border border-red-200 bg-red-50 text-[11px] font-medium text-red-700">Out of Stock</span>
                              ) : isLow ? (
                                <span className="px-2 py-0.5 rounded-md border border-amber-200 bg-amber-50 text-[11px] font-medium text-amber-700">Low Stock</span>
                              ) : (
                                <span className="px-2 py-0.5 rounded-md border border-emerald-200 bg-emerald-50 text-[11px] font-medium text-emerald-700">Active</span>
                              )
                            ) : (
                              <span className="px-2 py-0.5 rounded-md border border-neutral-200 bg-neutral-100 text-[11px] font-medium text-neutral-600">Draft</span>
                            )}
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-3 text-right">
                        <span className="text-[13px] font-semibold text-neutral-900 block leading-tight">
                          ${prod.price.toFixed(2)}
                        </span>
                        <span className="text-[11px] font-medium text-neutral-500 block mt-0.5">
                          Cost: ${prod.cost.toFixed(2)}
                        </span>
                      </td>

                      <td className="px-5 py-3 text-center">
                        <span
                          className={`text-[12px] font-medium px-2 py-1 rounded-md border ${margin > 60 ? "text-emerald-700 bg-emerald-50 border-emerald-200" : margin > 40 ? "text-blue-700 bg-blue-50 border-blue-200" : "text-neutral-600 bg-neutral-50 border-neutral-200"}`}
                        >
                          {margin.toFixed(0)}%
                        </span>
                      </td>

                      <td className="px-5 py-3">
                        <div className="flex flex-col items-center gap-1.5 min-w-[80px]">
                          <span
                            className={`text-[12px] font-semibold ${isOut ? "text-red-600" : isLow ? "text-amber-600" : "text-neutral-900"}`}
                          >
                            {prod.stock} units
                          </span>
                          <div className="w-16 bg-neutral-200 h-1 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-all duration-500 ${isOut ? "bg-red-500" : isLow ? "bg-amber-500" : "bg-emerald-500"}`}
                              style={{
                                width: `${Math.min((prod.stock / 200) * 100, 100)}%`,
                              }}
                            />
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-3 text-right">
                        <span className="text-[13px] font-semibold text-neutral-900 block">
                          {prod.sales30Days} sold
                        </span>
                        <span className="text-[11px] font-medium text-neutral-500 block mt-0.5">
                          ${prod.revenue30Days.toFixed(2)}
                        </span>
                      </td>

                      <td className="px-5 py-3 text-right">
                        <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                          <button
                            onClick={() => quickRestock(prod.id, 25)}
                            title="Restock +25 units"
                            className="p-1.5 rounded-md text-neutral-400 hover:text-neutral-900 hover:bg-neutral-100 cursor-pointer transition-colors"
                          >
                            <FaSyncAlt className="h-3.5 w-3.5" />
                          </button>
                          <button
                            onClick={() => handleOpenEdit(prod)}
                            title="Edit product"
                            className="p-1.5 rounded-md text-neutral-400 hover:text-neutral-900 hover:bg-neutral-100 cursor-pointer transition-colors"
                          >
                            <FaEdit className="h-3.5 w-3.5" />
                          </button>
                          <button
                            onClick={() => handleDelete(prod.id)}
                            title="Delete product"
                            className="p-1.5 rounded-md text-neutral-400 hover:text-red-600 hover:bg-red-50 cursor-pointer transition-colors"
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
      </div>

      <Modal
        isOpen={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        title="Add New Product Line"
      >
        <form onSubmit={handleAddSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="text-xs font-bold text-secondary-500 block mb-1">
                Product Title *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="e.g., AeroSound Elite Headset"
                className="w-full bg-secondary-50 border border-secondary-200 rounded-xl px-3 py-2 text-xs font-medium focus:outline-hidden focus:border-primary-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-secondary-500 block mb-1">
                SKU identifier *
              </label>
              <input
                type="text"
                required
                value={formData.sku}
                onChange={(e) =>
                  setFormData({ ...formData, sku: e.target.value })
                }
                className="w-full bg-secondary-50 border border-secondary-200 rounded-xl px-3 py-2 text-xs font-mono font-bold focus:outline-hidden focus:border-primary-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-secondary-500 block mb-1">
                Brand *
              </label>
              <input
                type="text"
                required
                value={formData.brand}
                onChange={(e) =>
                  setFormData({ ...formData, brand: e.target.value })
                }
                placeholder="AeroSound Pro"
                className="w-full bg-secondary-50 border border-secondary-200 rounded-xl px-3 py-2 text-xs font-medium focus:outline-hidden focus:border-primary-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-secondary-500 block mb-1">
                Product Category *
              </label>
              <select
                value={formData.category}
                onChange={(e) =>
                  setFormData({ ...formData, category: e.target.value })
                }
                className="w-full bg-secondary-50 border border-secondary-200 rounded-xl px-3 py-2 text-xs font-semibold focus:outline-hidden focus:border-primary-500"
              >
                {categories
                  .filter((c) => c !== "All")
                  .map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-secondary-500 block mb-1">
                Status State
              </label>
              <select
                value={formData.status}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    status: e.target.value as Product["status"],
                  })
                }
                className="w-full bg-secondary-50 border border-secondary-200 rounded-xl px-3 py-2 text-xs font-semibold focus:outline-hidden focus:border-primary-500"
              >
                <option value="active">Active</option>
                <option value="draft">Draft</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-secondary-500 block mb-1">
                Retail Price ($) *
              </label>
              <input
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
                className="w-full bg-secondary-50 border border-secondary-200 rounded-xl px-3 py-2 text-xs font-medium focus:outline-hidden focus:border-primary-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-secondary-500 block mb-1">
                COGS Cost ($) *
              </label>
              <input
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
                className="w-full bg-secondary-50 border border-secondary-200 rounded-xl px-3 py-2 text-xs font-medium focus:outline-hidden focus:border-primary-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-secondary-500 block mb-1">
                Initial Stock *
              </label>
              <input
                type="number"
                min="0"
                required
                value={formData.stock || 0}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    stock: parseInt(e.target.value) || 0,
                  })
                }
                className="w-full bg-secondary-50 border border-secondary-200 rounded-xl px-3 py-2 text-xs font-medium focus:outline-hidden focus:border-primary-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-secondary-500 block mb-1">
                Safety Limit Warning *
              </label>
              <input
                type="number"
                min="1"
                required
                value={formData.safetyStock || 10}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    safetyStock: parseInt(e.target.value) || 10,
                  })
                }
                className="w-full bg-secondary-50 border border-secondary-200 rounded-xl px-3 py-2 text-xs font-medium focus:outline-hidden focus:border-primary-500"
              />
            </div>

            <div className="col-span-2">
              <label className="text-xs font-bold text-secondary-500 block mb-1">
                Product Description
              </label>
              <textarea
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                placeholder="Enter detailed storefront listing copy..."
                rows={3}
                className="w-full bg-secondary-50 border border-secondary-200 rounded-xl px-3 py-2 text-xs font-medium focus:outline-hidden focus:border-primary-500"
              />
            </div>

            <div className="col-span-2">
              <label className="text-xs font-bold text-secondary-500 block mb-1">
                Product Image Link
              </label>
              <input
                type="url"
                value={formData.image}
                onChange={(e) =>
                  setFormData({ ...formData, image: e.target.value })
                }
                placeholder="https://images.unsplash.com/photo-..."
                className="w-full bg-secondary-50 border border-secondary-200 rounded-xl px-3 py-2 text-xs font-medium focus:outline-hidden focus:border-primary-500"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-neutral-100">
            <button
              type="button"
              onClick={() => setIsAddOpen(false)}
              className="text-xs font-bold text-secondary-500 hover:text-secondary-700 px-4 py-2 rounded-xl border border-secondary-200 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="text-xs font-bold text-white bg-primary-600 hover:bg-primary-700 px-4 py-2 rounded-xl cursor-pointer shadow-md shadow-primary-500/10 transition-all"
            >
              Confirm and Add
            </button>
          </div>
        </form>
      </Modal>

      <Modal
        isOpen={isEditOpen}
        onClose={() => setIsEditOpen(false)}
        title="Edit Product Specs"
      >
        <form onSubmit={handleEditSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="text-xs font-bold text-secondary-500 block mb-1">
                Product Title
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full bg-secondary-50 border border-secondary-200 rounded-xl px-3 py-2 text-xs font-medium focus:outline-hidden focus:border-primary-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-secondary-500 block mb-1">
                SKU identifier (read-only)
              </label>
              <input
                type="text"
                disabled
                value={formData.sku}
                className="w-full bg-secondary-100 border border-secondary-200 text-secondary-500 rounded-xl px-3 py-2 text-xs font-mono font-bold"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-secondary-500 block mb-1">
                Brand
              </label>
              <input
                type="text"
                required
                value={formData.brand}
                onChange={(e) =>
                  setFormData({ ...formData, brand: e.target.value })
                }
                className="w-full bg-secondary-50 border border-secondary-200 rounded-xl px-3 py-2 text-xs font-medium focus:outline-hidden focus:border-primary-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-secondary-500 block mb-1">
                Product Category
              </label>
              <select
                value={formData.category}
                onChange={(e) =>
                  setFormData({ ...formData, category: e.target.value })
                }
                className="w-full bg-secondary-50 border border-secondary-200 rounded-xl px-3 py-2 text-xs font-semibold focus:outline-hidden focus:border-primary-500"
              >
                {categories
                  .filter((c) => c !== "All")
                  .map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-secondary-500 block mb-1">
                Status State
              </label>
              <select
                value={formData.status}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    status: e.target.value as Product["status"],
                  })
                }
                className="w-full bg-secondary-50 border border-secondary-200 rounded-xl px-3 py-2 text-xs font-semibold focus:outline-hidden focus:border-primary-500"
              >
                <option value="active">Active</option>
                <option value="draft">Draft</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-secondary-500 block mb-1">
                Retail Price ($)
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                required
                value={formData.price}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    price: parseFloat(e.target.value) || 0,
                  })
                }
                className="w-full bg-secondary-50 border border-secondary-200 rounded-xl px-3 py-2 text-xs font-medium focus:outline-hidden focus:border-primary-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-secondary-500 block mb-1">
                COGS Cost ($)
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                required
                value={formData.cost}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    cost: parseFloat(e.target.value) || 0,
                  })
                }
                className="w-full bg-secondary-50 border border-secondary-200 rounded-xl px-3 py-2 text-xs font-medium focus:outline-hidden focus:border-primary-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-secondary-500 block mb-1">
                Adjust Stock
              </label>
              <input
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
                className="w-full bg-secondary-50 border border-secondary-200 rounded-xl px-3 py-2 text-xs font-medium focus:outline-hidden focus:border-primary-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-secondary-500 block mb-1">
                Safety Limit Warning
              </label>
              <input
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
                className="w-full bg-secondary-50 border border-secondary-200 rounded-xl px-3 py-2 text-xs font-medium focus:outline-hidden focus:border-primary-500"
              />
            </div>

            <div className="col-span-2">
              <label className="text-xs font-bold text-secondary-500 block mb-1">
                Product Description
              </label>
              <textarea
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                rows={3}
                className="w-full bg-secondary-50 border border-secondary-200 rounded-xl px-3 py-2 text-xs font-medium focus:outline-hidden focus:border-primary-500"
              />
            </div>

            <div className="col-span-2">
              <label className="text-xs font-bold text-secondary-500 block mb-1">
                Product Image Link
              </label>
              <input
                type="url"
                value={formData.image}
                onChange={(e) =>
                  setFormData({ ...formData, image: e.target.value })
                }
                className="w-full bg-secondary-50 border border-secondary-200 rounded-xl px-3 py-2 text-xs font-medium focus:outline-hidden focus:border-primary-500"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-neutral-100">
            <button
              type="button"
              onClick={() => setIsEditOpen(false)}
              className="text-xs font-bold text-secondary-500 hover:text-secondary-700 px-4 py-2 rounded-xl border border-secondary-200 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="text-xs font-bold text-white bg-primary-600 hover:bg-primary-700 px-4 py-2 rounded-xl cursor-pointer shadow-md shadow-primary-500/10 transition-all"
            >
              Save Specifications
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default InventoryList;
