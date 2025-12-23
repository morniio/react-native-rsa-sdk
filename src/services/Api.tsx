import { sendRequest } from './sendRequest';
import type { Auction } from '../types/Auction';
import type { WiredPaymentParams } from '../types/Payment';
import Constants from '../helper/Constants';

export const init = ({
  token,
  baseUrl,
  language,
}: {
  token: string;
  baseUrl: string;
  language?: 'ar' | 'en';
}) => {
  Constants.token = token;
  Constants.baseUrl = baseUrl;
  Constants.lang = language || 'en';
};

export const getAuctions = ({
  auction_type,
  page = 1,
  per_page = 5,
  expand,
}: {
  auction_type: 'active_auctions' | 'coming_soon';
  page?: number;
  per_page?: number;
  expand: string;
}): Promise<any> =>
  sendRequest<Auction[]>({
    endpoint: 'auctions',
    method: 'GET',
    queryParams: {
      auction_type,
      page,
      per_page,
      expand,
    },
  });

export const getAuctionById = ({
  id,
  expand,
}: {
  id: number;
  expand?: string;
}): Promise<any> =>
  sendRequest({
    endpoint: `auctions/${id}`,
    method: 'GET',
    queryParams: expand ? { expand } : undefined,
  });

export const placeBid = ({
  auctionId,
  amount,
}: {
  auctionId: number;
  amount: number;
}): Promise<any> =>
  sendRequest({
    endpoint: 'bids',
    method: 'POST',
    data: { auction_id: auctionId, total_amount: amount },
  });

export const getUser = (): Promise<any> =>
  sendRequest({
    endpoint: `users`,
    method: 'GET',
  });

export const updateUser = (
  id: number,
  multiFile?: { [key: string]: any }
): Promise<any> =>
  sendRequest({
    endpoint: `users/${id}`,
    multiFile,
    method: 'PUT',
  });

export const createTowingRequest = (data: {
  seller_order_id: number;
  lat: number;
  long: number;
  address: string;
  arrival_date: string;
}): Promise<any> =>
  sendRequest({
    endpoint: 'auction/towing-request',
    data,
    method: 'POST',
  });

export const prepareWiredPayment = (
  data: WiredPaymentParams,
  files?: any[]
): Promise<any> =>
  sendRequest({
    endpoint: 'auction/pay',
    method: 'POST',
    files,
    data,
    fileKey: 'mediaFiles',
  });
