import React from 'react';
import { Text, View } from 'react-native';

import { Transaction } from '@/types';
import { stylesTransactionHistory as styles } from '../styles';

type Props = {
    transaction: Transaction;
};

export function TransactionCard({ transaction }: Props): React.JSX.Element {
    const amountPrefix = transaction.amount > 0 ? '+' : '';

    return (
        <View style={styles.card}>
            <View>
                <Text style={styles.description}>
                    {transaction.description}
                </Text>

                <Text style={styles.date}>{transaction.date}</Text>
            </View>

            <Text
                style={[
                    styles.amount,
                    transaction.amount > 0
                        ? styles.positiveAmount
                        : styles.negativeAmount,
                ]}
            >
                {amountPrefix}
                {transaction.amount.toFixed(2)} ₽
            </Text>
        </View>
    );
}
