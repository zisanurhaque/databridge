'use client';

import React, { use } from 'react';
import { ProductDetail } from '../../../components/features/ProductDetail';

export default function ShopProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  // Next.js 15+: params is a Promise, use React.use() to unwrap in client components
  const { id } = use(params);
  return <ProductDetail productId={id} />;
}
