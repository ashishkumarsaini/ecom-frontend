import { ProductVariation } from '@/src/types';
import { FC } from 'react';
import { Badge } from '../ui';

type ProductVariationsProps = {
  variations: ProductVariation[];
  selectedVariationId: string;
  onVariationChange: (variation: ProductVariation) => void
}
export const ProductVariations:FC<ProductVariationsProps> = ({variations, selectedVariationId, onVariationChange}) => {
  return (
    <div>
      {variations.map((variation) => (
        <Badge
          key={variation.colorName}
          variant={variation._id === selectedVariationId ? 'default': 'outline'}
          className='mr-2'
        >
          <button className="cursor-pointer" onClick={() => onVariationChange(variation)}>
            {variation.colorName}
          </button>
        </Badge>
      ))}
    </div>
  );
};