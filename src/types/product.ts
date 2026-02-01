export type Product = {
  _id: string;
  name: string,
  description: string,
  variations:ProductVariation[]
}

export type ProductVariation = {
  price: ProductVariationPrice,
  _id: string,
  productId: string,
  colorName: string,
  size: null,
  stock: number,
  images: string[]
}

export type ProductVariationPrice = {
  min: number,
  max: number
}
