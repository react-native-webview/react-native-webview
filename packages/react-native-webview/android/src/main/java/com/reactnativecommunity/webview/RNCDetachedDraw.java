package com.reactnativecommunity.webview;

/**
 * Decides whether drawing a WebView that is detached from its window would crash the app.
 *
 * A detached WebView cannot use Chromium's hardware path. On a hardware canvas, Chromium renders
 * it into one ARGB_8888 bitmap the size of the view, capped at the canvas's maximum bitmap size,
 * and draws that bitmap into the canvas. The canvas refuses a bitmap over 100 MB (150 MB from
 * Android 15) by throwing, and the throw happens inside Chromium's native draw, where it cannot
 * be caught.
 */
final class RNCDetachedDraw {

    private static final long MEGABYTE = 1024 * 1024;
    private static final int ANDROID_15 = 35;

    private RNCDetachedDraw() {}

    /**
     * @param width the WebView's width in pixels
     * @param height the WebView's height in pixels
     * @param maxBitmapWidth {@code Canvas.getMaximumBitmapWidth()} of the canvas drawn into
     * @param maxBitmapHeight {@code Canvas.getMaximumBitmapHeight()} of the canvas drawn into
     * @param sdkInt {@code Build.VERSION.SDK_INT}
     */
    static boolean exceedsBitmapLimit(int width, int height, int maxBitmapWidth, int maxBitmapHeight, int sdkInt) {
        long bitmapBytes = (long) Math.min(width, maxBitmapWidth) * Math.min(height, maxBitmapHeight) * 4;
        long limit = (sdkInt >= ANDROID_15 ? 150 : 100) * MEGABYTE;
        return bitmapBytes > limit;
    }
}
