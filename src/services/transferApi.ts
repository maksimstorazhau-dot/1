import { TransferRequest, TransferResponse } from '@/types';

export async function sendTransfer(
    data: TransferRequest,
): Promise<TransferResponse> {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                status: 'success',
                message: 'Перевод успешно выполнен',
                newBalance: 1500,
            });
        }, 1000);
    });
}
