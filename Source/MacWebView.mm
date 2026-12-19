// Studio's web views start out white until their page first draws (a second or so). This makes them
// see-through instead, so the window's own background (the page's color, saved from last time) shows.
#import <Cocoa/Cocoa.h>
#import <WebKit/WebKit.h>

static bool clearWebViewsIn (NSView* v, NSColor* bg)
{
    bool found = false;
    if ([v isKindOfClass: [WKWebView class]])
    {
        WKWebView* w = (WKWebView*) v;
        @try { [w setValue: @NO forKey: @"drawsBackground"]; } @catch (NSException*) {}
        if (@available (macOS 12.0, *))
            w.underPageBackgroundColor = bg;
        found = true;
    }
    for (NSView* s in v.subviews)
        if (clearWebViewsIn (s, bg))
            found = true;
    return found;
}

bool studioClearWebViews (void* nativeView, float r, float g, float b)
{
    NSView* v = (NSView*) nativeView;
    if (v == nil)
        return false;
    NSColor* bg = [NSColor colorWithSRGBRed: r green: g blue: b alpha: 1.0];
    if (v.window != nil)
        v.window.backgroundColor = bg;
    return clearWebViewsIn (v, bg);
}
