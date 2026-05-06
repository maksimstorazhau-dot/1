export type TransactionType = 'deposit' | 'transfer' | 'withdrawal';

export type Transaction = {
    id: string;
    date: string;
    amount: number;
    type: TransactionType;
    description: string;
};
