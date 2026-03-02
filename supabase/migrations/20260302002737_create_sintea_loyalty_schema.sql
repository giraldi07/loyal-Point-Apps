/*
  # SinTea Loyalty System Schema

  ## Overview
  Complete database schema for SinTea loyalty management system with partner tracking,
  transactions, campaigns, and rewards.

  ## New Tables
  
  ### 1. `mitras` (Partners/Merchants)
  - `id` (uuid, primary key) - Unique partner identifier
  - `user_id` (uuid, references auth.users) - Link to admin who created
  - `name` (text) - Partner business name
  - `phone` (text) - WhatsApp contact number
  - `email` (text) - Email address
  - `points` (integer) - Current loyalty points balance
  - `total_spent` (numeric) - Lifetime spending amount
  - `join_date` (date) - Registration date
  - `status` (text) - Account status (active/inactive)
  - `tier` (text) - Loyalty tier (bronze/silver/gold/platinum)
  - `created_at` (timestamptz) - Record creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### 2. `transactions` (Purchase History)
  - `id` (uuid, primary key) - Unique transaction ID
  - `mitra_id` (uuid, references mitras) - Partner who made purchase
  - `user_id` (uuid, references auth.users) - Admin who recorded
  - `amount` (numeric) - Transaction amount in IDR
  - `points_earned` (integer) - Points awarded for transaction
  - `items` (text) - Description of purchased items
  - `transaction_date` (date) - Date of transaction
  - `created_at` (timestamptz) - Record creation timestamp

  ### 3. `campaigns` (Loyalty Campaigns)
  - `id` (uuid, primary key) - Unique campaign ID
  - `user_id` (uuid, references auth.users) - Campaign creator
  - `title` (text) - Campaign name
  - `description` (text) - Campaign details
  - `target_points` (integer) - Points required to win
  - `prize` (text) - Reward description
  - `start_date` (date) - Campaign start date
  - `end_date` (date) - Campaign end date
  - `status` (text) - Campaign status (active/completed/cancelled)
  - `created_at` (timestamptz) - Record creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### 4. `campaign_winners` (Campaign Winners Tracking)
  - `id` (uuid, primary key) - Unique record ID
  - `campaign_id` (uuid, references campaigns) - Associated campaign
  - `mitra_id` (uuid, references mitras) - Winning partner
  - `points_at_win` (integer) - Points when won
  - `claimed` (boolean) - Whether prize was claimed
  - `claimed_at` (timestamptz) - When prize was claimed
  - `created_at` (timestamptz) - Record creation timestamp

  ## Security
  - Enable RLS on all tables
  - Authenticated users can manage their own data
  - Public read access disabled by default
*/

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create mitras table
CREATE TABLE IF NOT EXISTS mitras (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id uuid REFERENCES auth.users NOT NULL,
  name text NOT NULL,
  phone text NOT NULL,
  email text,
  points integer DEFAULT 0,
  total_spent numeric DEFAULT 0,
  join_date date DEFAULT CURRENT_DATE,
  status text DEFAULT 'active',
  tier text DEFAULT 'bronze',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create transactions table
CREATE TABLE IF NOT EXISTS transactions (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  mitra_id uuid REFERENCES mitras(id) ON DELETE CASCADE NOT NULL,
  user_id uuid REFERENCES auth.users NOT NULL,
  amount numeric NOT NULL,
  points_earned integer DEFAULT 0,
  items text,
  transaction_date date DEFAULT CURRENT_DATE,
  created_at timestamptz DEFAULT now()
);

-- Create campaigns table
CREATE TABLE IF NOT EXISTS campaigns (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id uuid REFERENCES auth.users NOT NULL,
  title text NOT NULL,
  description text,
  target_points integer NOT NULL,
  prize text NOT NULL,
  start_date date DEFAULT CURRENT_DATE,
  end_date date NOT NULL,
  status text DEFAULT 'active',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create campaign_winners table
CREATE TABLE IF NOT EXISTS campaign_winners (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  campaign_id uuid REFERENCES campaigns(id) ON DELETE CASCADE NOT NULL,
  mitra_id uuid REFERENCES mitras(id) ON DELETE CASCADE NOT NULL,
  points_at_win integer NOT NULL,
  claimed boolean DEFAULT false,
  claimed_at timestamptz,
  created_at timestamptz DEFAULT now(),
  UNIQUE(campaign_id, mitra_id)
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_mitras_user_id ON mitras(user_id);
CREATE INDEX IF NOT EXISTS idx_mitras_points ON mitras(points DESC);
CREATE INDEX IF NOT EXISTS idx_transactions_mitra_id ON transactions(mitra_id);
CREATE INDEX IF NOT EXISTS idx_transactions_user_id ON transactions(user_id);
CREATE INDEX IF NOT EXISTS idx_transactions_date ON transactions(transaction_date DESC);
CREATE INDEX IF NOT EXISTS idx_campaigns_user_id ON campaigns(user_id);
CREATE INDEX IF NOT EXISTS idx_campaigns_status ON campaigns(status);
CREATE INDEX IF NOT EXISTS idx_campaign_winners_campaign_id ON campaign_winners(campaign_id);

-- Enable Row Level Security
ALTER TABLE mitras ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE campaigns ENABLE ROW LEVEL SECURITY;
ALTER TABLE campaign_winners ENABLE ROW LEVEL SECURITY;

-- RLS Policies for mitras
CREATE POLICY "Users can view own mitras"
  ON mitras FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own mitras"
  ON mitras FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own mitras"
  ON mitras FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own mitras"
  ON mitras FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- RLS Policies for transactions
CREATE POLICY "Users can view own transactions"
  ON transactions FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own transactions"
  ON transactions FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own transactions"
  ON transactions FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own transactions"
  ON transactions FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- RLS Policies for campaigns
CREATE POLICY "Users can view own campaigns"
  ON campaigns FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own campaigns"
  ON campaigns FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own campaigns"
  ON campaigns FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own campaigns"
  ON campaigns FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- RLS Policies for campaign_winners
CREATE POLICY "Users can view campaign winners"
  ON campaign_winners FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM campaigns
      WHERE campaigns.id = campaign_winners.campaign_id
      AND campaigns.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can create campaign winners"
  ON campaign_winners FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM campaigns
      WHERE campaigns.id = campaign_winners.campaign_id
      AND campaigns.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can update campaign winners"
  ON campaign_winners FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM campaigns
      WHERE campaigns.id = campaign_winners.campaign_id
      AND campaigns.user_id = auth.uid()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM campaigns
      WHERE campaigns.id = campaign_winners.campaign_id
      AND campaigns.user_id = auth.uid()
    )
  );

-- Function to automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers for updated_at
CREATE TRIGGER update_mitras_updated_at
  BEFORE UPDATE ON mitras
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_campaigns_updated_at
  BEFORE UPDATE ON campaigns
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
