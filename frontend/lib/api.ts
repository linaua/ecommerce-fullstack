const BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

function getToken(): string {
  if (typeof window === "undefined") return "";
  return localStorage.getItem("access_token") || "";
}

async function request<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const token = getToken();
  const res = await fetch(`${BASE}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: "Request failed" }));
    throw new Error(err.detail || JSON.stringify(err));
  }

  if (res.status === 204) return undefined as T;
  return res.json();
}

export const authApi = {
  register: (data: {
    email: string; username: string; password: string; password2: string;
  }) => request<{ user: import("@/types").User; tokens: { access: string; refresh: string } }>(
    "/api/users/register/", { method: "POST", body: JSON.stringify(data) }
  ),
  login: (data: { email: string; password: string }) =>
    request<{ access: string; refresh: string }>(
      "/api/users/login/", { method: "POST", body: JSON.stringify(data) }
    ),
  profile: () => request<import("@/types").User>("/api/users/profile/"),
};

export const productsApi = {
  list: (params?: Record<string, string>) => {
    const query = params ? '?' + new URLSearchParams(params) : '';
    return request<{results: any[], count: number}>(`/api/products/${query}`);
  },
  detail: (slug: string) =>
    request<any>(`/api/products/${slug}/`),
  featured: async () => {
    const data = await request<any>("/api/products/featured/");
    return data.results ?? data;
  },
  categories: async () => {
    const data = await request<any>("/api/products/categories/");
    return data.results ?? data;
  },
};


export const ordersApi = {
  createCheckout: (data: {
    items: { product_id: number; quantity: number }[];
    shipping_name: string; shipping_email: string; shipping_address: string;
    shipping_city: string; shipping_postal_code: string; shipping_country: string;
  }) => request<{ session_id: string; url: string }>(
    "/api/orders/checkout/", { method: "POST", body: JSON.stringify(data) }
  ),
  list: () => request<import("@/types").Order[]>("/api/orders/"),
  detail: (id: string) => request<import("@/types").Order>(`/api/orders/${id}/`),
  adminList: () => request<import("@/types").Order[]>("/api/orders/admin/all/"),
};