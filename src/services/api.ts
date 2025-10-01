export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

export type PaginationParams = {
  _page?: number;
  _limit?: number;
};

export async function http<T>(input: string, init?: RequestInit): Promise<T> {
  const res = await fetch(input, {
    headers: { 'Content-Type': 'application/json' },
    ...init,
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

// Categories
export type Category = {
  id: string;
  name: string;
  description?: string;
  status: 'active' | 'inactive';
};

export async function listCategories(params: Record<string, string | number> = {}) {
  const q = new URLSearchParams(params as Record<string, string>);
  return http<Category[]>(`${API_BASE_URL}/categories?${q.toString()}`);
}

export async function getCategory(id: string) {
  return http<Category>(`${API_BASE_URL}/categories/${id}`);
}

export async function createCategory(payload: Omit<Category, 'id'>) {
  return http<Category>(`${API_BASE_URL}/categories`, {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function updateCategory(id: string, payload: Partial<Category>) {
  return http<Category>(`${API_BASE_URL}/categories/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  });
}

export async function deleteCategory(id: string) {
  return http<void>(`${API_BASE_URL}/categories/${id}`, { method: 'DELETE' });
}

// Products
export type Product = {
  id: string;
  code: string;
  name: string;
  categoryId: string;
  price: number;
  image: string;
  status: 'active' | 'inactive';
};

export async function listProducts(params: Record<string, string | number> = {}) {
  const q = new URLSearchParams(params as Record<string, string>);
  return http<Product[]>(`${API_BASE_URL}/products?${q.toString()}`);
}

export async function createProduct(payload: Omit<Product, 'id'>) {
  return http<Product>(`${API_BASE_URL}/products`, {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function updateProduct(id: string, payload: Partial<Product>) {
  return http<Product>(`${API_BASE_URL}/products/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  });
}

export async function deleteProduct(id: string) {
  return http<void>(`${API_BASE_URL}/products/${id}`, { method: 'DELETE' });
}


