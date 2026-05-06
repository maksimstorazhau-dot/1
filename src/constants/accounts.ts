import { Account } from '@/types';

export const ACCOUNTS: Account[] = [
    {
        id: '1',
        accountNumber: '123456',
        name: 'Основной счет',
        balance: 2500.75,
        currency: '₽',
    },
    {
        id: '2',
        accountNumber: '654321',
        name: 'Накопительный счет',
        balance: 10500,
        currency: '₽',
    },
    {
        id: '3',
        accountNumber: '654321',
        name: 'еще счет',
        balance: 100500,
        currency: '₽',
    },
];
