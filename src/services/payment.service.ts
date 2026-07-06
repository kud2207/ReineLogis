import { Payment } from '@/src/types/property';

const mockPayments: Payment[] = [
  {
    id: 'pay1',
    propertyId: '1',
    userId: 'user2',
    amount: 850000,
    type: 'rent',
    method: 'mtn_momo',
    status: 'completed',
    date: '2024-03-01',
  },
  {
    id: 'pay2',
    propertyId: '2',
    userId: 'user2',
    amount: 450000,
    type: 'deposit',
    method: 'orange_money',
    status: 'completed',
    date: '2024-03-15',
  },
];

export const PaymentService = {
  getAll: async (): Promise<Payment[]> => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return mockPayments;
  },

  create: async (payment: Omit<Payment, 'id' | 'date'>): Promise<Payment> => {
    await new Promise((resolve) => setTimeout(resolve, 1000)); // Simule le temps de paiement
    const newPayment: Payment = {
      ...payment,
      id: `pay${Date.now()}`,
      date: new Date().toISOString(),
      status: 'completed',
    };
    mockPayments.push(newPayment);
    return newPayment;
  },

  payWithMTN: async (amount: number): Promise<Payment> => {
    return PaymentService.create({
      propertyId: '1',
      userId: 'user2',
      amount,
      type: 'rent',
      method: 'mtn_momo',
      status: 'completed',
    });
  },

  payWithOrange: async (amount: number): Promise<Payment> => {
    return PaymentService.create({
      propertyId: '1',
      userId: 'user2',
      amount,
      type: 'rent',
      method: 'orange_money',
      status: 'completed',
    });
  },
};