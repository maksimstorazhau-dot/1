import { Transaction } from '@/types';

export const TRANSACTIONS: Transaction[] = [
    {
        id: '1',
        date: '2023-03-01',
        amount: 500,
        type: 'deposit',
        description: 'Пополнение счета',
    },
    {
        id: '2',
        date: '2023-03-02',
        amount: -200,
        type: 'transfer',
        description: 'Перевод средств на счет 654321',
    },
    {
        id: '3',
        date: '2023-03-05',
        amount: -1200,
        type: 'withdrawal',
        description: 'Списание за покупку',
    },
];
