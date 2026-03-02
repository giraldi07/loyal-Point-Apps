export interface Mitra {
  id: string;
  user_id: string;
  name: string;
  phone: string;
  email: string;
  points: number;
  total_spent: number;
  join_date: string;
  status: 'active' | 'inactive';
  tier: 'bronze' | 'silver' | 'gold' | 'platinum';
  created_at: string;
  updated_at: string;
}

export interface Transaction {
  id: string;
  mitra_id: string;
  user_id: string;
  amount: number;
  points_earned: number;
  items: string;
  transaction_date: string;
  created_at: string;
}

export interface Campaign {
  id: string;
  user_id: string;
  title: string;
  description?: string;
  target_points: number;
  prize: string;
  start_date: string;
  end_date: string;
  status: 'active' | 'completed' | 'cancelled';
  created_at: string;
  updated_at: string;
}

export interface CampaignWinner {
  id: string;
  campaign_id: string;
  mitra_id: string;
  points_at_win: number;
  claimed: boolean;
  claimed_at?: string;
  created_at: string;
}

export interface User {
  id: string;
  email: string;
  name?: string;
  role?: string;
}

export interface ToastMessage {
  message: string;
  type: 'success' | 'error' | 'info';
}

export interface MitraFormData {
  name: string;
  phone: string;
  email: string;
}

export interface TransactionFormData {
  mitra_id: string;
  amount: string;
  items: string;
}

export interface CampaignFormData {
  title: string;
  description: string;
  target_points: number;
  prize: string;
  end_date: string;
}
