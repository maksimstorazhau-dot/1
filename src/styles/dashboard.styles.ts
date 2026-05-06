import { StyleSheet } from 'react-native';
import { COLORS } from '@/constants';
import { SPACING, RADIUS } from '@/constants';

export const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: COLORS.background,
    },

    container: {
        flex: 1,
        padding: SPACING.md,
        backgroundColor: COLORS.background,
    },

    title: {
        fontSize: 28,
        fontWeight: '700',
        color: COLORS.textPrimary,
        marginBottom: SPACING.lg,
    },

    balanceBlock: {
        backgroundColor: COLORS.surface,
        borderRadius: RADIUS.lg,
        padding: SPACING.lg,
        marginBottom: SPACING.lg,
    },

    balanceLabel: {
        fontSize: 14,
        color: COLORS.textSecondary,
        marginBottom: SPACING.sm,
    },

    selectedAccountName: {
        fontSize: 18,
        fontWeight: '600',
        color: COLORS.textPrimary,
        marginBottom: SPACING.sm,
    },

    balance: {
        fontSize: 34,
        fontWeight: '800',
        color: COLORS.primary,
    },

    list: {
        paddingBottom: SPACING.md,
    },

    card: {
        backgroundColor: COLORS.surface,
        borderRadius: RADIUS.md,
        padding: SPACING.md,
        marginBottom: SPACING.md,
        borderWidth: 1,
        borderColor: COLORS.surface,
    },

    selectedCard: {
        backgroundColor: COLORS.surfaceSelected,
        borderColor: COLORS.border,
    },

    accountName: {
        fontSize: 18,
        fontWeight: '700',
        color: COLORS.textPrimary,
        marginBottom: SPACING.xs,
    },

    accountNumber: {
        fontSize: 14,
        color: COLORS.textSecondary,
    },

    accountBalance: {
        fontSize: 22,
        fontWeight: '700',
        color: COLORS.primary,
        marginTop: SPACING.md,
    },

    button: {
        backgroundColor: COLORS.success,
        padding: SPACING.md,
        borderRadius: RADIUS.md,
        alignItems: 'center',
    },

    buttonText: {
        color: COLORS.white,
        fontSize: 17,
        fontWeight: '700',
    },
    secondaryButton: {
        backgroundColor: COLORS.surfaceSelected,
        padding: SPACING.md,
        borderRadius: RADIUS.md,
        alignItems: 'center',
        marginTop: SPACING.sm,
    },
});
