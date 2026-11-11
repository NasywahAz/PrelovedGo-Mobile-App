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
