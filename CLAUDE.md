# Guitar Practice Studio — notes for Claude Code

## What this is
- A desktop guitar practice app for Windows and Mac.
- C++ with JUCE (Source/Main.cpp, AudioEngine.h, Metronome.h, TabSynth.h): window, audio interface (ASIO on Windows), VST3/AU plugin hosting, the metronome and tab playback.
- The screens are HTML/JS in web/, shown in JUCE's web view (WebView2 on Windows).
- Built with CMake. GitHub Actions (.github/workflows/release.yml) builds the Windows installer and the Mac .dmg on every push to main; the app updates itself.
- License: AGPLv3 (JUCE used under AGPLv3). Studio must stay free and fully functional for free: no paid tools or sounds required.
- Must work on both Mac and Windows.

## Hard requirements
- Every sound (guitar through the plugin, metronome, tab playback) goes out the SAME audio interface Studio uses, on ONE clock, so everything stays in sync.
- Rejected ideas, don't reintroduce: MIDI out to an external drum app; MIDI into a guitar/amp VST to "play" tabs (it doesn't sound like a real guitar through an amp sim).

## How it fits together
- The metronome (built-in sounds, user samples, pattern rows, triplets, tempo ladder) runs in the C++ engine (Source/Metronome.h), which owns the clock. The page (web/index.html) sends commands and gets the beat position back.
- Tab: alphaTab 1.9.0 (MPL-2.0, vendored in web/vendor/alphatab) draws the tab in web/tab.html and moves the cursor. Studio plays the tab's notes in C++ (Source/TabSynth.h, TinySoundFont with web/vendor/soundfont/MuseScore_General-guitars.sf3), on the metronome's clock, out the same interface.
- Keep alphaTab's "alphaTab.net" attribution in rendered scores.
- web/studio.js runs only in Studio: What's new (STUDIO_CHANGES, its top version must match CMakeLists.txt), Settings additions, the bridge to C++.
- Temporary diagnostics go in TODO.md under "Remove before release"; check it before every push to main.

## Working rules
- The user verifies by playing guitar through the real interface; say what you could and couldn't test.
- Mockups show every control the real screen has (all modes, settings, buttons), even ones that can't work in a mockup. Never leave a control out or gray it out.
- Pushing to `test` is fine anytime (it only builds the separate Test app). Never push to `main` (the public app users update from) without the user's go-ahead.
- Tell the user when you make an assumption they didn't ask for.
- American spelling everywhere (color, practice, license, gray, labeled): app text, comments, docs and messages to the user.
- Free tab editing for users without Guitar Pro: TuxGuitar (separate app, LGPL); it can't be embedded in Studio.
