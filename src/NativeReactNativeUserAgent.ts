import { TurboModuleRegistry, type TurboModule } from 'react-native';

export interface Spec extends TurboModule {
  getUserAgent(): Promise<string>;
}

const LINKING_ERROR =
  "The package '@mobeuv/react-native-user-agent' doesn't seem to be linked. Make sure:\n\n" +
  '- You rebuilt the app after installing the package\n' +
  '- On iOS, you ran `pod install` (bare) or regenerated the native project (Expo prebuild)\n' +
  '- You are not using Expo Go: this library contains native code, so with Expo ' +
  'you need a development build (expo-dev-client / EAS Build)\n' +
  '- Your app uses the New Architecture (React Native >= 0.76)\n';

const ReactNativeUserAgent = TurboModuleRegistry.get<Spec>(
  'ReactNativeUserAgent'
);

if (ReactNativeUserAgent == null) {
  throw new Error(LINKING_ERROR);
}

const spec: Spec = ReactNativeUserAgent;

export default spec;
