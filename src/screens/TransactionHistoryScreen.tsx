import React, { useMemo, useState } from 'react';
import {
    FlatList,
    ListRenderItem,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { TRANSACTIONS } from '@/constants';
import { COLORS } from '@/constants';
import { TEXT } from '@/constants';
import { Transaction, TransactionType } from '@/types';
import { TransactionCard } from '@/components';
import { stylesTransactionHistory as styles } from '@/styles';

type FilterType = TransactionType | 'all';

const FILTERS: { label: string; value: FilterType }[] = [
    { label: TEXT.filterAll, value: 'all' },
    { label: TEXT.filterDeposit, value: 'deposit' },
    { label: TEXT.filterTransfer, value: 'transfer' },
    { label: TEXT.filterWithdrawal, value: 'withdrawal' },
];

export function TransactionHistoryScreen(): React.JSX.Element {
    const [selectedType, setSelectedType] = useState<FilterType>('all');
    const [selectedDate, setSelectedDate] = useState<string>('');

    const filteredTransactions = useMemo(() => {
        return TRANSACTIONS.filter((transaction) => {
            const matchesType =
                selectedType === 'all' || transaction.type === selectedType;

            const matchesDate =
                selectedDate.trim() === '' ||
                transaction.date.includes(selectedDate.trim());

            return matchesType && matchesDate;
        });
    }, [selectedType, selectedDate]);

    const renderTransaction: ListRenderItem<Transaction> = ({ item }) => (
        <TransactionCard transaction={item} />
    );

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                <View style={styles.filters}>
                    {FILTERS.map((filter) => {
                        const isSelected = filter.value === selectedType;

                        return (
                            <TouchableOpacity
                                key={filter.value}
                                style={[
                                    styles.filterButton,
                                    isSelected && styles.activeFilterButton,
                                ]}
                                onPress={() => setSelectedType(filter.value)}
                            >
                                <Text
                                    style={[
                                        styles.filterText,
                                        isSelected && styles.activeFilterText,
                                    ]}
                                >
                                    {filter.label}
                                </Text>
                            </TouchableOpacity>
                        );
                    })}
                </View>

                <TextInput
                    style={styles.input}
                    value={selectedDate}
                    onChangeText={setSelectedDate}
                    placeholder={TEXT.dateFilterPlaceholder}
                    placeholderTextColor={COLORS.textSecondary}
                />

                <FlatList
                    data={filteredTransactions}
                    renderItem={renderTransaction}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={styles.list}
                />
            </View>
        </SafeAreaView>
    );
}
