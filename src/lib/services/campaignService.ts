import { supabase } from '../supabase';
import { Campaign, CampaignFormData, CampaignWinner, Mitra } from '../../types';

export const campaignService = {
  async getAll(userId: string): Promise<Campaign[]> {
    const { data, error } = await supabase
      .from('campaigns')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  },

  async getById(id: string): Promise<Campaign | null> {
    const { data, error } = await supabase
      .from('campaigns')
      .select('*')
      .eq('id', id)
      .maybeSingle();

    if (error) throw error;
    return data;
  },

  async create(userId: string, formData: CampaignFormData): Promise<Campaign> {
    const { data, error } = await supabase
      .from('campaigns')
      .insert({
        user_id: userId,
        title: formData.title,
        description: formData.description,
        target_points: formData.target_points,
        prize: formData.prize,
        end_date: formData.end_date,
        status: 'active',
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async update(id: string, formData: Partial<CampaignFormData>): Promise<Campaign> {
    const { data, error } = await supabase
      .from('campaigns')
      .update(formData)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async updateStatus(id: string, status: 'active' | 'completed' | 'cancelled'): Promise<Campaign> {
    const { data, error } = await supabase
      .from('campaigns')
      .update({ status })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async delete(id: string): Promise<void> {
    const { error } = await supabase
      .from('campaigns')
      .delete()
      .eq('id', id);

    if (error) throw error;
  },

  async getWinners(campaignId: string): Promise<CampaignWinner[]> {
    const { data, error } = await supabase
      .from('campaign_winners')
      .select('*')
      .eq('campaign_id', campaignId)
      .order('points_at_win', { ascending: false });

    if (error) throw error;
    return data || [];
  },

  async addWinner(campaignId: string, mitra: Mitra): Promise<CampaignWinner> {
    const { data, error } = await supabase
      .from('campaign_winners')
      .insert({
        campaign_id: campaignId,
        mitra_id: mitra.id,
        points_at_win: mitra.points,
      })
      .select()
      .single();

    if (error) {
      if (error.code === '23505') {
        throw new Error('Mitra sudah terdaftar sebagai pemenang');
      }
      throw error;
    }
    return data;
  },

  async markClaimed(winnerId: string): Promise<CampaignWinner> {
    const { data, error } = await supabase
      .from('campaign_winners')
      .update({
        claimed: true,
        claimed_at: new Date().toISOString(),
      })
      .eq('id', winnerId)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async checkEligibleWinners(campaignId: string, mitras: Mitra[]): Promise<Mitra[]> {
    const campaign = await this.getById(campaignId);
    if (!campaign) return [];

    const existingWinners = await this.getWinners(campaignId);
    const winnerMitraIds = existingWinners.map(w => w.mitra_id);

    return mitras.filter(
      m => m.points >= campaign.target_points && !winnerMitraIds.includes(m.id)
    );
  },
};
