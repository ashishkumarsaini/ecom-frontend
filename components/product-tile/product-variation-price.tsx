import { ProductVariation } from '@/src/types';
import { ProductPrice } from '../product-price';
import { FC } from 'react';

type ProductVariationPriceProps = {
  selectedVariation: ProductVariation
}

export const ProductVariationPrice:FC<ProductVariationPriceProps> = ({selectedVariation}) => {
  const {min, max} = selectedVariation.price;

  return (
    <ProductPrice min={min} max={max} />
  );
};