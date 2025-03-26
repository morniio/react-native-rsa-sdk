export interface TowingRequest {
  id: number;
  seller_order_id: number;
  seller_order_initiate_id: number;
  phone_number: string;
  arrival_date: string;
  lat: number;
  long: number;
  address: string;
  category: string;
  user_id: number;
  created_at?: string;
  status?: string;
}
