import { useAppState } from '../context/AppStateContext';

export function useMetrics() {
  const { products, orders, alerts } = useAppState();

  // 1. Total revenue (sum of delivered + processing + pending orders totalAmount)
  const activeOrders = orders.filter(o => o.status !== 'cancelled');
  const totalRevenue = activeOrders.reduce((sum, o) => sum + o.totalAmount, 0);

  // 2. Total Cost of Goods Sold (COGS) & Profit Margin
  // Calculate based on orders items
  let totalCOGS = 0;
  activeOrders.forEach(order => {
    order.items.forEach(item => {
      const product = products.find(p => p.id === item.productId);
      if (product) {
        totalCOGS += (product.cost || 0) * (item.quantity || item.qty);
      } else {
        // Fallback if product no longer exists
        totalCOGS += (item.price * 0.4) * (item.quantity || item.qty);
      }
    });
  });

  const grossProfit = totalRevenue - totalCOGS;
  const marginPercentage = totalRevenue > 0 ? (grossProfit / totalRevenue) * 100 : 0;

  // 3. Stock metrics
  const totalStockVolume = products.reduce((sum, p) => sum + p.stock, 0);
  const lowStockCount = products.filter(p => p.stock > 0 && p.stock <= (p.safetyStock || 25) && p.status === 'active').length;
  const outOfStockCount = products.filter(p => p.stock === 0 && p.status === 'active').length;
  
  // 4. Order statuses
  const pendingOrdersCount = orders.filter(o => o.status === 'pending').length;
  const activeProcessingCount = orders.filter(o => o.status === 'processing' || o.status === 'shipped').length;

  return {
    totalRevenue,
    totalCOGS,
    grossProfit,
    marginPercentage,
    totalStockVolume,
    lowStockCount,
    outOfStockCount,
    pendingOrdersCount,
    activeProcessingCount,
    totalSKUs: products.length,
    activeAlertsCount: alerts.filter(a => !a.read).length
  };
}
