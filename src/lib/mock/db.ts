import { Product, Order, User } from '../../types';
import { MOCK_PRODUCTS } from './products';
import { MOCK_ORDERS } from './orders';
import { MOCK_USERS } from './users';

// In-memory session arrays. These will reset on server restart, which is expected at this stage.
export let productsDb: Product[] = [...MOCK_PRODUCTS];
export let ordersDb: Order[] = [...MOCK_ORDERS];
export const usersDb: User[] = [...MOCK_USERS];

export const db = {
  getProducts: () => productsDb,
  getProductById: (id: string) => productsDb.find(p => p.id === id),
  addProduct: (product: Product) => {
    productsDb = [product, ...productsDb];
    return product;
  },
  updateProduct: (id: string, updated: Partial<Product>) => {
    productsDb = productsDb.map(p => p.id === id ? { ...p, ...updated } : p);
    return productsDb.find(p => p.id === id);
  },
  deleteProduct: (id: string) => {
    const originalLength = productsDb.length;
    productsDb = productsDb.filter(p => p.id !== id);
    return productsDb.length < originalLength;
  },

  getOrders: () => ordersDb,
  getOrderById: (id: string) => ordersDb.find(o => o.id === id),
  addOrder: (order: Order) => {
    ordersDb = [order, ...ordersDb];
    return order;
  },
  updateOrderStatus: (id: string, orderStatus: Order['orderStatus']) => {
    ordersDb = ordersDb.map(o => {
      if (o.id === id) {
        return { 
          ...o, 
          orderStatus,
          status: orderStatus // keep compatibility status field synced
        };
      }
      return o;
    });
    return ordersDb.find(o => o.id === id);
  },

  getUsers: () => usersDb,
  getUserById: (id: string) => usersDb.find(u => u.id === id),
};
