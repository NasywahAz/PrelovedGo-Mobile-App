import type { ApiBarang, ApiBarangResponse } from "../types/barang";


const API_URL = "https://dummyjson.com/products";

export async function ambilDaftarBarang(): Promise<ApiBarang[]> {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Gagal mengambil data produk dari server");
  }

  const data: ApiBarangResponse = await response.json();

  return data.products;
}

export function ambilDetailBarang(id: string): Promise<ApiBarang> {
  return new Promise<ApiBarang>((resolve, reject) => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Gagal mengambil detail produk");
        }

        return response.json();
      })
      .then((data: ApiBarang) => {
        resolve(data);
      })
      .catch((error: unknown) => {
        reject(error);
      });
  });
}


