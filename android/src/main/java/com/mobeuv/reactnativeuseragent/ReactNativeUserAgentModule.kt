package com.mobeuv.reactnativeuseragent

import android.content.pm.PackageManager
import android.os.Build
import android.webkit.WebSettings
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext

class ReactNativeUserAgentModule(reactContext: ReactApplicationContext) :
  NativeReactNativeUserAgentSpec(reactContext) {

  private fun getAppNameAndVersion(): String {
    return try {
      val packageManager = reactApplicationContext.packageManager
      val packageInfo = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
        packageManager.getPackageInfo(
          reactApplicationContext.packageName,
          PackageManager.PackageInfoFlags.of(0)
        )
      } else {
        @Suppress("DEPRECATION")
        packageManager.getPackageInfo(reactApplicationContext.packageName, 0)
      }
      val appName =
        reactApplicationContext.applicationInfo.loadLabel(packageManager).toString()
      val version = packageInfo.versionName
      "$appName/$version"
    } catch (e: Exception) {
      "UnknownApp/0.0"
    }
  }

  override fun getUserAgent(promise: Promise) {
    try {
      val userAgent: String? = try {
        WebSettings.getDefaultUserAgent(reactApplicationContext)
      } catch (e: Exception) {
        null
      }

      val appNameAndVersion = getAppNameAndVersion()

      val finalUserAgent = if (!userAgent.isNullOrEmpty()) {
        "$appNameAndVersion - $userAgent"
      } else {
        try {
          val fallbackUserAgent = System.getProperty("http.agent")
          if (!fallbackUserAgent.isNullOrEmpty()) {
            "$appNameAndVersion - $fallbackUserAgent"
          } else {
            appNameAndVersion
          }
        } catch (e: Exception) {
          appNameAndVersion
        }
      }

      promise.resolve(finalUserAgent)
    } catch (e: Exception) {
      // Never reject because a platform API is missing (e.g. no WebView
      // provider on the device): resolve with the best string we have.
      promise.resolve(getAppNameAndVersion())
    }
  }

  companion object {
    const val NAME = NativeReactNativeUserAgentSpec.NAME
  }
}
