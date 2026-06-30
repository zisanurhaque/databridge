import { NextRequest, NextResponse } from 'next/server';
import { db } from '../../../lib/mock/db';
import { Product } from '../../../types';

// GET /api/products
export async function GET() {
  try {
    const products = db.getProducts();
    return NextResponse.json(products);
  } catch (error) {
    console.error('Error fetching products:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// POST /api/products
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const newProduct: Product = {
      id: `prod-${Date.now()}`,
      name: body.name || 'Unnamed Product',
      description: body.description || '',
      price: Number(body.price) || 0,
      imageUrl: body.imageUrl || body.image || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
      image: body.imageUrl || body.image || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
      category: body.category || 'Electronics',
      stock: Number(body.stock) || 0,
      createdAt: new Date().toISOString(),

      // Compatibility fields
      sku: body.sku || `DB-${Math.random().toString(36).substring(2, 10).toUpperCase()}`,
      cost: Number(body.cost) || Number(body.price) * 0.4,
      safetyStock: Number(body.safetyStock) || 10,
      status: body.status || 'active',
      brand: body.brand || 'Generic',
      sales30Days: 0,
      revenue30Days: 0
    };

    db.addProduct(newProduct);
    return NextResponse.json(newProduct, { status: 201 });
  } catch (error) {
    console.error('Error creating product:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
