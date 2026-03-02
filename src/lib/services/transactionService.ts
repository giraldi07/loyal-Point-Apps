import { supabase } from '../supabase';
import { Transaction, TransactionFormData } from '../../types';
import { calculatePoints } from '../utils';
import { mitraService } from './mitraService';

export const transactionService = {
  async getAll(userId: string): Promise<Transaction[]> {
    const { data, error } = await supabase
      .from('transactions')
      .select('*')
      .eq('user_id', userId)
      .order('transaction_date', { ascending: false });

    if (error) throw error;
    return data || [];
  },

  async getByMitraId(mitraId: string): Promise<Transaction[]> {
    const { data, error } = await supabase
      .from('transactions')
      .select('*')
      .eq('mitra_id', mitraId)
      .order('transaction_date', { ascending: false });

    if (error) throw error;
    return data || [];
  },

  async create(userId: string, formData: TransactionFormData): Promise<Transaction> {
    const amount = parseInt(formData.amount.replace(/[^0-9]/g, '')) || 0;
    const pointsEarned = calculatePoints(amount);

    const { data, error } = await supabase
      .from('transactions')
      .insert({
        user_id: userId,
        mitra_id: formData.mitra_id,
        amount,
        points_earned: pointsEarned,
        items: formData.items || 'Bahan Baku',
      })
      .select()
      .single();

    if (error) throw error;

    await mitraService.addPoints(formData.mitra_id, pointsEarned, amount);

    return data;
  },

  async delete(id: string, mitraId: string, pointsEarned: number, amount: number): Promise<void> {
    const { error } = await supabase
      .from('transactions')
      .delete()
      .eq('id', id);

    if (error) throw error;

    await mitraService.addPoints(mitraId, -pointsEarned, -amount);
  },

  async getStats(userId: string) {
    const transactions = await this.getAll(userId);

    const total = transactions.reduce((sum, t) => sum + t.amount, 0);
    const count = transactions.length;
    const average = count > 0 ? total / count : 0;
    const totalPoints = transactions.reduce((sum, t) => sum + t.points_earned, 0);

    return { total, count, average, totalPoints };
  },
};
