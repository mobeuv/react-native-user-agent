#import "ReactNativeUserAgent.h"

#import <UIKit/UIKit.h>
#include <memory>
#include <stdlib.h>
#include <sys/sysctl.h>

@implementation ReactNativeUserAgent

- (void)getUserAgent:(RCTPromiseResolveBlock)resolve
              reject:(RCTPromiseRejectBlock)reject
{
  (void)reject;
  @try {
    NSString *appNameAndVersion = [self appNameAndVersion];
    NSString *deviceName = [UIDevice currentDevice].model;
    NSString *systemName = [UIDevice currentDevice].systemName;
    NSString *systemVersion = [UIDevice currentDevice].systemVersion;
    NSString *darwinVersion = [self darwinVersion];
    NSString *cfNetworkVersion = [self cfNetworkVersion];

    NSString *userAgent = [NSString
        stringWithFormat:@"%@ - Darwin/%@ CFNetwork/%@ %@ %@/%@",
                         appNameAndVersion, darwinVersion, cfNetworkVersion,
                         deviceName, systemName, systemVersion];

    resolve(userAgent);
  } @catch (NSException *exception) {
    // Never reject because a platform API is unavailable: resolve with
    // the best string we can still construct.
    resolve([self appNameAndVersion]);
  }
}

- (NSString *)appNameAndVersion
{
  NSString *appName =
      [[NSBundle mainBundle] objectForInfoDictionaryKey:@"CFBundleName"];
  if (appName == nil) {
    appName = @"UnknownApp";
  }

  NSString *appVersion = [[NSBundle mainBundle]
      objectForInfoDictionaryKey:@"CFBundleShortVersionString"];
  if (appVersion == nil) {
    appVersion = @"0.0";
  }

  return [NSString stringWithFormat:@"%@/%@", appName, appVersion];
}

- (NSString *)darwinVersion
{
  size_t size = 0;
  if (sysctlbyname("kern.osversion", NULL, &size, NULL, 0) != 0 || size == 0) {
    return @"Unknown";
  }

  char *osVersion = (char *)malloc(size);
  if (osVersion == NULL) {
    return @"Unknown";
  }

  NSString *result = @"Unknown";
  if (sysctlbyname("kern.osversion", osVersion, &size, NULL, 0) == 0) {
    result = [[NSString stringWithUTF8String:osVersion]
        stringByTrimmingCharactersInSet:
            [NSCharacterSet whitespaceAndNewlineCharacterSet]];
  }
  free(osVersion);
  return result;
}

- (NSString *)cfNetworkVersion
{
  NSBundle *cfNetworkBundle =
      [NSBundle bundleWithIdentifier:@"com.apple.CFNetwork"];
  NSString *version =
      [cfNetworkBundle objectForInfoDictionaryKey:@"CFBundleVersion"];
  return version != nil ? version : @"Unknown";
}

- (std::shared_ptr<facebook::react::TurboModule>)getTurboModule:
    (const facebook::react::ObjCTurboModule::InitParams &)params
{
  return std::make_shared<
      facebook::react::NativeReactNativeUserAgentSpecJSI>(params);
}

+ (NSString *)moduleName
{
  return @"ReactNativeUserAgent";
}

@end
