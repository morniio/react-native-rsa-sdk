import type { Order } from './Order';
import type { InspectionTime } from './InspectionTime';
import type { Yard } from './Yard';
import type { Bid } from './Bid';

export interface AuctionParams {
  'expand'?: string;
  'vehicle_category_id'?: number;
  'page'?: number;
  'per-page'?: number;
  'auction_type'?: string;
  'filter'?: {
    [key: string]: any;
  };
}

export interface Status {
  id: number | null;
  name: string | null;
  description: string | null;
  priority: number | null;
  category: string | null;
  old_status_id: number | null;
  created_at: string | null;
}

export interface UserAuctionStatus {
  color: string;
  title: string;
  description: string;
}
interface status_tag {
  color: string;
  text: string;
}

export interface Auction {
  category: string | null;
  order: Order | null;
  start_value: number | null;
  payment_status?: status_tag;
  vehicleCheckout?: VehicleCheckout;
  highest_bid: number | null;
  total_price: number | null;
  start_date: string | null;
  current_time: string | null;
  status: Status;
  total_bids: number | null;
  last_bid?: number | null;
  winner_id: number | null;
  userAutoBid: number | null;
  max_bid_step: number | null;
  current_bid_step: number | null;
  end_date: string | null;
  id: number;
  is_favorite: boolean | null;
  brief: string | null;
  yard: Yard;
  inspection_time: InspectionTime[];
  commission_fees: number | null;
  tax_extraction: number | null;
  morni_auction_fees: number | null;
  seller_order_id: number | null;
  status_id: number | null;
  bidding_step: number | null;
  is_featured: boolean | null;
  is_release_deposit: boolean | null;
  mvpi_status: string | null;
  winnerRequestFlags: WinnerRequestFlags;
}
export interface WinnerRequestFlags {
  deposit_is_detected: boolean | null;
  refund_is_requested: boolean | null;
}
export interface VehicleCheckout {
  auction_id: number;
  auction_status_id: number;
  created_at: string;
  id: number;
  seller_order_id: number;
  user_id: number;
  vehicle_id: number;
}
export interface NestedAuction
  extends Omit<Auction, 'order' | 'winner' | 'auctionDetails'> {
  bids: Bid[] | null;
}

export interface AuctionManagement {
  totalWonVehiclePrice: number;
  totalReleaseDeposit: number;
  totalAmountNeedToPay: number;
  totalAmountPendingApproval: number;
  totalAmountApproved: number;
  totalAmountRemaining: number;
  totalAmountDeduction: number;
  totalAmountRefunded: number;
  refundRequested: boolean;
}

export interface AuctionBidTime {
  [key: string]: {
    total_bids: number | null;
    end_time: string | null;
  };
}
