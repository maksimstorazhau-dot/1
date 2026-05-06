import { StyleSheet } from 'react-native';
import { COLORS } from '@/constants';
import { RADIUS, SPACING } from '@/constants';

export const stylesTransactionHistory = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: COLORS.background,
    },

    container: {
        flex: 1,
        padding: SPACING.md,
        backgroundColor: COLORS.background,
    },

    filters: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: SPACING.sm,
        marginBottom: SPACING.md,
    },

    filterButton: {
        backgroundColor: COLORS.surface,
        paddingVertical: SPACING.sm,
        paddingHorizontal: SPACING.md,
        borderRadius: RADIUS.md,
        borderWidth: 1,
        borderColor: COLORS.surface,
    },

    activeFilterButton: {
        borderColor: COLORS.primary,
        backgroundColor: COLORS.surfaceSelected,
    },

    filterText: {
        color: COLORS.textSecondary,
        fontSize: 14,
    },

    activeFilterText: {
        color: COLORS.textPrimary,
        fontWeight: '700',
    },

    input: {
        backgroundColor: COLORS.surface,
        color: COLORS.textPrimary,
        borderRadius: RADIUS.md,
        padding: SPACING.md,
        fontSize: 16,
        marginBottom: SPACING.md,
        borderWidth: 1,
        borderColor: COLORS.surfaceSelected,
    },

    list: {
        paddingBottom: SPACING.lg,
    },

    card: {
        backgroundColor: COLORS.surface,
        borderRadius: RADIUS.md,
        padding: SPACING.md,
        marginBottom: SPACING.md,
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: SPACING.md,
    },

    description: {
        color: COLORS.textPrimary,
        fontSize: 16,
        fontWeight: '600',
        marginBottom: SPACING.xs,
    },

    date: {
        color: COLORS.textSecondary,
        fontSize: 14,
    },

    amount: {
        fontSize: 16,
        fontWeight: '800',
    },

    positiveAmount: {
        color: COLORS.success,
    },

    negativeAmount: {
        color: COLORS.primary,
    },
});
