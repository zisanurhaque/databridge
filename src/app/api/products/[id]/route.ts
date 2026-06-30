import { NextRequest, NextResponse } from 'next/server';
import { db } from '../../../../lib/mock/db';

// GET /api/products/:id
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const product = db.getProductById(id);
    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }
    return NextResponse.json(product);
  } catch (error) {
    console.error('Error fetching product:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// PUT /api/products/:id
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const product = db.getProductById(id);
    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    const body = await request.json();
    const updatedProduct = db.updateProduct(id, {
      name: body.name !== undefined ? body.name : product.name,
      description: body.description !== undefined ? body.description : product.description,
      price: body.price !== undefined ? Number(body.price) : product.price,
      imageUrl: body.imageUrl !== undefined ? body.imageUrl : (body.image !== undefined ? body.image : product.imageUrl),
      image: body.imageUrl !== undefined ? body.imageUrl : (body.image !== undefined ? body.image : product.imageUrl),
      category: body.category !== undefined ? body.category : product.category,
      stock: body.stock !== undefined ? Number(body.stock) : product.stock,

      // Compatibility fields
      sku: body.sku !== undefined ? body.sku : product.sku,
      cost: body.cost !== undefined ? Number(body.cost) : product.cost,
      safetyStock: body.safetyStock !== undefined ? Number(body.safetyStock) : product.safetyStock,
      status: body.status !== undefined ? body.status : product.status,
      brand: body.brand !== undefined ? body.brand : product.brand,
    });

    return NextResponse.json(updatedProduct);
  } catch (error) {
    console.error('Error updating product:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// DELETE /api/products/:id
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const deleted = db.deleteProduct(id);
    if (!deleted) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting product:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
