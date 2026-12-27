package com.reactnativecommunity.webview;

import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;

import android.view.MotionEvent;

import org.junit.Test;

public class RNCWebViewStylusTest {

    @Test
    public void stylusTipAndEraserAreStylusTools() {
        assertTrue(RNCWebView.isStylusToolType(MotionEvent.TOOL_TYPE_STYLUS));
        assertTrue(RNCWebView.isStylusToolType(MotionEvent.TOOL_TYPE_ERASER));
    }

    @Test
    public void otherToolsAreNotStylusTools() {
        assertFalse(RNCWebView.isStylusToolType(MotionEvent.TOOL_TYPE_FINGER));
        assertFalse(RNCWebView.isStylusToolType(MotionEvent.TOOL_TYPE_MOUSE));
        assertFalse(RNCWebView.isStylusToolType(MotionEvent.TOOL_TYPE_UNKNOWN));
    }
}
