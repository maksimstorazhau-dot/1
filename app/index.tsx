import React, { useEffect } from 'react';
import { Alert } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { DashboardScreen } from '../src/screens/DashboardScreen';
import { TransferScreen } from '../src/screens/TransferScreen';
import { TransactionHistoryScreen } from '../src/screens/TransactionHistoryScreen';
import { SettingsScreen } from '../src/screens/SettingsScreen';

import { COLORS } from '../src/constants';
import { RootStackParamList } from '../src/types';
import { requestAppPermissions } from '../src/services';
import { configureNotifications } from '../src/services';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App(): React.JSX.Element {
    useEffect(() => {
        const initApp = async (): Promise<void> => {
            configureNotifications();

            const hasPermissions = await requestAppPermissions();

            if (!hasPermissions) {
                Alert.alert(
                    'Нет разрешений',
                    'Для работы приложения нужно разрешить уведомления, камеру и геолокацию.',
                );
            }
        };

        initApp();
    }, []);

    return (
        <SafeAreaProvider>
            <Stack.Navigator
                screenOptions={{
                    headerStyle: {
                        backgroundColor: COLORS.background,
                    },
                    headerTintColor: COLORS.textPrimary,
                    headerTitleStyle: {
                        fontWeight: '700',
                    },
                    contentStyle: {
                        backgroundColor: COLORS.background,
                    },
                }}
            >
                <Stack.Screen
                    name="Dashboard"
                    component={DashboardScreen}
                    options={{ title: 'Мои счета' }}
                />

                <Stack.Screen
                    name="Transfer"
                    component={TransferScreen}
                    options={{ title: 'Перевод средств' }}
                />

                <Stack.Screen
                    name="TransactionHistory"
                    component={TransactionHistoryScreen}
                    options={{ title: 'История операций' }}
                />

                <Stack.Screen
                    name="Settings"
                    component={SettingsScreen}
                    options={{ title: 'Настройки' }}
                />
            </Stack.Navigator>
        </SafeAreaProvider>
    );
}
