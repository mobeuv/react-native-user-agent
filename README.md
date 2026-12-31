<p align="center">
  <img src="./assets/banner.png" alt="react-native-user-agent">
</p>
<p align="center">
  <a href="https://tldrlegal.com/license/mit-license"><img src="https://img.shields.io/:License-MIT-blue.svg" alt="MIT License"></a>
</p>

This library provides a simple and effective solution for generating standardized User-Agent strings in React Native applications. It automatically assembles a User-Agent string with predefined components such as application name, version, device name, and network information.

It is a **TurboModule** (New Architecture) with native code on both platforms: Kotlin on Android and Objective-C++ on iOS.

## Key Features

- **Predefined User-Agent Format**: Automatically generates User-Agent strings with a fixed format.
- **Cross-Platform Support**: Compatible with both iOS and Android platforms.
- **Simple Integration**: Easy-to-use API for quick setup in your React Native projects.
- **Expo and bare support**: Works in bare React Native CLI apps and in Expo apps using a development build.

## Requirements

- **React Native**: >= 0.76 with the **New Architecture** enabled (developed and verified against React Native 0.89).
- **Android**: API 24 (Android 7.0) or newer; the library compiles against SDK 37, the level React Native 0.89 targets, and uses no deprecated APIs on current Android versions.
- **iOS**: 15.1 or newer (the minimum supported by React Native 0.89), built with the current Xcode SDK; no deprecated APIs are used to build the User-Agent string.
- **Expo**: SDK 52 or newer, with a **development build** (`expo-dev-client` / EAS Build). This library contains native code, so it does **not** run in Expo Go.

> **Upgrading from 2.x:** version 3.0.0 drops the legacy bridge (old architecture) and React Native versions below 0.76. The JavaScript API (`getUserAgent(): Promise<string>`) and the User-Agent string format are unchanged.

## Installation

```sh
npm install @mobeuv/react-native-user-agent
```

### Bare React Native CLI

Autolinking picks the native module up automatically. On iOS, install the pods and rebuild:

```sh
cd ios && pod install && cd ..
```

Then rebuild the app (native code cannot be added with a JS-only reload).

### Expo

Install the package, then create a development build — Expo Go cannot load this library's native code:

```sh
npx expo install @mobeuv/react-native-user-agent expo-dev-client
npx expo prebuild
npx expo run:android   # or: npx expo run:ios
```

With EAS Build, add the package and rebuild your development/production profile as usual; no config plugin is required.

## Usage

```js
import { getUserAgent } from '@mobeuv/react-native-user-agent';

const fetchUserAgent = async () => {
  try {
    const userAgent = await getUserAgent();
    console.log(userAgent);
  } catch (error) {
    console.error('Error fetching User-Agent:', error);
  }
};
```

## Pattern

| Platform | Pattern                                                                                           | Example                                      |
|----------|---------------------------------------------------------------------------------------------------|----------------------------------------------|
| iOS      | `APPLICATION_NAME/APPLICATION_VERSION_NAME - Darwin/DARWIN_VERSION CFNetwork/CFNETWORK DEVICE_NAME SYSTEM_NAME/SYSTEM_VERSION` | `ReactTestApp/1.0 - Darwin/23F79 CFNetwork/1474 iPhone iOS/17.0` |
| Android  | `APPLICATION_NAME/APPLICATION_VERSION_NAME - WebSettings_getDefaultUserAgent`                             | `ReactNativeUserAgentExample/1.0 - Mozilla/5.0 (Linux; Android 12; sdk_gphone64_arm64 Build/SE1A.220203.002.A1; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/124.0.6367.179 Mobile Safari/537.36`                    |

If `WebSettings.getDefaultUserAgent` is unavailable or an error occurs, we will try using `System.getProperty("http.agent")`. If `getProperty` also fails, the User-Agent will default to `APPLICATION_NAME/APPLICATION_VERSION_NAME`. In case of any generic errors, a rejection will be handled through a catch block.

## Handling Errors

`getUserAgent()` always resolves with the best User-Agent string available on the device — it does not reject just because a platform API is missing. On Android, if there is no WebView provider (or WebView is disabled) so `WebSettings.getDefaultUserAgent` throws, it falls back to `System.getProperty("http.agent")`, and finally to `APPLICATION_NAME/APPLICATION_VERSION_NAME`. On iOS the string is constructed from bundle, device and OS information that is available on every supported iOS version, with the same app name/version fallback. Keep a `try/catch` anyway for genuinely unexpected errors, and set your own temporary User-Agent if needed.

If the native module is not linked (for example, running in Expo Go, or the app was not rebuilt after installing), importing the package throws an error explaining what to check.

## Privacy

This library does not track users, collect data, or send anything off the device — it only builds a User-Agent string locally and returns it to your app. On iOS it ships a privacy manifest (`ios/PrivacyInfo.xcprivacy`, bundled via the podspec) declaring no tracking, no collected data types, and no required-reason API usage, so it shows up correctly in your app's privacy report.

## Contributing

Need a custom User-Agent? Create a PR adding this method for Kotlin and Objective-C++. If the methods used require a privacy manifest declaration, update `ios/PrivacyInfo.xcprivacy` in the same PR.

See the [contributing guide](CONTRIBUTING.md) to learn how to contribute to the repository and the development workflow.

## License

MIT
