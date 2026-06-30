import { usePathname, useRouter } from "next/navigation";
import React, {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import { MOCK_ALERTS, MOCK_CUSTOMERS } from "../lib/mock/data";
import { Customer, DashboardAlert, Order, Product } from "../types";

interface AppStateContextType {
  products: Product[];
  orders: Order[];
  customers: Customer[];
  alerts: DashboardAlert[];
  activeTab: string;
  setActiveTab: (tab: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  unreadAlertCount: number;
  markAlertAsRead: (id: string) => void;
  markAllAlertsAsRead: () => void;
  addProduct: (
    product: Omit<Product, "id" | "sales30Days" | "revenue30Days">,
  ) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;
  updateOrderStatus: (orderId: string, status: Order["status"]) => void;
  quickRestock: (productId: string, quantity: number) => void;
  loading: boolean;
  refreshData: () => Promise<void>;
  selectedProductId: string | null;
  setSelectedProductId: (id: string | null) => void;
  selectedOrderId: string | null;
  setSelectedOrderId: (id: string | null) => void;
  cart: { productId: string; qty: number }[];
  addToCart: (productId: string) => void;
  updateCartQty: (productId: string, change: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  checkoutOrder: (shippingAddress?: {
    name: string;
    phone: string;
    address: string;
    city: string;
  }) => Promise<Order | null>;
}

const AppStateContext = createContext<AppStateContextType | undefined>(
  undefined,
);

export const AppStateProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const router = useRouter();
  const pathname = usePathname();

  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const [customers, setCustomers] = useState<Customer[]>(() => {
    if (typeof window !== "undefined") {
      const local = localStorage.getItem("db_customers");
      return local ? JSON.parse(local) : MOCK_CUSTOMERS;
    }
    return MOCK_CUSTOMERS;
  });

  const [alerts, setAlerts] = useState<DashboardAlert[]>(() => {
    if (typeof window !== "undefined") {
      const local = localStorage.getItem("db_alerts");
      return local ? JSON.parse(local) : MOCK_ALERTS;
    }
    return MOCK_ALERTS;
  });

  // Map pathnames to tab names
  const getTabFromPath = (path: string): string => {
    if (path === "/") return "home";
    if (path === "/shop") return "shop";
    if (path.startsWith("/shop/")) return "product-detail";
    if (path === "/cart") return "cart";
    if (path === "/checkout") return "checkout";
    if (path === "/login") return "login";
    if (path === "/register") return "register";
    if (path === "/orders") return "order-history";
    if (path.startsWith("/order-confirmation/")) return "order-confirmation";
    if (path === "/dashboard") return "dashboard";
    if (path === "/inventory") return "inventory";
    if (path === "/orders") return "orders";
    if (path === "/analytics") return "analytics";
    if (path === "/customers") return "customers";
    return "home";
  };

  const [activeTab, setActiveTabState] = useState<string>(() =>
    getTabFromPath(pathname),
  );
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedProductId, setSelectedProductId] = useState<string | null>(
    null,
  );
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);

  // Sync activeTab with pathname changes
  useEffect(() => {
    setActiveTabState(getTabFromPath(pathname));
  }, [pathname]);

  // Set activeTab and navigate
  const setActiveTab = (tab: string) => {
    setActiveTabState(tab);
    let path = "/";
    switch (tab) {
      case "home":
        path = "/";
        break;
      case "shop":
        path = "/shop";
        break;
      case "cart":
        path = "/cart";
        break;
      case "checkout":
        path = "/checkout";
        break;
      case "login":
        path = "/login";
        break;
      case "register":
        path = "/register";
        break;
      case "order-history":
        path = "/orders";
        break;
      case "dashboard":
        path = "/dashboard";
        break;
      case "inventory":
        path = "/inventory";
        break;
      case "orders":
        path = "/orders";
        break;
      case "analytics":
        path = "/analytics";
        break;
      case "customers":
        path = "/customers";
        break;
      case "product-detail":
        if (selectedProductId) {
          path = `/shop/${selectedProductId}`;
        }
        break;
      case "order-confirmation":
        if (selectedOrderId) {
          path = `/order-confirmation/${selectedOrderId}`;
        }
        break;
      default:
        path = "/";
    }
    if (path !== pathname) {
      router.push(path);
    }
  };

  // Shopping cart persistent client state
  const [cart, setCart] = useState<{ productId: string; qty: number }[]>(() => {
    if (typeof window !== "undefined") {
      const local = localStorage.getItem("db_cart");
      return local ? JSON.parse(local) : [];
    }
    return [];
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("db_cart", JSON.stringify(cart));
    }
  }, [cart]);

  // Fetch initial products and orders from API
  const refreshData = async () => {
    try {
      setLoading(true);
      const [prodRes, orderRes] = await Promise.all([
        fetch("/api/products"),
        fetch("/api/orders"),
      ]);

      if (prodRes.ok) {
        const prodData = await prodRes.json();
        setProducts(prodData);
      }
      if (orderRes.ok) {
        const orderData = await orderRes.json();
        setOrders(orderData);
      }
    } catch (err) {
      console.error("Failed to sync state with backend APIs:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshData();
  }, []);

  // Persist alerts & customers in local storage
  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("db_customers", JSON.stringify(customers));
    }
  }, [customers]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("db_alerts", JSON.stringify(alerts));
    }
  }, [alerts]);

  const unreadAlertCount = alerts.filter((a) => !a.read).length;

  const markAlertAsRead = (id: string) => {
    setAlerts((prev) =>
      prev.map((a) => (a.id === id ? { ...a, read: true } : a)),
    );
  };

  const markAllAlertsAsRead = () => {
    setAlerts((prev) => prev.map((a) => ({ ...a, read: true })));
  };

  const addProduct = async (
    newProdData: Omit<Product, "id" | "sales30Days" | "revenue30Days">,
  ) => {
    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newProdData),
      });

      if (res.ok) {
        const createdProd = await res.json();
        setProducts((prev) => [createdProd, ...prev]);

        // Push system alert of new product creation
        const newAlert: DashboardAlert = {
          id: `alert-${Date.now()}`,
          message: `System: Product '${createdProd.name}' added with SKU: ${createdProd.sku || "N/A"}. Ready for store syndication.`,
          type: "info",
          timestamp: new Date().toISOString(),
          read: false,
          actionUrl: "#inventory",
        };
        setAlerts((prev) => [newAlert, ...prev]);
      } else {
        console.error("Failed to add product on server");
      }
    } catch (err) {
      console.error("Network error adding product:", err);
    }
  };

  const updateProduct = async (updatedProd: Product) => {
    try {
      const res = await fetch(`/api/products/${updatedProd.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedProd),
      });

      if (res.ok) {
        const savedProd = await res.json();
        setProducts((prev) =>
          prev.map((p) => (p.id === savedProd.id ? savedProd : p)),
        );

        // Monitor safety stock levels dynamically
        const safetyThreshold = savedProd.safetyStock || 25;
        if (savedProd.stock <= safetyThreshold && savedProd.stock > 0) {
          const existingWarning = alerts.find(
            (a) => a.message.includes(savedProd.name) && !a.read,
          );
          if (!existingWarning) {
            const newAlert: DashboardAlert = {
              id: `alert-${Date.now()}`,
              message: `Low stock alert: ${savedProd.name} is down to ${savedProd.stock} units. (Safety threshold: ${safetyThreshold})`,
              type: "warning",
              timestamp: new Date().toISOString(),
              read: false,
              actionUrl: "#inventory",
            };
            setAlerts((prev) => [newAlert, ...prev]);
          }
        } else if (savedProd.stock === 0) {
          const newAlert: DashboardAlert = {
            id: `alert-${Date.now()}`,
            message: `Stock Depleted: ${savedProd.name} is completely out of stock!`,
            type: "error",
            timestamp: new Date().toISOString(),
            read: false,
            actionUrl: "#inventory",
          };
          setAlerts((prev) => [newAlert, ...prev]);
        }
      } else {
        console.error("Failed to update product on server");
      }
    } catch (err) {
      console.error("Network error updating product:", err);
    }
  };

  const deleteProduct = async (id: string) => {
    try {
      const prodToDelete = products.find((p) => p.id === id);
      const res = await fetch(`/api/products/${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        setProducts((prev) => prev.filter((p) => p.id !== id));

        if (prodToDelete) {
          const newAlert: DashboardAlert = {
            id: `alert-${Date.now()}`,
            message: `Inventory Update: Product '${prodToDelete.name}' was successfully de-listed from active channel catalog.`,
            type: "info",
            timestamp: new Date().toISOString(),
            read: false,
          };
          setAlerts((prev) => [newAlert, ...prev]);
        }
      } else {
        console.error("Failed to delete product on server");
      }
    } catch (err) {
      console.error("Network error deleting product:", err);
    }
  };

  const updateOrderStatus = async (
    orderId: string,
    status: Order["status"],
  ) => {
    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderStatus: status }),
      });

      if (res.ok) {
        const savedOrder = await res.json();
        setOrders((prev) =>
          prev.map((o) => (o.id === savedOrder.id ? savedOrder : o)),
        );

        const newAlert: DashboardAlert = {
          id: `alert-${Date.now()}`,
          message: `Order Sync: Order #${savedOrder.orderNumber || savedOrder.id} status changed to '${status}'.`,
          type:
            status === "cancelled"
              ? "error"
              : status === "delivered"
                ? "success"
                : "info",
          timestamp: new Date().toISOString(),
          read: false,
          actionUrl: "#orders",
        };
        setAlerts((prev) => [newAlert, ...prev]);
      } else {
        console.error("Failed to update order status on server");
      }
    } catch (err) {
      console.error("Network error updating order status:", err);
    }
  };

  const quickRestock = async (productId: string, quantity: number) => {
    try {
      const prod = products.find((p) => p.id === productId);
      if (prod) {
        const newStock = prod.stock + quantity;
        const res = await fetch(`/api/products/${productId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...prod, stock: newStock }),
        });

        if (res.ok) {
          const savedProd = await res.json();
          setProducts((prev) =>
            prev.map((p) => (p.id === savedProd.id ? savedProd : p)),
          );

          const newAlert: DashboardAlert = {
            id: `alert-${Date.now()}`,
            message: `Restock completed: Added +${quantity} units to '${savedProd.name}'. New stock level: ${savedProd.stock}.`,
            type: "success",
            timestamp: new Date().toISOString(),
            read: false,
            actionUrl: "#inventory",
          };
          setAlerts((prev) => [newAlert, ...prev]);
        } else {
          console.error("Failed to quick restock product on server");
        }
      }
    } catch (err) {
      console.error("Network error quick restocking product:", err);
    }
  };

  const addToCart = (productId: string) => {
    const product = products.find((p) => p.id === productId);
    if (!product) return;
    if (product.stock <= 0) return;

    setCart((prev) => {
      const existing = prev.find((item) => item.productId === productId);
      if (existing) {
        if (existing.qty >= product.stock) {
          return prev;
        }
        return prev.map((item) =>
          item.productId === productId ? { ...item, qty: item.qty + 1 } : item,
        );
      }
      return [...prev, { productId, qty: 1 }];
    });
  };

  const updateCartQty = (productId: string, change: number) => {
    const product = products.find((p) => p.id === productId);
    if (!product) return;

    setCart((prev) => {
      return prev
        .map((item) => {
          if (item.productId === productId) {
            const newQty = item.qty + change;
            if (newQty <= 0) return null;
            if (newQty > product.stock) {
              return item;
            }
            return { ...item, qty: newQty };
          }
          return item;
        })
        .filter(
          (item): item is { productId: string; qty: number } => item !== null,
        );
    });
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.productId !== productId));
  };

  const clearCart = () => {
    setCart([]);
  };

  const checkoutOrder = async (shippingAddress?: {
    name: string;
    phone: string;
    address: string;
    city: string;
  }) => {
    if (cart.length === 0) return null;

    const orderItems = cart.map((item) => {
      const product = products.find((p) => p.id === item.productId);
      return {
        productId: item.productId,
        name: product?.name || "Product",
        price: product?.price || 0,
        qty: item.qty,
        image: product?.imageUrl || product?.image,
      };
    });

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: orderItems,
          shippingAddress: shippingAddress || {
            name: "Sarah Connor",
            phone: "+1 (555) 4321",
            address: "456 Cyberdyne Blvd",
            city: "Los Angeles",
          },
          paymentMethod: "gateway",
          paymentStatus: "paid",
          orderStatus: "pending",
        }),
      });

      if (res.ok) {
        const createdOrder = await res.json();
        setCart([]); // Clear cart upon successful order

        // Refresh product stock levels and orders list
        await refreshData();

        // Push dynamic system alert
        const newAlert: DashboardAlert = {
          id: `alert-${Date.now()}`,
          message: `Storefront: New order #${createdOrder.orderNumber || createdOrder.id} placed for $${createdOrder.totalAmount.toFixed(2)}.`,
          type: "success",
          timestamp: new Date().toISOString(),
          read: false,
          actionUrl: "#orders",
        };
        setAlerts((prev) => [newAlert, ...prev]);

        return createdOrder;
      }
    } catch (err) {
      console.error("Checkout failed:", err);
    }
    return null;
  };

  return (
    <AppStateContext.Provider
      value={{
        products,
        orders,
        customers,
        alerts,
        activeTab,
        setActiveTab,
        searchQuery,
        setSearchQuery,
        unreadAlertCount,
        markAlertAsRead,
        markAllAlertsAsRead,
        addProduct,
        updateProduct,
        deleteProduct,
        updateOrderStatus,
        quickRestock,
        loading,
        refreshData,
        selectedProductId,
        setSelectedProductId,
        selectedOrderId,
        setSelectedOrderId,
        cart,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        checkoutOrder,
      }}
    >
      {children}
    </AppStateContext.Provider>
  );
};

export const useAppState = () => {
  const context = useContext(AppStateContext);
  if (context === undefined) {
    throw new Error("useAppState must be used within an AppStateProvider");
  }
  return context;
};
