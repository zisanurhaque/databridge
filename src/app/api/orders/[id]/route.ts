import { NextRequest, NextResponse } from 'next/server';
import { db } from '../../../../lib/mock/db';
import { Order } from '../../../../types';

// GET /api/orders/:id
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const order = db.getOrderById(id);
    if (!order) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 });
    }
    return NextResponse.json(order);
  } catch (error) {
    console.error('Error fetching order:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// PATCH /api/orders/:id
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const order = db.getOrderById(id);
    if (!order) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 });
    }

    const body = await request.json();
    const updates: Partial<Order> = {};

    if (body.orderStatus !== undefined) {
      updates.orderStatus = body.orderStatus;
      updates.status = body.orderStatus; // Sync compatibility status field
    }
    if (body.status !== undefined) {
      updates.orderStatus = body.status;
      updates.status = body.status; // Sync both fields
    }
    if (body.paymentStatus !== undefined) {
      updates.paymentStatus = body.paymentStatus;
    }
    if (body.paymentMethod !== undefined) {
      updates.paymentMethod = body.paymentMethod;
    }

    const updatedOrder = db.updateOrderStatus(id, updates.orderStatus || order.orderStatus);
    if (updatedOrder && updates.paymentStatus !== undefined) {
      updatedOrder.paymentStatus = updates.paymentStatus;
    }

    return NextResponse.json(updatedOrder);
  } catch (error) {
    console.error('Error updating order:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
