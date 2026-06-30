import { NextRequest, NextResponse } from 'next/server';
import { db } from '../../../../lib/mock/db';
import { DashboardStats } from '../../../../types';

// GET /api/dashboard/stats
export async function GET() {
  try {
    const products = db.getProducts();
    const orders = db.getOrders();
    const users = db.getUsers();

    const totalProducts = products.length;
    const totalOrders = orders.length;

    // Revenue is calculated from all paid or non-cancelled orders
    const totalRevenue = orders
      .filter(o => o.orderStatus !== 'cancelled')
      .reduce((sum, o) => sum + o.totalAmount, 0);

    // Total customers count
    const totalCustomers = users.filter(u => u.role === 'customer').length;

    // Compute sales by day for the last 7 days dynamically
    const salesByDayMap: Record<string, number> = {};
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    // Initialize last 7 days with 0
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dayName = dayNames[date.getDay()];
      salesByDayMap[dayName] = 0;
    }

    // Aggregate order amounts by day
    orders.forEach(o => {
      if (o.orderStatus !== 'cancelled') {
        const date = new Date(o.createdAt);
        const dayName = dayNames[date.getDay()];
        if (salesByDayMap[dayName] !== undefined) {
          salesByDayMap[dayName] += o.totalAmount;
        }
      }
    });

    const salesByDay = Object.keys(salesByDayMap).map(day => ({
      day,
      amount: Number(salesByDayMap[day].toFixed(2))
    }));

    // Compute orders by status
    const statusCounts: Record<string, number> = {
      pending: 0,
      processing: 0,
      shipped: 0,
      delivered: 0,
      cancelled: 0
    };

    orders.forEach(o => {
      const status = o.orderStatus || o.status || 'pending';
      if (statusCounts[status] !== undefined) {
        statusCounts[status]++;
      }
    });

    const ordersByStatus = Object.keys(statusCounts).map(status => ({
      status,
      count: statusCounts[status]
    }));

    // Compute revenue by category dynamically
    const categoryRevenueMap: Record<string, number> = {};
    orders.forEach(o => {
      if (o.orderStatus !== 'cancelled') {
        o.items.forEach(item => {
          const product = products.find(p => p.id === item.productId);
          const category = product?.category || 'Electronics';
          if (categoryRevenueMap[category] !== undefined) {
            categoryRevenueMap[category] += item.price * item.qty;
          } else {
            categoryRevenueMap[category] = item.price * item.qty;
          }
        });
      }
    });

    // Assign beautiful colors to categories
    const categoryColors: Record<string, string> = {
      Electronics: '#0ea5e9',
      Apparel: '#f43f5e',
      'Home & Living': '#10b981',
      Outdoor: '#f59e0b',
      Outdoors: '#f59e0b',
      Beauty: '#a855f7',
      Skincare: '#ec4899',
      Fitness: '#14b8a6',
      Default: '#6366f1'
    };

    const salesByCategory = Object.keys(categoryRevenueMap).map(category => ({
      name: category,
      value: Number(categoryRevenueMap[category].toFixed(2)),
      color: categoryColors[category] || categoryColors.Default
    }));

    const stats: any = {
      totalProducts,
      totalOrders,
      totalRevenue: Number(totalRevenue.toFixed(2)),
      totalCustomers,
      salesByDay,
      ordersByStatus,
      salesByCategory
    };

    return NextResponse.json(stats);
  } catch (error) {
    console.error('Error fetching dashboard stats:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
