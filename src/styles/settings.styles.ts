import { StyleSheet } from 'react-native';
import { COLORS } from '@/constants';
import { SPACING } from '@/constants';

export const stylesSetting = StyleSheet.create({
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
        color: COLORS.textPrimary,
        fontSize: 26,
        fontWeight: '800',
        marginBottom: SPACING.md,
    },

    description: {
        color: COLORS.textSecondary,
        fontSize: 16,
        lineHeight: 24,
    },
});
