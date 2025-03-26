export interface Media {
  id?: number;
  type?: 'image';
  name?: string;
  path?: string;
  extension?: string;
  size?: number;
  status?: number;
  created_at?: string;
  created_by?: number;
  updated_at?: string;
  updated_by?: number;
  is_deleted?: number;
  deleted_at?: string;
  deleted_by?: number;
  ip_address?: string;
  user_agent?: string;
  url?: string;
  thumb?: string;
}
