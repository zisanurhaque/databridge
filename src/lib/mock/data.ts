import { Customer, DashboardAlert } from '../../types';
import { MOCK_PRODUCTS } from './products';
import { MOCK_ORDERS } from './orders';

export { MOCK_PRODUCTS, MOCK_ORDERS };

export const MOCK_CUSTOMERS: Customer[] = [
  {
    id: 'cust-1',
    name: 'Sarah Connor',
    email: 'sarah.c@cyberdyne.com',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80',
    totalSpent: 1250.00,
    ordersCount: 6,
    status: 'active',
    lastOrderDate: '2026-06-29T11:24:00Z'
  },
  {
    id: 'cust-2',
    name: 'Marcus Vance',
    email: 'marcus.vance@example.com',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80',
    totalSpent: 855.00,
    ordersCount: 4,
    status: 'active',
    lastOrderDate: '2026-06-28T16:45:00Z'
  },
  {
    id: 'cust-3',
    name: 'Helena Rostov',
    email: 'helena.r@example.com',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
    totalSpent: 2150.80,
    ordersCount: 11,
    status: 'active',
    lastOrderDate: '2026-06-28T09:12:00Z'
  },
  {
    id: 'cust-4',
    name: 'Devon Carter',
    email: 'devon.carter@example.com',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
    totalSpent: 649.00,
    ordersCount: 1,
    status: 'active',
    lastOrderDate: '2026-06-27T14:30:00Z'
  },
  {
    id: 'cust-5',
    name: 'Ami Tanaka',
    email: 'ami.tanaka@example.com',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80',
    totalSpent: 412.30,
    ordersCount: 3,
    status: 'active',
    lastOrderDate: '2026-06-26T18:05:00Z'
  }
];

export const MOCK_ALERTS: DashboardAlert[] = [
  {
    id: 'alert-1',
    message: 'Low stock warning: Chronos Active Smartwatch v3 has only 18 units remaining (Safety threshold: 25).',
    type: 'warning',
    timestamp: '2026-06-29T04:15:00Z',
    read: false,
    actionUrl: '#inventory'
  },
  {
    id: 'alert-2',
    message: 'Critical: FlexCore Seamless Leggings is completely out of stock!',
    type: 'error',
    timestamp: '2026-06-28T22:30:00Z',
    read: false,
    actionUrl: '#inventory'
  },
  {
    id: 'alert-3',
    message: 'ApexTrail Modular Backpack 55L is approaching safety stock level (4 remaining, threshold: 15).',
    type: 'warning',
    timestamp: '2026-06-28T14:00:00Z',
    read: true,
    actionUrl: '#inventory'
  },
  {
    id: 'alert-4',
    message: 'Success: Payment received and processed for order DB-2026-1001 ($189.99).',
    type: 'success',
    timestamp: '2026-06-29T11:24:00Z',
    read: false,
    actionUrl: '#orders'
  }
];

// Weekly sales data (for charts)
export const SALES_BY_DAY_MOCK = [
  { name: 'Mon', revenue: 4200, orders: 18, COGS: 1650 },
  { name: 'Tue', revenue: 5800, orders: 24, COGS: 2300 },
  { name: 'Wed', revenue: 4900, orders: 19, COGS: 1900 },
  { name: 'Thu', revenue: 7100, orders: 31, COGS: 2950 },
  { name: 'Fri', revenue: 8600, orders: 42, COGS: 3500 },
  { name: 'Sat', revenue: 10400, orders: 55, COGS: 4200 },
  { name: 'Sun', revenue: 9200, orders: 48, COGS: 3750 }
];

export const SALES_BY_CATEGORY_MOCK = [
  { name: 'Electronics', value: 49447.16, color: '#0ea5e9' },
  { name: 'Apparel', value: 23765.46, color: '#f43f5e' },
  { name: 'Home & Living', value: 25061.00, color: '#10b981' },
  { name: 'Outdoor', value: 12090.00, color: '#f59e0b' },
  { name: 'Beauty', value: 13950.00, color: '#a855f7' }
];

export const MONTHLY_TREND_MOCK = [
  { month: 'Jan', revenue: 38000, margin: 21000 },
  { month: 'Feb', revenue: 42000, margin: 23500 },
  { month: 'Mar', revenue: 51000, margin: 28000 },
  { month: 'Apr', revenue: 64000, margin: 35500 },
  { month: 'May', revenue: 78000, margin: 44000 },
  { month: 'Jun', revenue: 82500, margin: 46800 }
];
