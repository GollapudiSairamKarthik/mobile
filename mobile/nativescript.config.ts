import { NativeScriptConfig } from '@nativescript/cli';

export default {
  id: 'com.customer.management',
  appPath: 'src',
  appResourcesPath: 'App_Resources',
  android: {
    v8Flags: '--expose_gc',
    markingMode: 'none'
  }
} as NativeScriptConfig;
