import { Order } from '../../types';

export const MOCK_ORDERS: Order[] = [
  {
    id: 'ord-1001',
    userId: 'user-cust-1',
    items: [
      {
        productId: 'prod-1',
        name: 'AeroSound Pro ANC Headphones',
        price: 189.99,
        qty: 1,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&auto=format&fit=crop&q=80'
      }
    ],
    shippingAddress: {
      name: 'Sarah Connor',
      phone: '+1 (555) 0199',
      address: '142 Maplewood Ave',
      city: 'Portland',
      street: '142 Maplewood Ave',
      state: 'OR',
      zip: '97205',
      country: 'United States'
    },
    paymentMethod: 'gateway',
    paymentStatus: 'paid',
    orderStatus: 'pending',
    status: 'pending',
    totalAmount: 189.99,
    createdAt: '2026-06-29T11:24:00Z',
    orderDate: '2026-06-29T11:24:00Z',
    orderNumber: 'DB-2026-1001',
    customerName: 'Sarah Connor',
    customerEmail: 'sarah.c@cyberdyne.com'
  },
  {
    id: 'ord-1002',
    userId: 'user-cust-2',
    items: [
      {
        productId: 'prod-7',
        name: 'ApexTrail Modular Backpack 55L',
        price: 175.00,
        qty: 2,
        quantity: 2,
        image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&auto=format&fit=crop&q=80'
      },
      {
        productId: 'prod-8',
        name: 'GlowHydra Serum Concentrate',
        price: 45.00,
        qty: 1,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1608248597481-496100c80836?w=400&auto=format&fit=crop&q=80'
      }
    ],
    shippingAddress: {
      name: 'Bruce Wayne',
      phone: '+1 (555) 1939',
      address: '1007 Mountain Drive',
      city: 'Gotham',
      street: '1007 Mountain Drive',
      state: 'NJ',
      zip: '07001',
      country: 'United States'
    },
    paymentMethod: 'gateway',
    paymentStatus: 'paid',
    orderStatus: 'processing',
    status: 'processing',
    totalAmount: 395.00,
    createdAt: '2026-06-28T16:45:00Z',
    orderDate: '2026-06-28T16:45:00Z',
    orderNumber: 'DB-2026-1002',
    customerName: 'Bruce Wayne',
    customerEmail: 'bruce@waynecorp.com'
  },
  {
    id: 'ord-1003',
    userId: 'user-cust-3',
    items: [
      {
        productId: 'prod-3',
        name: 'VaporDry Ultra Run Hoodie',
        price: 79.50,
        qty: 1,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&auto=format&fit=crop&q=80'
      },
      {
        productId: 'prod-12',
        name: 'ZenPro Cork Yoga Mat',
        price: 85.00,
        qty: 1,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&auto=format&fit=crop&q=80'
      }
    ],
    shippingAddress: {
      name: 'Peter Parker',
      phone: '+1 (555) 0162',
      address: '20 Ingram St',
      city: 'Queens',
      street: '20 Ingram St',
      state: 'NY',
      zip: '11375',
      country: 'United States'
    },
    paymentMethod: 'cod',
    paymentStatus: 'pending',
    orderStatus: 'shipped',
    status: 'shipped',
    totalAmount: 164.50,
    createdAt: '2026-06-28T09:12:00Z',
    orderDate: '2026-06-28T09:12:00Z',
    orderNumber: 'DB-2026-1003',
    customerName: 'Peter Parker',
    customerEmail: 'peter.parker@dailybugle.com'
  },
  {
    id: 'ord-1004',
    userId: 'user-cust-4',
    items: [
      {
        productId: 'prod-5',
        name: 'EmberGlow Smart Espresso Machine',
        price: 649.00,
        qty: 1,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=400&auto=format&fit=crop&q=80'
      }
    ],
    shippingAddress: {
      name: 'Selina Kyle',
      phone: '+1 (555) 0177',
      address: '447 East 52nd St',
      city: 'New York',
      street: '447 East 52nd St',
      state: 'NY',
      zip: '10022',
      country: 'United States'
    },
    paymentMethod: 'gateway',
    paymentStatus: 'paid',
    orderStatus: 'delivered',
    status: 'delivered',
    totalAmount: 649.00,
    createdAt: '2026-06-27T14:30:00Z',
    orderDate: '2026-06-27T14:30:00Z',
    orderNumber: 'DB-2026-1004',
    customerName: 'Selina Kyle',
    customerEmail: 'selina@gotham.org'
  },
  {
    id: 'ord-1005',
    userId: 'user-cust-1',
    items: [
      {
        productId: 'prod-8',
        name: 'GlowHydra Serum Concentrate',
        price: 45.00,
        qty: 3,
        quantity: 3,
        image: 'https://images.unsplash.com/photo-1608248597481-496100c80836?w=400&auto=format&fit=crop&q=80'
      },
      {
        productId: 'prod-14',
        name: 'HydraClean Foaming Cleanser',
        price: 28.00,
        qty: 2,
        quantity: 2,
        image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&auto=format&fit=crop&q=80'
      }
    ],
    shippingAddress: {
      name: 'Sarah Connor',
      phone: '+1 (555) 0199',
      address: '142 Maplewood Ave',
      city: 'Portland',
      street: '142 Maplewood Ave',
      state: 'OR',
      zip: '97205',
      country: 'United States'
    },
    paymentMethod: 'gateway',
    paymentStatus: 'paid',
    orderStatus: 'delivered',
    status: 'delivered',
    totalAmount: 191.00,
    createdAt: '2026-06-26T10:15:00Z',
    orderDate: '2026-06-26T10:15:00Z',
    orderNumber: 'DB-2026-1005',
    customerName: 'Sarah Connor',
    customerEmail: 'sarah.c@cyberdyne.com'
  },
  {
    id: 'ord-1006',
    userId: 'user-cust-2',
    items: [
      {
        productId: 'prod-11',
        name: 'ApexGrip Adjustable Dumbbells',
        price: 249.99,
        qty: 1,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1638536532686-d610adfc8e5c?w=400&auto=format&fit=crop&q=80'
      }
    ],
    shippingAddress: {
      name: 'Bruce Wayne',
      phone: '+1 (555) 1939',
      address: '1007 Mountain Drive',
      city: 'Gotham',
      street: '1007 Mountain Drive',
      state: 'NJ',
      zip: '07001',
      country: 'United States'
    },
    paymentMethod: 'gateway',
    paymentStatus: 'paid',
    orderStatus: 'delivered',
    status: 'delivered',
    totalAmount: 249.99,
    createdAt: '2026-06-25T17:20:00Z',
    orderDate: '2026-06-25T17:20:00Z',
    orderNumber: 'DB-2026-1006',
    customerName: 'Bruce Wayne',
    customerEmail: 'bruce@waynecorp.com'
  },
  {
    id: 'ord-1007',
    userId: 'user-cust-3',
    items: [
      {
        productId: 'prod-6',
        name: 'ThermaCore Weighted Blanket',
        price: 120.00,
        qty: 1,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1580301762395-21ce84d00bc6?w=400&auto=format&fit=crop&q=80'
      },
      {
        productId: 'prod-13',
        name: 'NovaCharge Magnetic 3-in-1',
        price: 110.00,
        qty: 1,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1622445262465-2481c4574875?w=400&auto=format&fit=crop&q=80'
      }
    ],
    shippingAddress: {
      name: 'Peter Parker',
      phone: '+1 (555) 0162',
      address: '20 Ingram St',
      city: 'Queens',
      street: '20 Ingram St',
      state: 'NY',
      zip: '11375',
      country: 'United States'
    },
    paymentMethod: 'cod',
    paymentStatus: 'pending',
    orderStatus: 'cancelled',
    status: 'cancelled',
    totalAmount: 230.00,
    createdAt: '2026-06-24T11:05:00Z',
    orderDate: '2026-06-24T11:05:00Z',
    orderNumber: 'DB-2026-1007',
    customerName: 'Peter Parker',
    customerEmail: 'peter.parker@dailybugle.com'
  },
  {
    id: 'ord-1008',
    userId: 'user-cust-1',
    items: [
      {
        productId: 'prod-2',
        name: 'Chronos Active Smartwatch v3',
        price: 299.00,
        qty: 1,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&auto=format&fit=crop&q=80'
      }
    ],
    shippingAddress: {
      name: 'Sarah Connor',
      phone: '+1 (555) 0199',
      address: '142 Maplewood Ave',
      city: 'Portland',
      street: '142 Maplewood Ave',
      state: 'OR',
      zip: '97205',
      country: 'United States'
    },
    paymentMethod: 'gateway',
    paymentStatus: 'paid',
    orderStatus: 'delivered',
    status: 'delivered',
    totalAmount: 299.00,
    createdAt: '2026-06-23T15:45:00Z',
    orderDate: '2026-06-23T15:45:00Z',
    orderNumber: 'DB-2026-1008',
    customerName: 'Sarah Connor',
    customerEmail: 'sarah.c@cyberdyne.com'
  },
  {
    id: 'ord-1009',
    userId: 'user-cust-4',
    items: [
      {
        productId: 'prod-15',
        name: 'TerraDome 3-Person Tent',
        price: 240.00,
        qty: 1,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=400&auto=format&fit=crop&q=80'
      }
    ],
    shippingAddress: {
      name: 'Selina Kyle',
      phone: '+1 (555) 0177',
      address: '447 East 52nd St',
      city: 'New York',
      street: '447 East 52nd St',
      state: 'NY',
      zip: '10022',
      country: 'United States'
    },
    paymentMethod: 'gateway',
    paymentStatus: 'paid',
    orderStatus: 'delivered',
    status: 'delivered',
    totalAmount: 240.00,
    createdAt: '2026-06-22T09:00:00Z',
    orderDate: '2026-06-22T09:00:00Z',
    orderNumber: 'DB-2026-1009',
    customerName: 'Selina Kyle',
    customerEmail: 'selina@gotham.org'
  },
  {
    id: 'ord-1010',
    userId: 'user-cust-2',
    items: [
      {
        productId: 'prod-10',
        name: 'Lumina Ring Chandelier',
        price: 340.00,
        qty: 1,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=400&auto=format&fit=crop&q=80'
      }
    ],
    shippingAddress: {
      name: 'Bruce Wayne',
      phone: '+1 (555) 1939',
      address: '1007 Mountain Drive',
      city: 'Gotham',
      street: '1007 Mountain Drive',
      state: 'NJ',
      zip: '07001',
      country: 'United States'
    },
    paymentMethod: 'gateway',
    paymentStatus: 'paid',
    orderStatus: 'delivered',
    status: 'delivered',
    totalAmount: 340.00,
    createdAt: '2026-06-21T14:10:00Z',
    orderDate: '2026-06-21T14:10:00Z',
    orderNumber: 'DB-2026-1010',
    customerName: 'Bruce Wayne',
    customerEmail: 'bruce@waynecorp.com'
  }
];
