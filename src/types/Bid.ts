export interface Bid {
  amount: number;
  auction_id: number;
  date: string;
  id: number;
  is_highest: number;
  is_winner: number;
  name: string;
  total_amount: number;
  max_bid_step?: number;
  max_bid_recurrence?: number;
  commission_fees?: string;
  morni_auction_fees?: number;
  vat?: number;
  tax_extraction?: string;
  total_price?: string;
  auction_result?: string;
  current_bid_step?: number;
  highest_bid?: number;
  user_id?: number;
  bid_count: number;
  created_at: string;
}

export interface AllBidsParams {
  'expand'?: string;
  'vehicle_category_id'?: number;
  'page'?: number;
  'per-page'?: number;
  'filter'?: {
    [key: string]: any;
  };
  'sort': string;
}

export interface AddBidParam {
  total_amount: number;
  auction_id: number;
}

export interface PostBids {
  id: number;
  user_id: number;
  auction_id: number;
  amount: number;
  total_amount: number;
  is_highest: number; // Could be boolean if representing true/false
  is_winner: number; // Could be boolean if representing true/false
  is_deleted: number; // Could be boolean if representing true/false
  deleted_by: number; // If it's optional, mark it as `deleted_by?: number`
  ip_address: string;
  user_agent: string;
}

export interface AuctionBids {
  id: number;
  user_id: number;
  auction_id: number;
  amount: number;
  total_amount: number;
  is_highest: number;
  is_winner: number | null;
  created_at: string;
  name: string;
  date: string;
}
