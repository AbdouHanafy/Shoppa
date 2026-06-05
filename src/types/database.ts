export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  public: {
    Tables: {
      shops: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          slug: string;
          slogan: string | null;
          description: string | null;
          template: "modern" | "classic" | "bold";
          primary_color: string;
          logo_url: string | null;
          banner_url: string | null;
          custom_domain: string | null;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          name: string;
          slug: string;
          slogan?: string | null;
          description?: string | null;
          template?: "modern" | "classic" | "bold";
          primary_color?: string;
          logo_url?: string | null;
          banner_url?: string | null;
          custom_domain?: string | null;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["shops"]["Insert"]>;
      };
      products: {
        Row: {
          id: string;
          shop_id: string;
          name: string;
          description: string | null;
          price: number;
          stock: number;
          images: string[];
          category: string | null;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          shop_id: string;
          name: string;
          description?: string | null;
          price: number;
          stock?: number;
          images?: string[];
          category?: string | null;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["products"]["Insert"]>;
      };
      orders: {
        Row: {
          id: string;
          shop_id: string;
          customer_name: string;
          customer_phone: string;
          customer_address: string;
          customer_city: string;
          items: Json;
          total: number;
          payment_method: "konnect" | "paymee" | "cod";
          payment_status: "pending" | "paid" | "failed";
          order_status: "new" | "confirmed" | "shipped" | "delivered" | "cancelled";
          notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          shop_id: string;
          customer_name: string;
          customer_phone: string;
          customer_address: string;
          customer_city: string;
          items: Json;
          total: number;
          payment_method: "konnect" | "paymee" | "cod";
          payment_status?: "pending" | "paid" | "failed";
          order_status?: "new" | "confirmed" | "shipped" | "delivered" | "cancelled";
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["orders"]["Insert"]>;
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
