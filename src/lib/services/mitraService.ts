import { supabase } from '../supabase';
import { Mitra, MitraFormData } from '../../types';
import { getTierByPoints } from '../utils';

export const mitraService = {
  async getAll(userId: string): Promise<Mitra[]> {
    const { data, error } = await supabase
      .from('mitras')
      .select('*')
      .eq('user_id', userId)
      .order('points', { ascending: false });

    if (error) throw error;
    return data || [];
  },

  async getById(id: string): Promise<Mitra | null> {
    const { data, error } = await supabase
      .from('mitras')
      .select('*')
      .eq('id', id)
      .maybeSingle();

    if (error) throw error;
    return data;
  },

  async create(userId: string, formData: MitraFormData): Promise<Mitra> {
    const { data, error } = await supabase
      .from('mitras')
      .insert({
        user_id: userId,
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        points: 0,
        total_spent: 0,
        status: 'active',
        tier: 'bronze',
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async update(id: string, formData: Partial<MitraFormData>): Promise<Mitra> {
    const { data, error } = await supabase
      .from('mitras')
      .update(formData)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async delete(id: string): Promise<void> {
    const { error } = await supabase
      .from('mitras')
      .delete()
      .eq('id', id);

    if (error) throw error;
  },

  async addPoints(id: string, points: number, amount: number): Promise<Mitra> {
    const mitra = await this.getById(id);
    if (!mitra) throw new Error('Mitra not found');

    const newPoints = mitra.points + points;
    const newTotalSpent = mitra.total_spent + amount;
    const newTier = getTierByPoints(newPoints);

    const { data, error } = await supabase
      .from('mitras')
      .update({
        points: newPoints,
        total_spent: newTotalSpent,
        tier: newTier,
      })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async search(userId: string, query: string): Promise<Mitra[]> {
    const { data, error } = await supabase
      .from('mitras')
      .select('*')
      .eq('user_id', userId)
      .or(`name.ilike.%${query}%,phone.ilike.%${query}%,email.ilike.%${query}%`)
      .order('points', { ascending: false });

    if (error) throw error;
    return data || [];
  },
};
