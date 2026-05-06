import React, { useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { ACCOUNTS } from '@/constants';
import { COLORS } from '@/constants';
import { TEXT } from '@/constants';
import { RootStackParamList } from '@/types';
import { sendTransfer, showLocalNotification } from '@/services';
import { stylesTransfer } from '@/styles';

type Props = NativeStackScreenProps<RootStackParamList, 'Transfer'>;

export function TransferScreen({ route }: Props): React.JSX.Element {
    const { fromAccountId } = route.params;

    const fromAccount =
        ACCOUNTS.find((account) => account.id === fromAccountId) ?? ACCOUNTS[0];

    const destinationAccounts = ACCOUNTS.filter(
        (account) => account.id !== fromAccount.id,
    );

    const [amount, setAmount] = useState<string>('');
    const [toAccountId, setToAccountId] = useState<string>(
        destinationAccounts[0]?.id ?? '',
    );
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const selectedDestinationAccount = ACCOUNTS.find(
        (account) => account.id === toAccountId,
    );

    const handleConfirmTransfer = async (): Promise<void> => {
        const numericAmount = Number(amount);

        if (!numericAmount || numericAmount <= 0) {
            Alert.alert(TEXT.transferError, TEXT.invalidAmount);
            return;
        }

        if (numericAmount > fromAccount.balance) {
            Alert.alert(TEXT.transferError, TEXT.insufficientFunds);
            return;
        }

        if (!selectedDestinationAccount) {
            Alert.alert(TEXT.transferError, TEXT.sameAccountError);
            return;
        }

        setIsLoading(true);

        try {
            const response = await sendTransfer({
                fromAccount: fromAccount.accountNumber,
                toAccount: selectedDestinationAccount.accountNumber,
                amount: numericAmount,
            });

            if (response.status === 'success') {
                await showLocalNotification(
                    'Новая операция',
                    `Перевод на сумму ${numericAmount.toFixed(2)} ₽ успешно выполнен`,
                );

                Alert.alert(TEXT.transferSuccess, response.message);
                setAmount('');
                return;
            }

            Alert.alert(TEXT.transferError, response.message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <SafeAreaView style={stylesTransfer.safeArea}>
            <View style={stylesTransfer.container}>
                <View style={stylesTransfer.infoBlock}>
                    <Text style={stylesTransfer.label}>Счет списания</Text>
                    <Text style={stylesTransfer.accountName}>
                        {fromAccount.name}
                    </Text>
                    <Text style={stylesTransfer.accountBalance}>
                        {fromAccount.balance.toFixed(2)} {fromAccount.currency}
                    </Text>
                </View>

                <Text style={stylesTransfer.label}>
                    {TEXT.amountPlaceholder}
                </Text>

                <TextInput
                    style={stylesTransfer.input}
                    value={amount}
                    onChangeText={setAmount}
                    placeholder={TEXT.amountPlaceholder}
                    placeholderTextColor={COLORS.textSecondary}
                    keyboardType="numeric"
                />

                <Text style={stylesTransfer.label}>
                    {TEXT.destinationAccount}
                </Text>

                {destinationAccounts.map((account) => {
                    const isSelected = account.id === toAccountId;

                    return (
                        <TouchableOpacity
                            key={account.id}
                            style={[
                                stylesTransfer.destinationCard,
                                isSelected &&
                                    stylesTransfer.selectedDestinationCard,
                            ]}
                            onPress={() => setToAccountId(account.id)}
                            activeOpacity={0.8}
                        >
                            <Text style={stylesTransfer.accountName}>
                                {account.name}
                            </Text>
                            <Text style={stylesTransfer.accountNumber}>
                                {account.accountNumber}
                            </Text>
                        </TouchableOpacity>
                    );
                })}

                <TouchableOpacity
                    style={[
                        stylesTransfer.button,
                        isLoading && stylesTransfer.disabledButton,
                    ]}
                    onPress={handleConfirmTransfer}
                    disabled={isLoading}
                    activeOpacity={0.8}
                >
                    {isLoading ? (
                        <ActivityIndicator color={COLORS.white} />
                    ) : (
                        <Text style={stylesTransfer.buttonText}>
                            {TEXT.confirmTransfer}
                        </Text>
                    )}
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}
