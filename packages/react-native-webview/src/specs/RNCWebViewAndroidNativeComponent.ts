import type { CodegenTypes, HostComponent, ViewProps } from 'react-native';
import { codegenNativeCommands, codegenNativeComponent } from 'react-native';

export type WebViewNativeEvent = Readonly<{
  url: string;
  loading: boolean;
  title: string;
  canGoBack: boolean;
  canGoForward: boolean;
  lockIdentifier: CodegenTypes.Double;
}>;

export type WebViewCustomMenuSelectionEvent = Readonly<{
  label: string;
  key: string;
  selectedText: string;
}>;

export type WebViewMessageEvent = Readonly<{
  url: string;
  loading: boolean;
  title: string;
  canGoBack: boolean;
  canGoForward: boolean;
  lockIdentifier: CodegenTypes.Double;
  data: string;
}>;

export type WebViewOpenWindowEvent = Readonly<{
  targetUrl: string;
}>;

export type WebViewHttpErrorEvent = Readonly<{
  url: string;
  loading: boolean;
  title: string;
  canGoBack: boolean;
  canGoForward: boolean;
  lockIdentifier: CodegenTypes.Double;
  description: string;
  statusCode: CodegenTypes.Int32;
}>;

export type WebViewErrorEvent = Readonly<{
  url: string;
  loading: boolean;
  title: string;
  canGoBack: boolean;
  canGoForward: boolean;
  lockIdentifier: CodegenTypes.Double;
  domain?: string;
  code: CodegenTypes.Int32;
  description: string;
}>;

export type WebViewNativeProgressEvent = Readonly<{
  url: string;
  loading: boolean;
  title: string;
  canGoBack: boolean;
  canGoForward: boolean;
  lockIdentifier: CodegenTypes.Double;
  progress: CodegenTypes.Double;
}>;

export type WebViewNavigationEvent = Readonly<{
  url: string;
  loading: boolean;
  title: string;
  canGoBack: boolean;
  canGoForward: boolean;
  lockIdentifier: CodegenTypes.Double;
  navigationType: 'click' | 'formsubmit' | 'backforward' | 'reload' | 'formresubmit' | 'other';
  mainDocumentURL?: string;
}>;

export type ShouldStartLoadRequestEvent = Readonly<{
  url: string;
  loading: boolean;
  title: string;
  canGoBack: boolean;
  canGoForward: boolean;
  lockIdentifier: CodegenTypes.Double;
  navigationType: 'click' | 'formsubmit' | 'backforward' | 'reload' | 'formresubmit' | 'other';
  mainDocumentURL?: string;
  isTopFrame: boolean;
}>;

type ScrollEvent = Readonly<{
  contentInset: {
    bottom: CodegenTypes.Double;
    left: CodegenTypes.Double;
    right: CodegenTypes.Double;
    top: CodegenTypes.Double;
  };
  contentOffset: {
    y: CodegenTypes.Double;
    x: CodegenTypes.Double;
  };
  contentSize: {
    height: CodegenTypes.Double;
    width: CodegenTypes.Double;
  };
  layoutMeasurement: {
    height: CodegenTypes.Double;
    width: CodegenTypes.Double;
  };
  targetContentOffset?: {
    y: CodegenTypes.Double;
    x: CodegenTypes.Double;
  };
  velocity?: {
    y: CodegenTypes.Double;
    x: CodegenTypes.Double;
  };
  zoomScale?: CodegenTypes.Double;
  responderIgnoreScroll?: boolean;
}>;

type WebViewRenderProcessGoneEvent = Readonly<{
  didCrash: boolean;
}>;

export interface NativeProps extends ViewProps {
  allowFileAccess?: boolean;
  allowsProtectedMedia?: boolean;
  allowsFullscreenVideo?: boolean;
  androidLayerType?: CodegenTypes.WithDefault<'none' | 'software' | 'hardware', 'none'>;
  cacheMode?: CodegenTypes.WithDefault<
    'LOAD_DEFAULT' | 'LOAD_CACHE_ELSE_NETWORK' | 'LOAD_NO_CACHE' | 'LOAD_CACHE_ONLY',
    'LOAD_DEFAULT'
  >;
  domStorageEnabled?: boolean;
  downloadingMessage?: string;
  forceDarkOn?: boolean;
  geolocationEnabled?: boolean;
  lackPermissionToDownloadMessage?: string;
  messagingModuleName?: string;
  minimumFontSize?: CodegenTypes.Int32;
  mixedContentMode?: CodegenTypes.WithDefault<'never' | 'always' | 'compatibility', 'never'>;
  nestedScrollEnabled?: boolean;
  onContentSizeChange?: CodegenTypes.DirectEventHandler<WebViewNativeEvent>;
  onRenderProcessGone?: CodegenTypes.DirectEventHandler<WebViewRenderProcessGoneEvent>;
  overScrollMode?: string;
  saveFormDataDisabled?: boolean;
  scalesPageToFit?: CodegenTypes.WithDefault<boolean, true>;
  setBuiltInZoomControls?: CodegenTypes.WithDefault<boolean, true>;
  setDisplayZoomControls?: boolean;
  setSupportMultipleWindows?: CodegenTypes.WithDefault<boolean, true>;
  textZoom?: CodegenTypes.Int32;
  thirdPartyCookiesEnabled?: CodegenTypes.WithDefault<boolean, true>;
  hasOnScroll?: boolean;

