import React, { useState } from 'react';
import {
    FlatList,
    ListRenderItem,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { ACCOUNTS } from '@/constants';
import { TEXT } from '@/constants';
import { Account } from '@/types';
import { AccountCard } from '@/components';
import { styles } from '@/styles';
import { RootStackParamList } from '@/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Dashboard'>;

export function DashboardScreen({ navigation }: Props): React.JSX.Element {
    const [selectedAccountId, setSelectedAccountId] = useState<string>(
        ACCOUNTS[0].id,
    );

    const selectedAccount =
        ACCOUNTS.find((account) => account.id === selectedAccountId) ??
        ACCOUNTS[0];

    const renderAccount: ListRenderItem<Account> = ({ item }) => (
        <AccountCard
            account={item}
            isSelected={item.id === selectedAccountId}
            onPress={setSelectedAccountId}
        />
    );

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                <Text style={styles.title}>{TEXT.title}</Text>

                <View style={styles.balanceBlock}>
                    <Text style={styles.balanceLabel}>
                        {TEXT.selectedAccount}
                    </Text>

                    <Text style={styles.selectedAccountName}>
                        {selectedAccount.name}
                    </Text>

                    <Text style={styles.balance}>
                        {selectedAccount.balance.toFixed(2)}{' '}
                        {selectedAccount.currency}
                    </Text>
                </View>

                <FlatList
                    data={ACCOUNTS}
                    renderItem={renderAccount}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={styles.list}
                />

                <TouchableOpacity
                    style={styles.button}
                    onPress={() =>
                        navigation.navigate('Transfer', {
                            fromAccountId: selectedAccount.id,
                        })
                    }
                >
                    <Text style={styles.buttonText}>{TEXT.transferButton}</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.secondaryButton}
                    onPress={() => navigation.navigate('TransactionHistory')}
                >
                    <Text style={styles.buttonText}>{TEXT.historyButton}</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.secondaryButton}
                    onPress={() => navigation.navigate('Settings')}
                >
                    <Text style={styles.buttonText}>{TEXT.settingsButton}</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}
