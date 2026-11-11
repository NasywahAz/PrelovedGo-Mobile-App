export interface ApiBarang {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  thumbnail: string;
}

export interface ApiBarangResponse {
  products: ApiBarang[];
  total: number;
  skip: number;
  limit: number;
}
