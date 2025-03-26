export interface PaymentBase {
  isApplePay: boolean;
  category: string;
  command: string;
  amount: number;
  coupon_code?: string | null;
  user_type?: string;
}

export interface WiredPaymentParams {
  amount: number;
  command: string;
  auction_id?: number;
  category: string;
  images?: any[];
  coupon_code?: string | null;
  user_type?: string;
}

export type OrderPaymentParams = {
  orderId?: number;
  coupon_code?: string | null;
  user_type?: string;
} & PaymentBase;

export type RequestVehiclePaymentParams = {
  auctionId?: number;
} & OrderPaymentParams;

export type DepositPaymentParams = {
  planId?: number;
} & PaymentBase;

export type IPayment = OrderPaymentParams &
  WiredPaymentParams &
  RequestVehiclePaymentParams &
  DepositPaymentParams;
