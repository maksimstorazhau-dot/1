import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { Account } from '@/types';
import { TEXT } from '@/constants';
import { styles } from '@/styles';

type AccountCardProps = {
    account: Account;
    isSelected: boolean;
    onPress: (id: string) => void;
};

export function AccountCard({
    account,
    isSelected,
    onPress,
}: AccountCardProps): React.JSX.Element {
    return (
        <TouchableOpacity
            style={[styles.card, isSelected && styles.selectedCard]}
            onPress={() => onPress(account.id)}
            activeOpacity={0.8}
        >
            <View>
                <Text style={styles.accountName}>{account.name}</Text>
                <Text style={styles.accountNumber}>
                    {TEXT.accountNumberLabel}: {account.accountNumber}
                </Text>
            </View>

            <Text style={styles.accountBalance}>
                {account.balance.toFixed(2)} {account.currency}
            </Text>
        </TouchableOpacity>
    );
}
