import ProductCardComponent from '@/components/ProductCardComponent';
import React from 'react'

export default async function page() {
  const resProuct = await fetch('https://homework-api.noevchanmakara.site/api/v1/products');
  const productData = await resProuct.json();
  // console.log(productData);
  return (
    <div className=''>
          <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>
      {productData.payload.map((p)=>(
        <ProductCardComponent key={p.productId} productData={p} />
      ))}
    </div>
    </div>
  
  )
}
