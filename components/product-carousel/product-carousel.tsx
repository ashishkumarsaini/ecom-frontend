import { FC } from 'react';
import { ProductTile } from '../product-tile';
import { Card, CardContent, Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '../ui';
import { Product } from '@/src/types';

type ProductCarouselProps = {
  products: Product[];
}

export const ProductCarousel:FC<ProductCarouselProps> = ({products}) => {
  return (
    <div className='px-10'>
      <h2 className='text-center text-3xl font-bold'>View our bestsellers</h2>
      <Carousel
        opts={{
          align: 'start',
        }}
        className="w-full mt-6"
      >
        <CarouselContent>
          {
            products.map(
              (product, index) => (
                <CarouselItem key={index} className="basis-1/1 md:basis-1/2 lg:basis-1/3">
                  <Card className='p-0 border-none shadow-none'>
                    <CardContent className='p-0' >
                      <ProductTile product={product}/>
                    </CardContent>
                  </Card>
                </CarouselItem>
              )
            )
          }
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  );
};