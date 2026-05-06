import messaging from '@react-native-firebase/messaging';
import { Alert, PermissionsAndroid, Platform } from 'react-native';

async function requestAndroidNotificationPermission(): Promise<boolean> {
    if (Platform.OS !== 'android' || Platform.Version < 33) {
        return true;
    }

    const result = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
    );

    return result === PermissionsAndroid.RESULTS.GRANTED;
}

export async function configureNotifications(): Promise<void> {
    const androidGranted = await requestAndroidNotificationPermission();

    if (!androidGranted) {
        return;
    }

    await messaging().requestPermission();

    messaging().onMessage(async (remoteMessage) => {
        Alert.alert(
            remoteMessage.notification?.title ?? 'Новое уведомление',
            remoteMessage.notification?.body ?? 'Получена новая операция',
        );
    });

    const token = await messaging().getToken();
    console.log('FCM TOKEN:', token);
}
