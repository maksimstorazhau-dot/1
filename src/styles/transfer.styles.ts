import { StyleSheet } from 'react-native';
import { COLORS } from '@/constants';
import { RADIUS, SPACING } from '@/constants';

export const stylesTransfer = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: COLORS.background,
    },

    container: {
        flex: 1,
        padding: SPACING.md,
        backgroundColor: COLORS.background,
    },

    infoBlock: {
        backgroundColor: COLORS.surface,
        borderRadius: RADIUS.lg,
        padding: SPACING.lg,
        marginBottom: SPACING.lg,
    },

    label: {
        color: COLORS.textSecondary,
        fontSize: 14,
        marginBottom: SPACING.sm,
    },

    accountName: {
        color: COLORS.textPrimary,
        fontSize: 18,
        fontWeight: '700',
    },

    accountBalance: {
        color: COLORS.primary,
        fontSize: 30,
        fontWeight: '800',
        marginTop: SPACING.sm,
    },

    accountNumber: {
        color: COLORS.textSecondary,
        fontSize: 14,
        marginTop: SPACING.xs,
    },

    input: {
        backgroundColor: COLORS.surface,
        color: COLORS.textPrimary,
        borderRadius: RADIUS.md,
        padding: SPACING.md,
        fontSize: 18,
        marginBottom: SPACING.lg,
        borderWidth: 1,
        borderColor: COLORS.surfaceSelected,
    },

    destinationCard: {
        backgroundColor: COLORS.surface,
        borderRadius: RADIUS.md,
        padding: SPACING.md,
        marginBottom: SPACING.md,
        borderWidth: 1,
        borderColor: COLORS.surface,
    },

    selectedDestinationCard: {
        backgroundColor: COLORS.surfaceSelected,
        borderColor: COLORS.border,
    },

    button: {
        backgroundColor: COLORS.success,
        padding: SPACING.md,
        borderRadius: RADIUS.md,
        alignItems: 'center',
        marginTop: 'auto',
    },

    disabledButton: {
        opacity: 0.6,
    },

    buttonText: {
        color: COLORS.white,
        fontSize: 17,
        fontWeight: '700',
    },
});
