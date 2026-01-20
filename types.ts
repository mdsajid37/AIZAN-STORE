
export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  image: string;
  category: 'Perfume' | 'Skincare' | 'Makeup' | 'Body Care';
  description: string;
}

export interface CartItem extends Product {
  quantity: number;
}
