'use client';

import { Product, ProductVariation } from '@/src/types';
import Image from 'next/image';
import Link from 'next/link';
import { FC, useState } from 'react';
import { ProductVariations } from './product-variations';
import { ProductVariationPrice } from './product-variation-price';

type ProductTileProps = {
  product:Product
}

export const ProductTile: FC<ProductTileProps> = ({product}) => {
  const {name, variations, _id} = product;

  const [selectedVariation, setSelectedVariation] = useState<ProductVariation>(variations[0]);

  const handleVariationChange = (variation: ProductVariation) => {
    setSelectedVariation(variation);
  };

  return (
    <div>
      <Link href={`/product/${_id}`}>
        <Image
          src={selectedVariation.images[0]}
          width={450}
          height={450}
          alt="Picture of the author"
          className='rounded-2xl'
        / >
      </Link >
      <div className='mt-3 flex flex-col gap-2'>
        <Link href={`/product/${_id}`}>
          <p className='font-semibold'>{name}</p>
        </Link >
        <ProductVariationPrice selectedVariation={selectedVariation}/>
        <ProductVariations
          variations={variations}
          selectedVariationId={selectedVariation._id}
          onVariationChange={handleVariationChange}
        />
      </div>
    </div>
  );
};