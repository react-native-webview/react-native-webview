// Calls the component's render function directly with a minimal hooks stub,
// so the test does not need a renderer.
jest.mock('react', () => {
  const actual = jest.requireActual('react');
  return {
    ...actual,
    useCallback: (fn) => fn,
    useEffect: () => {},
    useImperativeHandle: () => {},
    useMemo: (fn) => fn(),
    useRef: (value) => ({ current: value }),
    useState: (value) => [typeof value === 'function' ? value() : value, jest.fn()],
  };
});

jest.mock('../RNCWebViewNativeComponent', () => ({
  __esModule: true,
  default: 'RNCWebView',
  Commands: {},
}));

jest.mock('../NativeRNCWebViewModule', () => ({
  __esModule: true,
  default: { shouldStartLoadWithLockIdentifier: jest.fn() },
}));

import WebView from '../WebView.macos';

const renderNativeWebView = (props) => {
  const tree = WebView.render({ source: { uri: 'https://example.com' }, ...props }, null);
  return tree.props.children[0];
};

describe('WebView.macos', () => {
  test('onContentProcessDidTerminate is forwarded to the handler', () => {
    const onContentProcessDidTerminate = jest.fn();
    const nativeWebView = renderNativeWebView({ onContentProcessDidTerminate });
    const event = { nativeEvent: { url: 'https://example.com' } };

    nativeWebView.props.onContentProcessDidTerminate(event);

    expect(onContentProcessDidTerminate).toHaveBeenCalledTimes(1);
    expect(onContentProcessDidTerminate).toHaveBeenCalledWith(event);
  });
});
