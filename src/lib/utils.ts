export const formatRp = (num: number): string => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(num);
};

export const calculatePoints = (amount: number, pointRule: number = 50000): number => {
  return amount >= pointRule ? Math.floor(amount / pointRule) * 10 : 0;
};

export const formatPhoneNumber = (phone: string): string => {
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.startsWith('62')) return cleaned;
  if (cleaned.startsWith('0')) return '62' + cleaned.substring(1);
  return '62' + cleaned;
};

export const getTierByPoints = (points: number): 'bronze' | 'silver' | 'gold' | 'platinum' => {
  if (points >= 5000) return 'platinum';
  if (points >= 2000) return 'gold';
  if (points >= 1000) return 'silver';
  return 'bronze';
};

export const getTierColor = (tier: string): string => {
  switch (tier) {
    case 'platinum': return 'text-purple-600 bg-purple-50';
    case 'gold': return 'text-yellow-600 bg-yellow-50';
    case 'silver': return 'text-gray-600 bg-gray-50';
    default: return 'text-orange-600 bg-orange-50';
  }
};
