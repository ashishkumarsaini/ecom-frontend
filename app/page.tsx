import { ProductCarousel } from '@/components/product-carousel';
import Image from 'next/image';
import Link from 'next/link';

const mock =  {
  '_id': '695a95b82780e14b380664f6',
  'name': 'Product 3',
  'description': 'Product 3 description',
  'variations': [
    {
      'price': {
        'min': 80,
        'max': 80
      },
      '_id': '695a95b82780e14b380664f8',
      'productId': '695a95b82780e14b380664f6',
      'colorName': 'Brown product 3',
      'size': null,
      'stock': 50,
      'images': [
        'https://dummyjson.com/image/400x400/000000/ffffff?text=brown'
      ],
      '__v': 0,
      'createdAt': '2026-01-04T16:30:48.495Z',
      'updatedAt': '2026-01-04T16:30:48.495Z'
    },
    {
      'price': {
        'min': 80,
        'max': 100
      },
      '_id': '695a95b82780e14b380664f9',
      'productId': '695a95b82780e14b380664f6',
      'colorName': 'Red product 3',
      'size': null,
      'stock': 100,
      'images': [
        'https://dummyjson.com/image/400x400/000000/ffffff?text=red',
        'https://dummyjson.com/image/400x400/000000/ffffff?text=red-2'
      ],
      '__v': 0,
      'createdAt': '2026-01-04T16:30:48.495Z',
      'updatedAt': '2026-01-04T16:30:48.495Z'
    },
    {
      'price': {
        'min': 80,
        'max': 100
      },
      '_id': '695d4fb6829190f9cbed3861',
      'productId': '695a95b82780e14b380664f6',
      'colorName': 'Brown 3',
      'size': 4,
      'stock': 50,
      'images': [
        'https://dummyjson.com/image/400x400/000000/ffffff?text=brown-3'
      ],
      'createdAt': '2026-01-06T18:08:54.443Z',
      'updatedAt': '2026-01-06T19:13:25.898Z',
      '__v': 0
    }
  ],
  'createdAt': '2026-01-04T16:30:48.432Z',
  'updatedAt': '2026-01-06T18:08:54.483Z',
  '__v': 1
};

const Hero = () => {
  return (
    <Link href="/all">
      <div
        className={
          `
            w-full border bg-stone-100 rounded-4xl p-7 md:p-12
            flex justify-between items-center flex-col-reverse md:flex-row gap-10
          `
        }>
        <div className='flex flex-col items-center lg:ml-30'>
          <h2 className='text-5xl'>Winter Sale</h2>
          <p className='text-xl mt-4'>Last few hours left!</p>
        </div>
        <div>
          <Image
            src="https://dummyjson.com/image/500x500/000000/ffffff?text=Product"
            width={500}
            height={500}
            alt="Picture of the author"
            className='rounded-4xl'
          />
        </div>
      </div>
    </Link>
  );
};

export default function Home() {
  return (
    <div className='md:px-3 lg:px-10'>
      <div className='mb-20'>
        <Hero/>
      </div>
      <div className='mb-20'>
        <ProductCarousel products={[mock,mock,mock,mock]}/>
      </div>
    </div>
  );
}
