export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: string;
  stock: number;
  createdAt: string;

  // Compatibility fields for the existing frontend UI
  sku: string;
  cost: number;
  safetyStock: number;
  status: 'active' | 'draft' | 'archived';
  image: string;
  brand: string;
  sales30Days: number;
  revenue30Days: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'customer';
}

export interface Order {
  id: string;
  userId: string;
  items: {
    productId: string;
    name: string;
    price: number;
    qty: number;

    // Compatibility fields
    quantity?: number;
    image?: string;
  }[];
  shippingAddress: {
    name: string;
    phone: string;
    address: string;
    city: string;

    // Compatibility fields
    street?: string;
    state?: string;
    zip?: string;
    country?: string;
  };
  paymentMethod: 'cod' | 'gateway';
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
  orderStatus: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  totalAmount: number;
  createdAt: string;

  // Compatibility fields for the existing frontend UI
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  orderDate: string;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
}

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  qty: number;
  imageUrl?: string;
}

export interface DashboardStats {
  totalProducts: number;
  totalOrders: number;
  totalRevenue: number;
  totalCustomers: number;
  salesByDay: {
    day: string;
    amount: number;
  }[];
  ordersByStatus: {
    status: string;
    count: number;
  }[];
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  avatar: string;
  totalSpent: number;
  ordersCount: number;
  status: 'active' | 'inactive';
  lastOrderDate: string;
}

export interface AnalyticsMetric {
  label: string;
  value: string | number;
  change: number; // percentage change, e.g., +12.5 or -3.2
  trend: 'up' | 'down' | 'neutral';
  type: 'currency' | 'number' | 'percentage';
}

export interface DashboardAlert {
  id: string;
  message: string;
  type: 'warning' | 'error' | 'success' | 'info';
  timestamp: string;
  read: boolean;
  actionUrl?: string;
}
