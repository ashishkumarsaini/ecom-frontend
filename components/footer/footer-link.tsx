import Link from 'next/link';
import { FC } from 'react';
import { Button } from '../ui';

type FooterLinkProps = {href: string, label: string};

export const FooterLink:FC<FooterLinkProps> = ({href,label}) => {
  return (
    <Link href={href}>
      <Button variant="link" className='text-secondary'>
        <span>{label}</span>
      </Button>
    </Link>
  );
};