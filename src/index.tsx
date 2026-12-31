import ReactNativeUserAgent from './NativeReactNativeUserAgent';

export function getUserAgent(): Promise<string> {
  return ReactNativeUserAgent.getUserAgent();
}