  allowFileAccessFromFileURLs?: boolean;
  allowUniversalAccessFromFileURLs?: boolean;
  applicationNameForUserAgent?: string;
  basicAuthCredential?: Readonly<{
    username: string;
    password: string;
  }>;
  cacheEnabled?: CodegenTypes.WithDefault<boolean, true>;
  incognito?: boolean;
  profile?: string;
  injectedJavaScript?: string;
  injectedJavaScriptBeforeContentLoaded?: string;
  injectedJavaScriptForMainFrameOnly?: CodegenTypes.WithDefault<boolean, true>;
  injectedJavaScriptBeforeContentLoadedForMainFrameOnly?: CodegenTypes.WithDefault<boolean, true>;
  injectedJavaScriptObject?: string;
  javaScriptCanOpenWindowsAutomatically?: boolean;
  javaScriptEnabled?: CodegenTypes.WithDefault<boolean, true>;
  webviewDebuggingEnabled?: boolean;
  mediaPlaybackRequiresUserAction?: CodegenTypes.WithDefault<boolean, true>;
  messagingEnabled: boolean;
  menuItems?: ReadonlyArray<Readonly<{ label: string; key: string }>>;
  onCustomMenuSelection?: CodegenTypes.DirectEventHandler<WebViewCustomMenuSelectionEvent>;
  onLoadingError: CodegenTypes.DirectEventHandler<WebViewErrorEvent>;
  onLoadingSubResourceError?: CodegenTypes.DirectEventHandler<WebViewErrorEvent>;
  onLoadingFinish: CodegenTypes.DirectEventHandler<WebViewNavigationEvent>;
  onLoadingProgress: CodegenTypes.DirectEventHandler<WebViewNativeProgressEvent>;
  onLoadingStart: CodegenTypes.DirectEventHandler<WebViewNavigationEvent>;
  onHttpError: CodegenTypes.DirectEventHandler<WebViewHttpErrorEvent>;
  onMessage: CodegenTypes.DirectEventHandler<WebViewMessageEvent>;
  onOpenWindow?: CodegenTypes.DirectEventHandler<WebViewOpenWindowEvent>;
  hasOnOpenWindowEvent?: boolean;
  onScroll?: CodegenTypes.DirectEventHandler<ScrollEvent>;
  onShouldStartLoadWithRequest: CodegenTypes.DirectEventHandler<ShouldStartLoadRequestEvent>;
  showsHorizontalScrollIndicator?: CodegenTypes.WithDefault<boolean, true>;
  showsVerticalScrollIndicator?: CodegenTypes.WithDefault<boolean, true>;
  newSource: Readonly<{
    uri?: string;
    method?: string;
    body?: string;
    headers?: ReadonlyArray<Readonly<{ name: string; value: string }>>;
    html?: string;
    baseUrl?: string;
  }>;
  userAgent?: string;
  paymentRequestEnabled?: boolean;
}

export interface NativeCommands {
  goBack: (viewRef: React.ElementRef<HostComponent<NativeProps>>) => void;
  goForward: (viewRef: React.ElementRef<HostComponent<NativeProps>>) => void;
  reload: (viewRef: React.ElementRef<HostComponent<NativeProps>>) => void;
  stopLoading: (viewRef: React.ElementRef<HostComponent<NativeProps>>) => void;
  injectJavaScript: (
    viewRef: React.ElementRef<HostComponent<NativeProps>>,
    javascript: string,
  ) => void;
  requestFocus: (viewRef: React.ElementRef<HostComponent<NativeProps>>) => void;
  postMessage: (viewRef: React.ElementRef<HostComponent<NativeProps>>, data: string) => void;
  loadUrl: (viewRef: React.ElementRef<HostComponent<NativeProps>>, url: string) => void;
  clearFormData: (viewRef: React.ElementRef<HostComponent<NativeProps>>) => void;
  clearCache: (
    viewRef: React.ElementRef<HostComponent<NativeProps>>,
    includeDiskFiles: boolean,
  ) => void;
  clearHistory: (viewRef: React.ElementRef<HostComponent<NativeProps>>) => void;
}

export const Commands = codegenNativeCommands<NativeCommands>({
  supportedCommands: [
    'goBack',
    'goForward',
    'reload',
    'stopLoading',
    'injectJavaScript',
    'requestFocus',
    'postMessage',
    'loadUrl',
    'clearFormData',
    'clearCache',
    'clearHistory',
  ],
});

export default codegenNativeComponent<NativeProps>('RNCWebViewAndroid', {
  excludedPlatforms: ['iOS'],
}) as HostComponent<NativeProps>;
