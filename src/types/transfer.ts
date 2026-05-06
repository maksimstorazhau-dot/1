export type TransferRequest = {
    fromAccount: string;
    toAccount: string;
    amount: number;
};

export type TransferResponse = {
    status: 'success' | 'error';
    message: string;
    newBalance?: number;
};
