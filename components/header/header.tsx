'use client';
import Link from 'next/link';
import { ShoppingBag, User2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useIsScrolled } from '@/src/hooks';
import { Button } from '../ui';

export const Header = () => {
  const isScrolled = useIsScrolled();

  return (
    <>
      <header
        className={cn('fixed w-full h-20 z-50 px-3 bg-background')}
      >
        <div
          className={
            cn(
              `
                mt-3 px-5 py-3 flex items-center justify-between bg-transparent
                transition-all delay-75 duration-300 ease-in-out
                rounded-none
              `,
              {'border border-primary bg-secondary rounded-4xl': isScrolled}
            )
          }
        >
          <Link href="/">
            <h1 className='font-bold text-xl'>Shop.com</h1>
          </Link>
          <nav>
            <ul className="flex items-center justify-center">
              <li>
                <Link href="/category">
                  <Button variant="link">All Products</Button>
                </Link>
              </li>
              <li>
                <Link href="/category">
                  <Button variant="link">Best Sellers</Button>
                </Link>
              </li>
            </ul>
          </nav>
          <ul className="flex items-center justify-center">
            <li className='p-3'>
              <Link href="/log-in">
                <Button variant="link">
                  <User2 size={20} />
                </Button>
              </Link>
            </li>
            <li className='p-3'>
              <Link href="#">
                <Button variant="link">
                  <ShoppingBag size={20} />
                </Button>
              </Link>
            </li>
          </ul>
        </div>
      </header>
      <div className='h-20'/>
    </>
  );
};