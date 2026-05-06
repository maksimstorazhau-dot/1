import * as Notifications from 'expo-notifications';
import { Camera } from 'expo-camera';
import * as Location from 'expo-location';

export async function requestAppPermissions(): Promise<boolean> {
    const notificationPermission =
        await Notifications.requestPermissionsAsync();

    const cameraPermission = await Camera.requestCameraPermissionsAsync();

    const locationPermission =
        await Location.requestForegroundPermissionsAsync();

    return (
        notificationPermission.status === 'granted' &&
        cameraPermission.status === 'granted' &&
        locationPermission.status === 'granted'
    );
}
