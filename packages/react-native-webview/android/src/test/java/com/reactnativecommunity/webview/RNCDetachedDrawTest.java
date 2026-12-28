package com.reactnativecommunity.webview;

import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;

import org.junit.Test;

public class RNCDetachedDrawTest {

    private static final int ANDROID_14 = 34;
    private static final int ANDROID_15 = 35;
    private static final int MAX = 16384;

    @Test
    public void screenSizedWebViewIsDrawn() {
        assertFalse(RNCDetachedDraw.exceedsBitmapLimit(1080, 2400, MAX, MAX, ANDROID_14));
        assertFalse(RNCDetachedDraw.exceedsBitmapLimit(1080, 2400, MAX, MAX, ANDROID_15));
    }

    @Test
    public void bitmapIsCappedAtTheCanvasMaximum() {
        // 1080 x 31500 is 136 MB, but Chromium caps the height at 16384: 71 MB.
        assertFalse(RNCDetachedDraw.exceedsBitmapLimit(1080, 31500, MAX, MAX, ANDROID_14));
        // With a canvas that allows the full height, the same view is over the limit.
        assertTrue(RNCDetachedDraw.exceedsBitmapLimit(1080, 31500, 32768, 32768, ANDROID_14));
    }

    @Test
    public void limitIs100MbBeforeAndroid15() {
        // 1800 x 16384 x 4 = 118 MB
        assertTrue(RNCDetachedDraw.exceedsBitmapLimit(1800, 31500, MAX, MAX, ANDROID_14));
        // 1600 x 16384 x 4 = exactly 100 MB, which is still allowed
        assertFalse(RNCDetachedDraw.exceedsBitmapLimit(1600, 16384, MAX, MAX, ANDROID_14));
    }

    @Test
    public void limitIs150MbFromAndroid15() {
        // 118 MB
        assertFalse(RNCDetachedDraw.exceedsBitmapLimit(1800, 31500, MAX, MAX, ANDROID_15));
        // 2600 x 16384 x 4 = 170 MB
        assertTrue(RNCDetachedDraw.exceedsBitmapLimit(2600, 31500, MAX, MAX, ANDROID_15));
        // 1344 x 30525 x 4 = 164 MB, on a canvas that allows the full height
        assertTrue(RNCDetachedDraw.exceedsBitmapLimit(1344, 30525, 32768, 32768, ANDROID_15));
    }
}
