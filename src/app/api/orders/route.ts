import { NextRequest, NextResponse } from 'next/server';
import { db } from '../../../lib/mock/db';
import { Order } from '../../../types';

// GET /api/orders
export async function GET() {
  try {
    const orders = db.getOrders();
    return NextResponse.json(orders);
  } catch (error) {
    console.error('Error fetching orders:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// POST /api/orders
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body.items || !Array.isArray(body.items)) {
      return NextResponse.json({ error: 'Order items are required and must be an array' }, { status: 400 });
    }

    const orderItems = body.items.map((item: any) => ({
      productId: item.productId,
      name: item.name || 'Product',
      price: Number(item.price) || 0,
      qty: Number(item.qty || item.quantity) || 1,

      // Compatibility fields
      quantity: Number(item.qty || item.quantity) || 1,
      image: item.image || item.imageUrl || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400'
    }));

    const totalAmount = orderItems.reduce((sum: number, item: any) => sum + (item.price * item.qty), 0);

    const newOrder: Order = {
      id: body.id || `ord-${Date.now()}`,
      userId: body.userId || 'user-cust-1', // Default to first customer Sarah Connor
      items: orderItems,
      shippingAddress: {
        name: body.shippingAddress?.name || 'Jane Doe',
        phone: body.shippingAddress?.phone || '+1 (555) 0100',
        address: body.shippingAddress?.address || '123 Main St',
        city: body.shippingAddress?.city || 'Springfield',

        // Compatibility fields
        street: body.shippingAddress?.address || body.shippingAddress?.street || '123 Main St',
        state: body.shippingAddress?.state || 'IL',
        zip: body.shippingAddress?.zip || '62701',
        country: body.shippingAddress?.country || 'United States'
      },
      paymentMethod: body.paymentMethod || 'gateway',
      paymentStatus: body.paymentStatus || 'pending',
      orderStatus: body.orderStatus || 'pending',
      totalAmount: Number(totalAmount.toFixed(2)),
      createdAt: new Date().toISOString(),

      // Compatibility fields
      status: body.orderStatus || 'pending',
      orderDate: new Date().toISOString(),
      orderNumber: `DB-2026-${Math.floor(Math.random() * 9000) + 1000}`,
      customerName: body.shippingAddress?.name || body.customerName || 'Jane Doe',
      customerEmail: body.customerEmail || 'jane.doe@example.com'
    };

    db.addOrder(newOrder);

    // Update product stock levels based on purchases
    orderItems.forEach((item: any) => {
      const product = db.getProductById(item.productId);
      if (product) {
        const newStock = Math.max(0, product.stock - item.qty);
        db.updateProduct(item.productId, { stock: newStock });
      }
    });

    return NextResponse.json(newOrder, { status: 201 });
  } catch (error) {
    console.error('Error creating order:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
