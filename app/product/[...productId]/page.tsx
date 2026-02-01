import { FC } from 'react';

type ProjectPageTypes = {
   params: Promise<{
    productId: string
   }>
}

const ProductPage:FC<ProjectPageTypes> = async({params}) => {
  const paramsObj = await params;

  return (
    <div>{paramsObj.productId}</div>
  );
};

export default ProductPage;