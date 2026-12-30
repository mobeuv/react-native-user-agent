jest.mock('react-native', () => ({
  TurboModuleRegistry: {
    get: jest.fn(() => ({ getUserAgent: jest.fn() })),
  },
}));

import { TurboModuleRegistry } from 'react-native';
import { getUserAgent } from '../index';

const mockGetUserAgent = (TurboModuleRegistry.get as jest.Mock).mock.results[0]
  ?.value.getUserAgent as jest.Mock;

describe('getUserAgent', () => {
  beforeEach(() => {
    mockGetUserAgent.mockReset();
  });

  it('resolves with the native user agent string', async () => {
    mockGetUserAgent.mockResolvedValue('MyApp/1.0 - Mozilla/5.0');

    await expect(getUserAgent()).resolves.toBe('MyApp/1.0 - Mozilla/5.0');
    expect(mockGetUserAgent).toHaveBeenCalledTimes(1);
  });

  it('propagates native rejections', async () => {
    mockGetUserAgent.mockRejectedValue(new Error('native failure'));

    await expect(getUserAgent()).rejects.toThrow('native failure');
  });
});

describe('linking error', () => {
  it('throws a helpful error when the TurboModule is not registered', () => {
    jest.resetModules();
    jest.doMock('react-native', () => ({
      TurboModuleRegistry: { get: jest.fn(() => null) },
    }));

    expect(() => require('../index')).toThrow(/Expo Go/);
  });
});
