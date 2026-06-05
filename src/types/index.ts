export interface Shop {
  id: string;
  user_id: string;
  name: string;
  slug: string;
  slogan?: string;
  description?: string;
  template: "modern" | "classic" | "bold";
  primary_color: string;
  logo_url?: string;
  banner_url?: string;
  custom_domain?: string;
  is_active: boolean;
  created_at: string;
}

export interface Product {
  id: string;
  shop_id: string;
  name: string;
  description?: string;
  price: number;
  stock: number;
  images: string[];
  category?: string;
  is_active: boolean;
  created_at: string;
}

export type OrderStatus = "new" | "confirmed" | "shipped" | "delivered" | "cancelled";
export type PaymentMethod = "konnect" | "paymee" | "cod";
export type PaymentStatus = "pending" | "paid" | "failed";

export interface OrderItem {
  product_id: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
}

export interface Order {
  id: string;
  shop_id: string;
  customer_name: string;
  customer_phone: string;
  customer_address: string;
  customer_city: string;
  items: OrderItem[];
  total: number;
  payment_method: PaymentMethod;
  payment_status: PaymentStatus;
  order_status: OrderStatus;
  notes?: string;
  created_at: string;
}
