import { FC } from 'react';

type ProductPriceProps = {
  min: number,
   max: number
}

export const ProductPrice:FC<ProductPriceProps> = ({max, min}) => {
  if (min === max){
    return (
      <div>
        <span>₹{max}</span>
      </div>
    );
  }

  return (
    <div>
      <span className='line-through mr-2'>₹{min}</span>
      <span>₹{max}</span>
    </div>
  );
};