package com.reactnativecommunity.webview;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertNull;

import org.junit.Test;

public class URLUtilTest {

    // Defect regression tests (Issue #4073)

    @Test
    public void malformedTrailingPercentWithLegacyFallbackFallsBackToLegacyFilename() {
        assertEquals(
                "fallback.txt",
                URLUtil.parseContentDisposition(
                        "attachment; filename=\"fallback.txt\"; filename*=UTF-8''report%"));
    }

    @Test
    public void malformedIncompletePercentEscapeWithLegacyFallbackFallsBackToLegacyFilename() {
        assertEquals(
                "fallback.txt",
                URLUtil.parseContentDisposition(
                        "attachment; filename=\"fallback.txt\"; filename*=UTF-8''report%2"));
    }

    @Test
    public void malformedInvalidHexEscapeWithLegacyFallbackFallsBackToLegacyFilename() {
        assertEquals(
                "fallback.txt",
                URLUtil.parseContentDisposition(
                        "attachment; filename=\"fallback.txt\"; filename*=UTF-8''report%zz.txt"));
    }

    @Test
    public void malformedTrailingPercentWithoutLegacyFallbackReturnsNull() {
        assertNull(URLUtil.parseContentDisposition("attachment; filename*=UTF-8''report%"));
    }

    @Test
    public void malformedIncompletePercentEscapeWithoutLegacyFallbackReturnsNull() {
        assertNull(URLUtil.parseContentDisposition("attachment; filename*=UTF-8''report%2"));
    }

    @Test
    public void malformedInvalidHexEscapeWithoutLegacyFallbackReturnsNull() {
        assertNull(URLUtil.parseContentDisposition("attachment; filename*=UTF-8''report%zz.txt"));
    }

    // Existing functionality preservation tests

    @Test
    public void parsesStandardQuotedFilename() {
        assertEquals(
                "report.pdf",
                URLUtil.parseContentDisposition("attachment; filename=\"report.pdf\""));
    }

    @Test
    public void parsesUnquotedFilename() {
        assertEquals(
                "report.pdf",
                URLUtil.parseContentDisposition("attachment; filename=report.pdf"));
    }

    @Test
    public void parsesFilenameContainingSpaces() {
        assertEquals(
                "my report.pdf",
                URLUtil.parseContentDisposition("attachment; filename=\"my report.pdf\""));
    }

    @Test
    public void decodesUtf8ExtendedFilename() {
        assertEquals(
                "\u30c6\u30b9\u30c8-\u00e4.html",
                URLUtil.parseContentDisposition(
                        "attachment; filename=\"fallback.html\"; filename*=UTF-8''%E3%83%86%E3%82%B9%E3%83%88-%C3%A4.html"));
    }

    @Test
    public void decodesIso88591ExtendedFilename() {
        assertEquals(
                "foo-\u00e4.html",
                URLUtil.parseContentDisposition(
                        "attachment; filename=\"fallback.html\"; filename*=ISO-8859-1''foo-%E4.html"));
    }

    @Test
    public void decodesValidPercentEncodedExtendedFilename() {
        assertEquals(
                "hello world!.txt",
                URLUtil.parseContentDisposition(
                        "attachment; filename*=UTF-8''hello%20world%21.txt"));
    }

    @Test
    public void prefersExtendedFilenameOverLegacyFilename() {
        assertEquals(
                "preferred.txt",
                URLUtil.parseContentDisposition(
                        "attachment; filename=\"legacy.txt\"; filename*=UTF-8''preferred.txt"));
    }

    @Test
    public void unsupportedCharsetWithLegacyFallbackFallsBackToLegacyFilename() {
        assertEquals(
                "fallback.txt",
                URLUtil.parseContentDisposition(
                        "attachment; filename=\"fallback.txt\"; filename*=X-UNKNOWN-CHARSET''foo%20bar.txt"));
    }

    @Test
    public void unsupportedCharsetWithoutLegacyFallbackReturnsNull() {
        assertNull(
                URLUtil.parseContentDisposition(
                        "attachment; filename*=X-UNKNOWN-CHARSET''foo%20bar.txt"));
    }

    @Test
    public void preservesLiteralPercentInLegacyFilename() {
        assertEquals(
                "a%b.txt",
                URLUtil.parseContentDisposition("attachment; filename=\"a%b.txt\""));
    }

    @Test
    public void preservesUrlDecoderPlusSignBehaviorInExtendedFilename() {
        assertEquals(
                "a b.txt",
                URLUtil.parseContentDisposition("attachment; filename*=UTF-8''a+b.txt"));
    }

    @Test
    public void decodesEncodedPlusSignInExtendedFilename() {
        assertEquals(
                "a+b.txt",
                URLUtil.parseContentDisposition("attachment; filename*=UTF-8''a%2Bb.txt"));
    }

    @Test
    public void handlesEmptyOrAbsentFilenameParameters() {
        assertNull(URLUtil.parseContentDisposition("attachment"));
        assertNull(URLUtil.parseContentDisposition("attachment;"));
        assertEquals("", URLUtil.parseContentDisposition("attachment; filename=\"\""));
    }

    @Test
    public void returnsNullForNonMatchingContentDispositionHeaders() {
        assertNull(URLUtil.parseContentDisposition("inline"));
        assertNull(URLUtil.parseContentDisposition("inline; filename=\"view.pdf\""));
        assertNull(URLUtil.parseContentDisposition(""));
    }
}
