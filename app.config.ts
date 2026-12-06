import { ExpoConfig, ConfigContext } from 'expo/config';

export default ({ config }: ConfigContext): ExpoConfig => ({
    ...config,
    name: 'volunteam',
    slug: 'volunteam',
    version: '1.0.0',
    orientation: 'portrait',
    icon: './assets/icon.png',
    splash: {
        image: './assets/splash.png',
        resizeMode: 'cover',
        backgroundColor: '#031A62',
    },
    updates: {
        fallbackToCacheTimeout: 0,
    },
    assetBundlePatterns: ['**/*'],
    ios: {
        supportsTablet: true,
    },
    android: {
        package: 'com.sajalgokani.volunteam',
    },
    web: {
        favicon: './assets/favicon.png',
    },
plugins: [
        [
            'expo-image-picker',
            {
                photosPermission: 'The app accesses your photos to let you add them to events.',
                cameraPermission: 'The app accesses your camera to let you add pictures to events.',
            },
        ],
        [
            'expo-build-properties',
            {
                android: {
                    gradleProperties: {
                        'org.gradle.jvmargs': '-Xmx4096m -XX:MaxMetaspaceSize=1024m -Xss4m',
                    },
                },
            },
        ],
    ],
    
    extra: {
        eas: {
            projectId: 'ca9522a6-3ac8-4bc4-836d-cd21680f535f',
        },
        IMGBB_API_KEY: process.env.IMGBB_API_KEY,
    },
});
