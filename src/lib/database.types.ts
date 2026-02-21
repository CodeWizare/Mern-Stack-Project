export interface Database {
  public: {
    Tables: {
      products: {
        Row: {
          id: string;
          name: string;
          brand: string;
          category: string;
          base_price: number;
          image: string;
          variants: ProductVariant[];
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          brand: string;
          category: string;
          base_price: number;
          image?: string;
          variants?: ProductVariant[];
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          brand?: string;
          category?: string;
          base_price?: number;
          image?: string;
          variants?: ProductVariant[];
          created_at?: string;
          updated_at?: string;
        };
      };
      customers: {
        Row: {
          id: string;
          name: string;
          phone: string;
          email: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          phone: string;
          email?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          phone?: string;
          email?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
      sales: {
        Row: {
          id: string;
          customer_id: string | null;
          items: SaleItem[];
          subtotal: number;
          discount: number;
          gst: number;
          total: number;
          payment_method: string;
          created_at: string;
          created_by: string | null;
        };
        Insert: {
          id?: string;
          customer_id?: string | null;
          items: SaleItem[];
          subtotal: number;
          discount: number;
          gst: number;
          total: number;
          payment_method?: string;
          created_at?: string;
          created_by?: string | null;
        };
        Update: {
          id?: string;
          customer_id?: string | null;
          items?: SaleItem[];
          subtotal?: number;
          discount?: number;
          gst?: number;
          total?: number;
          payment_method?: string;
          created_at?: string;
          created_by?: string | null;
        };
      };
    };
  };
}

export interface ProductVariant {
  size: string;
  color: string;
  stock: number;
}

export interface SaleItem {
  product_id: string;
  product_name: string;
  brand: string;
  size: string;
  color: string;
  price: number;
  quantity: number;
}
