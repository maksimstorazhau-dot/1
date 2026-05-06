import React from 'react';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { TEXT } from '@/constants';
import { stylesSetting as styles } from '@/styles';

export function SettingsScreen(): React.JSX.Element {
    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                <Text style={styles.title}>{TEXT.permissionsTitle}</Text>

                <Text style={styles.description}>
                    {TEXT.permissionsDescription}
                </Text>
            </View>
        </SafeAreaView>
    );
}
