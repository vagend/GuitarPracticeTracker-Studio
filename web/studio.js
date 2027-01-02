// Studio additions to its practice screens (web/index.html).

// Dropdown lists drawn in the color scheme (web/selects.js).
(function () { var s = document.createElement('script'); s.src = 'selects.js'; document.head.appendChild(s); })();

// Studio's own "What's new" list (newest first). Keep the top entry's version
// the same as the VERSION in CMakeLists.txt.

window.STUDIO_CHANGES = [
  ['0.9.20', 'Jan 2, 2027', [
    'Fretboard Trainer: Buzz when I play a wrong note (in its settings). A short low buzz through your audio interface, so you know it’s still waiting without looking at the screen.',
  ]],
  ['0.9.19', 'Dec 29, 2026', [
    'Tempo ladder with tab: during a count-in, the tab already jumps to where the loop starts, so you can see what’s coming.',
  ]],
  ['0.9.18', 'Dec 28, 2026', [
    'Community: Settings › Community opens Studio’s community page, where you can share exercises and routines, ask questions and suggest ideas.'
  ]],
  ['0.9.17', 'Dec 27, 2026', [
    'Load practice: tick exercises on the Exercises page and click Load practice to add them to today’s practice. Their schedules don’t change; ✕ takes one off.'
  ]],
  ['0.9.16', 'Dec 26, 2026', [
    'The list of what’s scheduled today no longer has a heading line, so it takes less room.',
    'Today’s goal at the top of the Practice page is the day’s scheduled time when that’s more than your daily goal in Settings.'
  ]],
  ['0.9.15', 'Dec 24, 2026', [
    'Times a day: an exercise can be practiced more than once a day, for its time goal each time. Set it next to the time goal in Edit exercise.',
    'Still to practice today lists every time (“1 of 2”, “2 of 2”). First times come in your practice order, then second times; drag any row to make your own order, and it’s remembered.',
    'Still to practice today scrolls when it’s long, so it doesn’t fill the screen.',
    'On the countdown, picking a scheduled exercise from the exercise menu sets the clock to what’s left of its time goal, as clicking it in Still to practice today does.',
    'When an exercise’s time goal is reached while the timer runs (a longer countdown, or the stopwatch), the timer stops there with the chime and the log form, as when a countdown ends.',
    'The tab cursor keeps time: it reaches each note as it plays, instead of moving at an even speed across the bar (fast notes take more room on the page than slow ones).'
  ]],
  ['0.9.14', 'Dec 21, 2026', [
    'Log: each entry shows the exercise name on its own with the technique in its own column, like the Exercises page, plus the part of the tab you practiced (for example Bar 15 beats 3\u20134) when it wasn\u2019t the whole tab. Saved from now on, so older entries don\u2019t have it.',
  ]],
  ['0.9.13', 'Dec 21, 2026', [
    'Exercises page: a small \u25B6 before each exercise\u2019s name opens it for practice (it replaces the Open button), so rows take less room.',
  ]],
  ['0.9.12', 'Dec 20, 2026', [
    'Countdown: a time you type into the clock is what the clock shows, even when the timer already has time on it (that time still counts when you log).',
  ]],
  ['0.9.11', 'Dec 20, 2026', [
    'Exercises page: the exercise names keep enough room to read, and Last practiced shows the session type (like Tempo Ladder) under the date instead of next to it.',
  ]],
  ['0.9.10', 'Dec 19, 2026', [
    'Windows: drop-down lists open at their full size, without a cramped box and scroll bars.',
  ]],
  ['0.9.9', 'Dec 19, 2026', [
    'Starting up is much faster with an exercise folder: Studio only reads the exercise files that changed since last time, and reads them without freezing the window.',
    'Starting up: the tab sounds are unpacked in the background, so the window doesn\u2019t wait for them.',
    'Starting up: the window shows your color scheme straight away instead of a white screen, and your amp plugin loads just after the page appears.',
  ]],
  ['0.9.8', 'Dec 18, 2026', [
    'Open tab becomes Close tab while the tab window is open.',
    'Still to practice today: the exercise, its schedule and its technique each have their own column, lined up. Drag a column heading (Exercise, Schedule, Technique) to change their order. The exercise menu on the Practice page shows just the names, since it\u2019s already grouped by technique.',
    'Practice order: Still to practice today keeps one order, whichever routine is selected. Change it by dragging the \u283F handle there, or on the Exercises page: click the # column, then drag. The exercise you drag is highlighted.',
    'Exercises page: tick two or more exercises and click Edit\u2026 to change them together: days, time goal, technique, beats per bar, goal tempo, ladder settings, metronome and archived. Only what you change is set on all of them; the rest stays as each one has it. \u201cNo days\u201d takes them off the schedule.',
    'Routines are now just lists of exercises: each exercise has one schedule and time goal, the same whether you look at it through a routine or All exercises. Exercises that had a different schedule in a routine take the routine\u2019s (the routine that was on wins, then the one furthest down the list).',
    'Mac: \u2318Z and \u21e7\u2318Z undo and redo typing in text boxes.'
  ]],
  ['0.9.7', 'Dec 17, 2026', [
    'Default plugin: load a plugin on an exercise, click \u25be and choose \u201cMake default\u201d. Exercises without a plugin of their own use it, with its settings; changing its settings on one of them changes the default. \u201cKeep for this exercise only\u201d gives an exercise its own copy, and \u201cNo plugin for this exercise\u201d keeps it raw. Settings \u203a Audio shows the default and can clear it.',
    'Exercise folder: your own metronome sounds go along with the exercises (5 MB each at most), so a pattern doesn\u2019t show missing sounds in the other app; it adds the sound to your sounds there. Sounds from your sound folders work too: the other app adds that sound folder.'
  ]],
  ['0.9.6', 'Dec 17, 2026', [
    'Exercise folder (Settings): keep your exercises and routines as files in a folder you choose. Point the Test app and the regular app at the same folder and they share them; a change in one shows up in the other within a few seconds. When you choose the folder, Studio asks whether to move the exercises you already have into it. Your practice log stays in each app.',
    'Chunking: hold S and drag across notes in the tab window to loop just that chunk. It loops in whole beats (from the beat your first note is in to the end of the beat your last note ends in), so the click stays steady, and only the notes you picked play. The label shows the chunk, the notes and how many beats it loops. The tempo ladder works on a chunk like on bars; its count-in is one full bar, then the chunk starts right away.',
    'Hold S and click a bar to select that bar; drag from the first note of a bar to the last note of a bar to select whole bars.',
  ]],
  ['0.9.5', 'Dec 17, 2026', [
    'Tab window: click a bar to play from there. While playing, Studio goes there right away; when stopped, Play starts there. The selected bars (your loop) stay as they are: from a bar before the loop it plays on into the loop; from a bar after it, to the end of the tab and then the loop. Only holding S changes the loop. During the tempo ladder, click inside the loop.',
    'Tab window: hold S and click or drag to select bars to loop. Let go of S and clicks play from a bar again. The Select bars button still works without S.',
  ]],
  ['0.9.4', 'Dec 16, 2026', [
    'Hear tab plays the whole band: bass, drums and the tab\u2019s other tracks, with the MuseScore sounds, out your interface in time with the metronome. The track you\u2019re viewing (your part) starts off so you can play it yourself. Choose which tracks play, and their volumes, with Tracks in the tab window. While the tab\u2019s drums play, the metronome keeps quiet, except the count-in.',
    'Metronome: the gold rings on the beat numbers are gone. The circles just number the beats and light up the one playing.',
    'Metronome pattern: when a bar wraps onto a second line, the row names start that line with its beats, instead of being left at the end of the line above.',
    'Hear tab starts and stops right away, in the middle of a bar, instead of at the next bar. The Use tab and Hear tab switches always show when an exercise has a tab; turning Hear tab on also turns on Use tab, and turning Use tab off silences the tab.',
    'Metronome: rows are now any sound you like, 1 to 8 rows per exercise. There\u2019s no Drum kit or Classic click choice any more: clicks, the built-in kick, snare and hi-hat, the MuseScore drums, your sound folders and your own sounds are all in every row\u2019s list. Add a row with + Row, remove it with \u2715.',
    'Metronome: click a row\u2019s name to pick its sound. The picker has a Find box, \u25b6 to listen before you choose, your recently used sounds first, and Add your own sound\u2026 and Add a sound folder\u2026 at the bottom.',
    'Metronome: Click, Basic drums and Backbeat are ready-made patterns you can try without losing your own: Custom brings back this exercise\u2019s own pattern. Tapping a square or changing a row turns what you see into the Custom pattern. Use as my default makes new exercises start with this pattern, and Copy from another exercise\u2026 copies one you already made.',
    'Metronome: Sounds & options starts with the mix: a volume and \u25b6 for each sound this exercise plays. Below that are your sound folders (now several), the hi-hat setting and your own sounds, with no limit on how many.',
    'Metronome: the sound picker is a big window in the middle of the screen, in two columns, and scrolling it no longer scrolls the page behind it.',
    'Metronome: Master and Tab playback volume are only in the Mixer at the top now, not repeated under Sounds & options.',
    'Metronome: your existing exercises convert automatically. Classic click exercises get click rows; drum kit exercises get kick, snare and hi-hat rows with the same hits, plus any rows you added.',
    'Metronome: sound folders. Pick \u201cAdd a sound folder\u2026\u201d in any row\u2019s sound picker once, and every sound file in that folder (grouped by subfolder) is in every sound list. No more browsing to each file.',
    'Metronome: your own hi-hat sounds cut each other off like the built-in ones. When you add a sound, Studio asks once whether it\u2019s a hi-hat (not when its name says \u201chat\u201d or \u201cHH\u201d). Change it later with the Hi-hat line under Sounds & options.',
    'Sharing: exercises that use your own or folder sounds include those sounds (up to 2 MB each), and they\u2019re added to the other person\u2019s sounds. A bigger sound keeps its name, so the row shows \u201cName (missing)\u201d and they can pick a replacement.',
    'Sharing: a shared file is named \u201c(exercise)\u201d or \u201c(exercises)\u201d; only Save as routine names it \u201c(routine)\u201d.',
    'Metronome: Division is what you see and what plays. A Custom pattern keeps finer hits when you switch to a coarser division (\u2022\u2022 marks them) and plays them again when you switch back. Drag out a rhythm at quarter notes, then add triplets.',
    'Metronome: the hi-hats are one instrument: a new hi-hat hit (closed, pedal, open, or the Minor row\u2019s built-in hi-hat) cuts off an open hi-hat that\u2019s still ringing.',
    'Metronome: bars of the pattern sit side by side when there\u2019s room, and the pattern can be folded away (click Pattern).',
    'Metronome pattern: the row names line up with the squares again, and every line of squares has its own (with several bars, or when they wrap).',
    'Play, Pause and Stop answer every mouse click on the Mac (some clicks used to be ignored).',
    'Metronome: Division goes down to 32nds, with a Triplets checkbox (8th, 16th or 32nd triplets).',
    'Metronome: each exercise keeps its own beats per bar and division. Edit exercise shows the same settings, so there\u2019s one place to change them.',
    'Metronome: the pattern is as long as the exercise. Set Length to 2 bars and the grid shows 2 bars of your beats per bar to fill in; with Use tab on, it\u2019s as long as the tab bars you play (up to 8 bars). Each tab bar plays its part of it.',
    'Tempo ladder: count-ins are one bar of your beats per bar, and changing Count-in between repeats works again.',
    'Tempo ladder: clicking a tempo while it runs goes to that tempo right away (it used to wait for the bar to finish, and could land several steps off). It starts from the top of the exercise, after your count-in if you set one. The previous and next buttons work the same way.',
    'Count-ins: the beat circles and the pattern stay still while it counts in; a Count-in tag counts the clicks instead.',
    'Clearer words: bars instead of measures, and Goal unit instead of Measure label.',
    'The Exercise card on the Practice page shows the exercise\u2019s technique.',
    'Exercises: a Load shared… button opens exercises or a routine someone shared with you, and adds them to your exercises. Import backup also accepts those files now.',
    'Exercises: each exercise in the list has an Open button that takes you to practice it.',
    'Edit exercise: the Type it… option for tabs is gone (tabs you already typed still work). Use Open file… with a Guitar Pro, TuxGuitar or MusicXML file.',
    'Chord finder: power chords, sus2, sus4, sixth chords and add9 as well as triads and sevenths. Changing the chord type, key or scale keeps each chord in the same place on the neck.',
    'Tab window: holding down S or Space no longer makes the Mac beep.'
  ]],
  ['0.9.3', 'Dec 8, 2026', [
    'Tab window: S (Select bars), Space and Esc work as soon as the window is in front, and right after you use one of its dropdowns.',
    'Tab window: the controls at the top stay in view when you scroll down a long tab.',
    'Tempo ladder: each exercise sets where its ladder starts (down to 40%), its step (10% to 1%), and its own step from 100% to 110% (5% to 1%).',
    'Tempo ladder: every bar is labeled; with many steps the ladder scrolls sideways.',
    'Play and Pause: pressing Space after clicking Play no longer undoes it on the Mac, and Play no longer sometimes misses the first click.',
    'Tempo ladder: changing the ladder max or any ladder setting takes effect right away, even while the ladder plays.',
    'Tempo ladder: when it finishes and keeps going, it uses the count-in between repeats.',
    'Tempo ladder: before you press Play, click a tempo to start there, and click it again (or double-click) to hold at it.',
    'Hear tab: bends now bend, also on notes tied over a bar line, and each string bends on its own. A looped bar that ends with a tied note restarts cleanly.',
    'Hear tab: hammer-ons and pull-offs play legato (the note keeps ringing and changes pitch) instead of being picked, and vibrato wobbles the pitch.',
    'Practice: drag the exercises in \u201cStill to practice today\u201d into the order you want. A routine keeps its own order.',
    'Practice: the timer and its buttons sit in a bar under the menu and stay in view while you scroll. Leaving the Practice page pauses it; “Paused” at the top right takes you back.',
    'Practice: pick a routine right on the Exercise card.',
    'The menu is now Practice, Fretboard, Exercises, Log, Stats. Mixer and Mute input line up with it.',
    'Exercises: a Share button saves the ticked exercises, or the routine you have open, as a file anyone can load.',
    'Hear tab: better guitar sound. Tabs now play with MuseScore General\u2019s guitars, basses and drums (free, MIT license).',
    'Hear tab: a Sound menu in the tab window plays the tab as in the file (its Guitar Pro instrument) or with any guitar or bass. Each exercise keeps its choice.',
    'Hear tab works with Metronome off: Play runs the tab without clicks.',
    'A shared routine whose plugin you don\u2019t have says so once per exercise, not every time you open it.',
    'Fretboard Trainer: the note score colors get stricter as you practice (2 s starts green; after 1,500 right answers it\u2019s red), and each box shows your last 10 right answers.',
    'Fretboard Trainer: scale positions keep the whole neck in view with a box around the position. The left and right arrow keys move the box, or the chord shapes in Chord finder.',
    'Fretboard Trainer: Mute guitar is in the top bar, on every tab.'
  ]],
  ['0.9.1', 'Dec 3, 2026', [
    'Fretboard Trainer: new Scales tab. 12 scales in any key, on the whole neck (pick the strings) or in boxes and 3-notes-per-string positions. Show them, name the notes, find them, or play them on your guitar.',
    'Fretboard Trainer: Scale finder (click notes on the neck to see which keys and scales they fit) and Chord finder (pick a key, then click its chords to see their shapes on the neck).',
    'Fretboard Trainer: Notes can stick to one key, and the notes you find hardest come up more often.',
    'Fretboard Trainer: Settings \u2192 Instrument picks 6, 7 or 8-string guitar, or 4 or 5-string bass.',
    'Fretboard Trainer: Settings \u2192 Tuning picks the same tunings as the Tuner (Drop D, half step down, open tunings, Drop A and more), or \u201cSame as the Tuner\u201d.',
    'When an update is ready, Studio shows what\u2019s new in it. You can update now, wait, or skip that build.'
  ]],
  ['0.9.0', 'Nov 25, 2026', [
    'The metronome now plays in Studio\u2019s audio engine: through your audio interface, on the same clock as your guitar.',
    'Hear the tab: Studio plays the exercise\u2019s tab along with the metronome, at the tempo it\u2019s playing, while the tab window is open.',
    'Mixer (next to Mute input): the levels of the metronome, your guitar, the tab and the chime. Double-click a slider for 100%.',
    'With no audio interface connected, the metronome and tab play through your computer. With one connected, Studio uses it.',
    'Exercises can have a schedule (days of the week) and a time goal. Practice shows what\u2019s still to practice today; click one to count down the time left.',
    'Routines: tick exercises and Save as routine to make a file you can share. Load one to practice just its exercises; All exercises brings back the rest.',
    'Click the timer to type a countdown. Switching exercises keeps the time you\u2019ve done, and Finish & log works without starting the timer.',
    'Export backup and CSV ask where to save; Import backup can merge into what you have.',
    'The Fretboard Trainer logs its own time and has its own schedule. Settings \u2192 Practice can hide it, or draw the neck left-handed.',
    'Settings sections fold, Stats can include archived exercises, and clicking the logo shows the app\u2019s About window.'
  ]],
  ['0.8.0', 'Nov 20, 2026', [
    'Tabs: give an exercise a tab in Edit exercise (Guitar Pro, MusicXML or Capella file, or type it). Open tab shows it in its own window.',
    'With Use tab on (on the Exercise card), the tab\u2019s tempo is the goal, the bars you select in the tab are the tempo ladder\u2019s length, and the metronome follows the tab\u2019s time signatures and tempo changes. Use tab off brings back the exercise\u2019s own settings.',
    'Exercises: click a column heading to sort by it, again to reverse.',
    'Saving an exercise you opened no longer makes a copy of it, and Studio won\u2019t save two exercises with the same name, technique and subdivision.',
    'Edit in tab editor opens the exercise\u2019s tab file in your tab editor (Settings \u2192 Tab editor, or your computer\u2019s default). When you save it there, Studio reloads it and keeps your selected bars.',
    'Settings \u2192 Color scheme \u2192 Tab colors: follow the color scheme or white paper. Tabs are drawn by alphaTab (alphatab.net).'
  ]],
  ['0.7.1', 'Nov 19, 2026', [
    'With an exercise\u2019s Metronome switch off, the metronome doesn\u2019t run at all (it used to keep flashing the beats silently). Switching it on or off while you practice starts or stops it.',
    'If your audio interface is switched off or unplugged, Studio turns audio off instead of switching to the computer\u2019s own microphone and speakers (which could howl through an amp plugin), says so, and reconnects on its own when the interface is back.',
    'Every dropdown list (metronome, exercises, log filters, dialogs, Fretboard Trainer settings, suggestion boxes) opens in your color scheme instead of the system\u2019s colors.',
    'Fretboard Trainer note scores use your color scheme\u2019s colors, so the text is always readable.',
    'Mac: updating from inside Studio now works and reopens Studio (the update script was being written with Windows line endings). A log is kept in ~/Library/Logs.',
    'Clicking the version number shows What\u2019s new from the top (it was hidden under the header bar).',
    'The selected menu tab no longer has a line across its top.',
    'Fretboard Trainer voice spellings: press Enter in any box to hear it, tick flat or sharp to hear \u201cA flat\u201d and so on, and pick from suggested spellings (also listed under Spelling ideas).',
    'If your audio interface can\u2019t be opened when Studio starts (for example right after an update), Studio keeps trying and never replaces your saved choice; the exercise\u2019s plugin loads as soon as the interface opens.',
    'Switching exercises with time on the clock asks in a dialog: Log it, Discard and switch, or Cancel.',
    'Mute input sits just left of Tuner, and the mute buttons keep their words and size when on.',
    'No scroll bar in the Fretboard Trainer settings.'
  ]],
  ['0.7.0', 'Nov 19, 2026', [
    'Mute input, in the top bar next to Tuner, turns your audio interface\u2019s input off completely: no sound, no level, nothing listening.',
    'Mute guitar is in the Fretboard Trainer (top right): the trainer still hears you, you just don\u2019t hear yourself. It only applies in the trainer.',
    'The Practice page no longer has a Mute button or input meter; the input meter is in Settings \u2192 Audio.',
    'All Fretboard Trainer settings are in Settings. The trainer listens whenever it\u2019s running, so the Start listening button is gone, and Start lights up while running like other buttons.',
    'Mute buttons follow the color scheme.'
  ]],
  ['0.6.0', 'Nov 19, 2026', [
    'A Mute button for your guitar in the top bar, next to Tuner.',
    'Settings has a Privacy section that lists what Studio uses, and a switch for checking for updates at startup.',
    'Tuner and trainer settings (A4 reference, input boost, noise gate) are back in Settings.',
    'Studio\u2019s own windows (Audio settings, Scan for plugins) and their title bars follow the color scheme.',
    'Plugin windows always open with their title bar on screen.',
    'Space always plays and pauses, even after clicking a button; and if the timer is running without the metronome, Play starts the metronome.'
  ]],
  ['0.5.1', 'Nov 19, 2026', [
    'Metronome patterns are Basic, Backbeat, Custom and Clear. Each exercise remembers its choice, and Custom is that exercise\u2019s own grid: tap the squares and it\u2019s kept with the exercise.',
    'The Tuner tab listens through Studio\u2019s audio interface instead of the computer\u2019s microphone.',
    'The tempo graph bars respond to every click.',
    'The metronome always stops when a countdown runs out or a session is discarded; the \u201cStart and stop with the practice timer\u201d setting is gone.',
    'Tempo ladder: click a bar before pressing Play to start the ladder from that step.',
    'Holding on a tempo ladder step just shows \u201cholding\u201d in blue; the bars no longer shift.',
    'Fixes for the Brass scheme: themed effort-level boxes, effort colors from easy to hard, and brass sliders, checkboxes and links. The Fretboard Trainer\u2019s fret numbers are no longer cut off.'
  ]],
  ['0.5.0', 'Nov 19, 2026', [
    'New Studio icon: the practice pick as a tarnished brass pocket watch, with real gears behind the dial.',
    'New Brass color scheme with polished-brass buttons, now the default. Your old scheme is still in Settings \u2192 Color scheme.'
  ]],
  ['0.4.0', 'Nov 18, 2026', [
    'Studio is built for Windows and Mac on GitHub and updates itself: when a newer build is out, Studio offers it, and Settings → Studio has Check for updates.',
    'Windows: ASIO audio interfaces are supported for low latency.',
    'Each exercise has a Metronome setting (the switch on the Exercise card, or Edit exercise). Turn it off for jamming: Play then runs only the practice timer.',
    'The Fretboard Trainer hears your guitar through Studio\u2019s audio interface, and its Mute button silences your guitar in Studio\u2019s output.',
    'The trainer\u2019s third mode is called Play the note, and the voice says E as \u201ce\u201d.'
  ]],
  ['0.3.0', 'Nov 18, 2026', [
    'One Play/Pause and Stop in the Metronome card run the metronome, the tempo ladder and the practice timer. Space plays and pauses.',
    'The Tempo ladder is a switch. The ladder graph is always shown: with the switch off, click a bar to pick a percentage of your goal; with it on, it shows your place in the ladder, click a bar to jump there, and click the current bar to hold that tempo (blue).',
    'Switching Stopwatch/Countdown with time on the clock asks to discard it first. Studio\u2019s own dialogs replace the pop-ups its window couldn\u2019t show.'
  ]],
  ['0.2.0', 'Nov 18, 2026', [
    'Each exercise has its own effect slot at the bottom of the Exercise card. Click the plugin name to open the plugin, or the ▾ to pick another one, with search and your recent plugins.',
    'Each exercise remembers its plugin and that plugin’s settings. Only one plugin runs at a time; switching exercises switches it.',
    'An empty slot plays your raw guitar. Mute silences Studio’s output; it turns red while muted.',
    'Settings → Audio has the audio interface and Scan for plugins.'
  ]],
  ['0.1.0', 'Nov 18, 2026', [
    'First test build of Guitar Practice Studio: the practice app in its own window, plus playing your guitar through an amp-sim or effect plugin (VST3 or AudioUnit).'
  ]]
];

(function () {
  var backend = window.__JUCE__ && window.__JUCE__.backend;
  function send(action, extra) {
    if (!backend) return;
    var msg = { action: action };
    for (var k in (extra || {})) msg[k] = extra[k];
    backend.emitEvent('studio', msg);
  }

  // The page announces the selected exercise; Studio loads that exercise's plugin.
  addEventListener('gp:exercise', function (e) {
    send('exercise', { id: e.detail && e.detail.id != null ? String(e.detail.id) : '' });
  });

  var CSS =
    '.fxrow{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:12px;padding-top:12px;border-top:1px solid var(--line);position:relative}' +
    '.fxsplit{display:inline-flex}.fxsplit button{border-radius:0}' +
    '.fxsplit .fxmain{border-radius:9px 0 0 9px;font-weight:600;min-width:200px;text-align:left}' +
    '.fxsplit .fxmain.empty{font-weight:400;color:var(--mut)}' +
    '.fxsplit .fxcar{border-radius:0 9px 9px 0;border-left:0;padding-left:10px;padding-right:10px}' +
    '.fxmute{font-weight:600}.fxmute.on{background:var(--bad);border-color:var(--bad);color:#fff}' +
    // Same look as the Stopwatch / Countdown buttons, including the brass finish when on.
    'nav#tabs button.navmute{align-self:center;margin:0 6px 3px;padding:5px 12px;background:var(--card);border:1px solid var(--line);border-radius:10px;color:var(--fg);font-weight:400}' +
    'nav#tabs button.navmute.on{background:var(--acc);border-color:var(--acc);color:var(--accfg)}' +
    'html:root[data-skin="brass"] nav#tabs button.navmute.on{background:linear-gradient(180deg,#f3d98e 0%,#d4a64a 45%,#9a6c24 100%);border-color:#7a5418;color:#1a1205;' +
      'text-shadow:0 1px 0 rgba(255,240,200,.5);box-shadow:inset 0 1px 0 rgba(255,250,220,.6),0 1px 2px rgba(0,0,0,.6)}' +
    '.pvrow{display:grid;grid-template-columns:150px 1fr;gap:14px;padding:9px 0;border-top:1px solid var(--line)}' +
    '.pvrow b{font-weight:600}.pvrow .sub{font-size:14px;line-height:1.45}' +
    '@media (max-width:640px){.pvrow{grid-template-columns:1fr;gap:4px}}' +
    '.fxmeter{flex:1;min-width:60px;max-width:150px;height:8px;border-radius:4px;background:var(--soft);overflow:hidden;border:1px solid var(--line)}' +
    '.fxmeter i{display:block;height:100%;width:0;background:var(--ok)}' +
    '.fxmsg{flex-basis:100%;color:var(--mut);font-size:13px}.fxmsg:empty{display:none}' +
    '.fxpop{position:absolute;top:100%;left:0;margin-top:6px;width:min(440px,100%);background:var(--card);border:1px solid var(--line);border-radius:12px;padding:10px;box-shadow:0 18px 50px rgba(0,0,0,.45);z-index:60}' +
    '.fxpop input{width:100%;box-sizing:border-box;font-size:15px;padding:8px 10px}' +
    '.fxlist{max-height:320px;overflow:auto;margin-top:6px}' +
    '.fxhd{font-size:11px;text-transform:uppercase;letter-spacing:.06em;color:var(--mut);margin:8px 6px 4px}' +
    '.fxit{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:7px 10px;border-radius:8px;cursor:pointer}' +
    '.fxit:hover{background:var(--soft)}.fxit.sel{background:var(--soft);outline:2px solid var(--acc);outline-offset:-2px}' +
    '.fxit small{color:var(--mut)}.fxbadge{font-size:11px;border:1px solid var(--line);border-radius:6px;padding:1px 6px;color:var(--mut);white-space:nowrap}' +
    '.fxfoot{display:flex;justify-content:space-between;align-items:center;border-top:1px solid var(--line);margin-top:8px;padding-top:8px;color:var(--mut);font-size:13px}' +
    '.fxfoot button{font-size:13px}';

  var st = { plugin: '', muted: true, message: '', device: '', build: 0 };
  var upd = { state: '', build: 0, error: '', notes: '' };
  // Lets the Fretboard Trainer (an iframe on this page) show and use the same guitar mute.
  var studioMuteListeners = [];
  window.studioGuitarMute = {
    // The guitar mute is for the Fretboard Trainer only (it still hears you, you just don't hear
    // yourself). It's remembered for the trainer and lifted everywhere else.
    get: function () { return !!st.muted; },
    set: function (on) { try { localStorage.setItem('studio.trainerMute', on ? '1' : '0'); } catch (e) {} send('mute', { on: !!on }); },
    onChange: function (f) { studioMuteListeners.push(f); }
  };
  // Lets the Fretboard Trainer hear the guitar through Studio's audio interface (Settings → Audio interface).
  // Several parts of the page (the Tuner tab, the Fretboard Trainer) can listen at once;
  // Studio sends the guitar while at least one of them is listening.
  var inputListeners = {}, inputNext = 1;
  window.studioGuitarInput = {
    start: function (f) {
      var id = inputNext++; inputListeners[id] = f;
      send('listen', { on: true });
      return id;
    },
    stop: function (id) {
      delete inputListeners[id];
      if (!Object.keys(inputListeners).length) send('listen', { on: false });
    }
  };
  var plugins = [], recent = [];

  function el(id) { return document.getElementById(id); }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  // One entry per plugin: prefer the VST3 when the same plugin is also an AudioUnit.
  function uniquePlugins() {
    var by = {};
    plugins.forEach(function (p) {
      var key = (p.name + '|' + p.maker).toLowerCase();
      if (!by[key] || (p.format === 'VST3' && by[key].format !== 'VST3')) by[key] = p;
    });
    return Object.keys(by).map(function (k) { return by[k]; })
      .sort(function (a, b) { return a.name.localeCompare(b.name); });
  }

  function renderSlot() {
    var main = el('fxMain'); if (!main) return;
    main.textContent = st.plugin ? st.plugin + (st.isDefault ? ' (default)' : '') : 'Empty';
    main.classList.toggle('empty', !st.plugin);
    main.title = st.plugin ? 'Open ' + st.plugin + (st.isDefault ? ' (the default plugin: this exercise has none of its own, and changing its settings changes the default)' : '') : 'Pick a VST effect for this exercise';
    var nm = el('navMute');
    if (nm) {
      nm.classList.toggle('on', !!st.inputMuted);
      nm.setAttribute('aria-pressed', st.inputMuted ? 'true' : 'false');
      nm.title = st.inputMuted ? 'Studio is ignoring your audio interface’s input. Click to turn it back on.'
                               : 'Turn off your audio interface’s input (no sound, no listening)';
    }
    var au = el('pvAuto'); if (au) au.checked = st.autoUpdate !== false;
    el('fxMsg').textContent = st.message || '';
    var d = el('stDev'); if (d) d.textContent = st.device || '';
  }

  // ---- updates (Settings → Studio) ----
  // A copy built on this computer (Build Studio Test (Mac).command) has no build number; the script
  // writes when it was built into local-build.txt, so you can tell which build you're running.
  var builtHere = '', builtHereAsked = false;
  function askBuiltHere(done) {
    if (builtHereAsked) return done();
    builtHereAsked = true;
    fetch('local-build.txt').then(function (r) { return r.ok ? r.text() : ''; })
      .then(function (t) { builtHere = String(t || '').trim().slice(0, 40); done(); }, done);
  }
  // What's new in the offered build: its changes list (published next to it as whatsnew.json),
  // minus what this copy already lists.
  function newChanges() {
    var list = []; try { list = JSON.parse(upd.notes || '[]'); } catch (e) { list = []; }
    if (!Array.isArray(list)) return [];
    var have = {};
    (window.STUDIO_CHANGES || []).forEach(function (c) { (c[2] || []).forEach(function (i) { have[i] = 1; }); });
    return list.map(function (c) { return [c[0], c[1], (c[2] || []).filter(function (i) { return !have[i]; })]; })
      .filter(function (c) { return c[2].length; });
  }
  function skipped() { try { return +localStorage.getItem('studio.skipBuild') || 0; } catch (e) { return 0; } }
  var updDlg = null;
  function showUpdateDialog(open) {
    if (updDlg) { try { updDlg.close(); } catch (e) {} }
    var ch = newChanges(), d = document.createElement('dialog'); d.className = 'askdlg'; updDlg = d;
    d.style.maxWidth = '560px';
    d.innerHTML = '<h2>Studio build ' + upd.build + ' is available</h2>' +
      '<p class="sub" style="margin:0">You have ' + (st.build ? 'build ' + st.build : 'a build made on this computer') + '. Updating restarts Studio. You can keep using this build: Settings → What’s new → Check for updates offers it again any time.</p>' +
      '<div class="chlog" id="updList" style="max-height:46vh;overflow:auto;margin-top:10px"' + (open ? '' : ' hidden') + '>' +
      (ch.length ? ch.map(function (c) { return '<h3>Version ' + esc(c[0]) + '<small>' + esc(c[1] || '') + '</small></h3><ul>' + c[2].map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul>'; }).join('')
                 : '<p class="sub">This build didn’t come with a list of changes.</p>') + '</div>' +
      '<div class="row" style="justify-content:flex-end;gap:8px;margin-top:18px;flex-wrap:wrap">' +
      '<button data-a="new" style="margin-right:auto">' + (open ? 'Hide what’s new' : 'What’s new') + '</button>' +
      '<button data-a="skip">Skip this build</button><button data-a="later">Not now</button><button data-a="update" class="primary">Update now</button></div>';
    d.querySelectorAll('button').forEach(function (b) {
      b.onclick = function () {
        var a = b.getAttribute('data-a');
        if (a === 'new') { var l = d.querySelector('#updList'); l.hidden = !l.hidden; b.textContent = l.hidden ? 'What’s new' : 'Hide what’s new'; return; }
        if (a === 'skip') { try { localStorage.setItem('studio.skipBuild', String(upd.build)); } catch (e) {} }
        d.close();
        if (a === 'update') send('update');
      };
    });
    d.addEventListener('close', function () { d.remove(); if (updDlg === d) updDlg = null; });
    document.body.appendChild(d); d.showModal(); d.querySelector('[data-a="later"]').focus();
  }
  function renderUpdate() {
    var nb = el('stUpdNew');
    if (nb) nb.hidden = upd.state !== 'available';
    var t = el('stUpd'), b = el('stUpdBtn'); if (!t || !b) return;
    var cur = st.build ? 'Build ' + st.build : 'Built on this computer' + (builtHere ? ' (' + builtHere + ')' : '');
    b.disabled = upd.state === 'checking' || upd.state === 'downloading' || !st.build;
    b.textContent = upd.state === 'available' ? 'Update to build ' + upd.build : 'Check for updates';
    t.textContent = {
      checking: cur + ' \u00b7 checking\u2026',
      none: cur + ' \u00b7 up to date',
      available: cur + ' \u00b7 build ' + upd.build + ' is available',
      downloading: 'Downloading build ' + upd.build + '\u2026 Studio will restart.',
      failed: cur + ' \u00b7 ' + (upd.error || 'update failed'),
      local: cur + ' \u00b7 rebuild it to update'
    }[upd.state] || cur;
  }

  // ---- picker ----
  var pick = { open: false, items: [], idx: 0 };

  // the picker's buttons: make this plugin (with its settings) the default for exercises without one of their
  // own; keep the default's settings for this exercise only; remove the plugin from this exercise
  function renderFoot() {
    var b = el('fxBtns'); if (!b) return;
    var h = '';
    if (st.plugin && st.isDefault) h += '<button id="fxOwn" title="This exercise uses the default plugin. Keep it with its settings for this exercise only, so changing them here doesn\u2019t change the default.">Keep for this exercise only</button>';
    if (st.plugin && !st.isDefault) h += '<button id="fxDef" title="Exercises without a plugin of their own use this plugin, with these settings">Make default</button>';
    h += '<button id="fxRemove"' + (st.plugin ? '' : ' disabled') + '>' + (st.isDefault ? 'No plugin for this exercise' : 'Remove plugin') + '</button>';
    b.innerHTML = h;
    el('fxRemove').onclick = function () { send('unload'); closePicker(); };
    if (el('fxOwn')) el('fxOwn').onclick = function () { send('ownPlugin'); closePicker(); };
    if (el('fxDef')) el('fxDef').onclick = function () { send('setDefaultPlugin'); closePicker(); };
  }
  // Settings > Audio: the default plugin
  function renderDefault() {
    var d = el('stDefPlug'); if (!d) return;
    d.innerHTML = st.defaultPlugin
      ? 'Default plugin: <b></b> <button id="stDefClear" style="margin-left:8px">Clear</button>'
      : 'Default plugin: none. Load a plugin on an exercise, click \u25be and choose \u201cMake default\u201d.';
    if (st.defaultPlugin) { d.querySelector('b').textContent = st.defaultPlugin; el('stDefClear').onclick = function () { send('clearDefaultPlugin'); }; }
  }

  function openPicker() {
    if (pick.open) return closePicker();
    pick.open = true;
    var pop = document.createElement('div');
    pop.className = 'fxpop'; pop.id = 'fxPop';
    pop.innerHTML = '<input type="search" id="fxSearch" placeholder="Search plugins…" autocomplete="off">' +
      '<div class="fxlist" id="fxList"></div>' +
      '<div class="fxfoot"><span>↑↓ to move · Enter to load · Esc to close</span>' +
      '<span id="fxBtns" style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end"></span></div>';
    el('fxRow').appendChild(pop);
    renderFoot();
    var q = el('fxSearch');
    q.oninput = function () { pick.idx = 0; renderList(); };
    q.onkeydown = function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); pick.idx = Math.min(pick.items.length - 1, pick.idx + 1); renderList(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); pick.idx = Math.max(0, pick.idx - 1); renderList(); }
      else if (e.key === 'Enter') { e.preventDefault(); choose(pick.items[pick.idx]); }
      else if (e.key === 'Escape') { e.preventDefault(); closePicker(); }
    };
    send('list');
    renderList();
    q.focus();
    setTimeout(function () { document.addEventListener('mousedown', outside, true); }, 0);
  }

  function outside(e) {
    var pop = el('fxPop');
    if (pop && !pop.contains(e.target) && e.target !== el('fxCar') && e.target !== el('fxMain')) closePicker();
  }

  function closePicker() {
    pick.open = false;
    document.removeEventListener('mousedown', outside, true);
    var pop = el('fxPop'); if (pop) pop.remove();
  }

  function choose(p) {
    if (!p) return;
    closePicker();
    send('load', { id: p.id });
  }

  function renderList() {
    var list = el('fxList'); if (!list) return;
    var all = uniquePlugins();
    var words = (el('fxSearch').value || '').toLowerCase().split(/\s+/).filter(Boolean);
    var html = '', items = [];
    function row(p) {
      var i = items.length; items.push(p);
      var loaded = st.plugin && p.name === st.plugin;
      return '<div class="fxit' + (i === pick.idx ? ' sel' : '') + '" data-i="' + i + '"><span><b>' + esc(p.name) + '</b>' +
        (p.maker ? ' <small>· ' + esc(p.maker) + '</small>' : '') + '</span><span class="fxbadge">' +
        (loaded ? '✓ loaded' : esc(p.format)) + '</span></div>';
    }
    if (!plugins.length) {
      html = '<p class="sub" style="margin:10px 6px">No plugins found yet. Go to Settings → Audio → Scan for plugins.</p>';
    } else if (!words.length) {
      var rec = recent.map(function (id) { return plugins.filter(function (p) { return p.id === id; })[0]; }).filter(Boolean);
      if (rec.length) { html += '<div class="fxhd">Recent</div>' + rec.map(row).join(''); }
      html += '<div class="fxhd">All plugins (' + all.length + ')</div>' + all.map(row).join('');
    } else {
      var hits = all.filter(function (p) {
        var t = (p.name + ' ' + p.maker).toLowerCase();
        return words.every(function (w) { return t.indexOf(w) >= 0; });
      });
      html = hits.length ? '<div class="fxhd">' + hits.length + ' match' + (hits.length === 1 ? '' : 'es') + '</div>' + hits.map(row).join('')
                         : '<p class="sub" style="margin:10px 6px">No plugins match.</p>';
    }
    pick.items = items;
    if (pick.idx >= items.length) pick.idx = Math.max(0, items.length - 1);
    list.innerHTML = html;
    list.querySelectorAll('.fxit').forEach(function (d) {
      d.onclick = function () { choose(pick.items[+d.dataset.i]); };
    });
    var sel = list.querySelector('.fxit.sel'); if (sel) sel.scrollIntoView({ block: 'nearest' });
  }

  document.addEventListener('DOMContentLoaded', function () {
    var style = document.createElement('style');
    style.textContent = CSS;
    document.head.appendChild(style);

    // The web app's "Installing" instructions don't apply to Studio.
    document.querySelectorAll('.card h2').forEach(function (h) {
      if (h.textContent.trim() === 'Installing') h.closest('.card').hidden = true;
    });

    // Input mute in the top bar, just left of Tuner: always in reach, on every page.
    var tunerTab = document.querySelector('#tabs button[data-v="tuner"]');
    if (tunerTab) {
      var nm = document.createElement('button');
      nm.className = 'navmute'; nm.id = 'navMute'; nm.textContent = 'Mute input';
      nm.onclick = function () { send('inputMute', { on: !st.inputMuted }); };
      tunerTab.parentNode.insertBefore(nm, tunerTab);
    }

    // Effect slot, at the bottom of the Exercise card.
    var slot = el('fxSlot');
    if (slot) {
      slot.innerHTML = '<div class="fxrow" id="fxRow">' +
        '<span class="fxsplit"><button class="fxmain empty" id="fxMain">Empty</button>' +
        '<button class="fxcar" id="fxCar" title="Pick a VST effect" aria-label="Pick a VST effect">▾</button></span>' +

        '<div class="fxmsg" id="fxMsg"></div></div>';
      el('fxMain').onclick = function () { if (st.plugin) send('show'); else openPicker(); };
      el('fxCar').onclick = openPicker;
    }

    // Settings: Studio's audio setup replaces the web app's audio input card.
    var audio = el('audioCard');
    if (audio) {
      // The web app's input card becomes "Tuner and trainer": Studio chooses the input, so only
      // the tuning reference, boost and noise gate stay.
      var ah = audio.querySelector('h2'); if (ah) ah.textContent = 'Tuner and trainer';
      // hidden, not removed: the page still keeps them in step with the saved settings
      var hide = function (x) { if (x) x.style.display = 'none'; };
      hide(el('inTest'));
      ['inDev', 'inChan'].forEach(function (id) { var x = el(id); if (x) hide(x.closest('label')); });
      var lv = el('inLvl'); if (lv) hide(lv.closest('.f'));
      var as = audio.querySelector('p.sub'); if (as) as.textContent = 'They hear your guitar through the audio interface above.';
      var card = document.createElement('div');
      card.className = 'card';
      card.style.marginTop = '16px';
      card.innerHTML = '<h2 style="margin:0 0 6px">Audio</h2>' +
        '<div class="row" style="gap:8px;flex-wrap:wrap"><button id="stAudio">Audio interface…</button>' +
        '<button id="stScan">Scan for plugins…</button></div>' +
        '<p class="sub" id="stDev" style="margin:10px 0 0"></p>' +
        '<p class="sub" id="stDefPlug" style="margin:8px 0 0" title="Exercises without a plugin of their own use the default plugin"></p>' +
        '<div class="row" style="gap:10px;align-items:center;margin-top:8px"><span class="sub">Input level</span>' +
        '<span class="fxmeter" style="max-width:260px" title="Input level"><i id="fxLvl"></i></span></div>';
      audio.parentNode.insertBefore(card, audio);
      // Check for updates sits in What's new (where clicking the version takes you)
      var about = el('about');
      if (about) {
        var ur = document.createElement('div');
        ur.className = 'row'; ur.style.cssText = 'gap:10px;flex-wrap:wrap;align-items:center;margin:0 0 12px';
        ur.innerHTML = '<button id="stUpdBtn">Check for updates</button><button id="stUpdNew" hidden>What\u2019s new in it</button><button id="stComm" title="Share exercises and routines, ask questions and suggest ideas (opens in your web browser)">Community</button><span class="sub" id="stUpd"></span>';
        setTimeout(function () { var c = el('stComm'); if (c) c.onclick = function () { send('openCommunity'); }; }, 0);
        var ah2 = about.querySelector('h2');
        about.insertBefore(ur, ah2 ? ah2.nextSibling : about.firstChild);
      }

      // Privacy: what Studio uses, in plain words.
      var row = function (t, d) { return '<div class="pvrow"><b>' + t + '</b><div class="sub">' + d + '</div></div>'; };
      var pv = document.createElement('div');
      pv.className = 'card'; pv.style.marginTop = '16px';
      pv.innerHTML = '<h2 style="margin:0 0 4px">Privacy</h2>' +
        '<p style="margin:0 0 10px">No account, no ads, no tracking. Your practice stays on this computer.</p>' +
        row('Your data', 'Your practice log, exercises and settings are saved only on this computer. Backups and CSV exports go only where you save them.' +
            '<div style="margin-top:8px"><button id="pvData">Show Studio’s folder</button></div>') +
        row('Internet', 'Only to check GitHub for a newer Studio and, if you choose, download it. Nothing about you or your practice is sent.' +
            '<label class="chk" style="margin-top:8px;color:var(--fg)"><input type="checkbox" id="pvAuto" checked> Check for updates when Studio starts</label>') +
        row('Your guitar', 'Studio hears the audio interface you choose in Audio. The sound goes to your effect, the tuner and the trainer, and is never recorded or saved. macOS calls this “Microphone” access.') +
        row('Plugins', 'Effect plugins you load are other companies’ software running inside Studio. They follow their makers’ own privacy rules.') +
        row('Spoken notes', 'The Fretboard Trainer speaks with your computer’s voices. On Windows, voices marked “Online” are spoken by Microsoft’s service.') +
        row('Open source', 'Anyone can read exactly what Studio does: <a href="#" id="pvSrc">github.com/vagend/GuitarPracticeTracker-Studio</a>');
      audio.parentNode.insertBefore(pv, audio.nextSibling);
      el('pvData').onclick = function () { send('showData'); };
      el('pvSrc').onclick = function (e) { e.preventDefault(); send('openSource'); };
      el('pvAuto').onchange = function (e) { st.autoUpdate = e.target.checked; send('autoUpdate', { on: e.target.checked }); };
      el('stAudio').onclick = function () { send('audio'); };
      el('stScan').onclick = function () { send('scan'); };
      renderDefault();
      el('stUpdBtn').onclick = function () { if (upd.state === 'available') showUpdateDialog(false); else send('checkUpdate'); };
      el('stUpdNew').onclick = function () { showUpdateDialog(true); };
    }

    if (backend) {
      backend.addEventListener('studioStatus', function (s) {
        st = { plugin: s.plugin || '', muted: !!s.muted, inputMuted: !!s.inputMuted, message: s.message || '', device: s.device || '', build: +s.build || 0, autoUpdate: s.autoUpdate !== false,
               isDefault: !!s.isDefault, defaultPlugin: s.defaultPlugin || '' };
        renderDefault();
        renderUpdate();
        renderSlot();
        // the test app shows it's the test app, and which build, next to the version
        window.gpStudioTest = !!s.test;
        var vt = document.getElementById('verTag');
        if (vt && s.test) {
          if (!vt.dataset.v) vt.dataset.v = vt.textContent;
          var showTag = function () {
            vt.innerHTML = vt.dataset.v + ' \u00b7 <b style="color:var(--acc)">TEST</b> '
              + (st.build ? 'build ' + st.build : 'built here' + (builtHere ? ' ' + builtHere.replace(/[<>&]/g, '') : ''));
            renderUpdate();
          };
          if (st.build) showTag(); else askBuiltHere(showTag);
        }
        studioMuteListeners.forEach(function (f) { try { f(st.muted); } catch (e) {} });
        if (pick.open) { renderFoot(); renderList(); }
      });
      backend.addEventListener('studioPlugins', function (p) {
        plugins = p.plugins || []; recent = p.recent || [];
        if (pick.open) renderList();
      });
      backend.addEventListener('studioUpdate', function (u) {
        var asked = upd.state === 'checking';   // Check for updates was pressed (not the check at startup)
        upd = { state: u.state || '', build: +u.build || upd.build, error: u.error || '', notes: u.notes || upd.notes || '' };
        renderUpdate();
        // Offer it, unless it's a build you chose to skip (asking with Check for updates still shows it).
        if (upd.state === 'available' && (asked || upd.build > skipped())) showUpdateDialog(false);
      });
      backend.addEventListener('studioInput', function (m) {
        for (var k in inputListeners) { try { inputListeners[k](m.sr, m.d); } catch (e) {} }
      });
      backend.addEventListener('studioLevel', function (l) {
        var bar = el('fxLvl'); if (!bar) return;
        var v = Math.max(0, Math.min(1, +l.level || 0));
        bar.style.width = (v * 100) + '%';
        bar.style.background = v > 0.9 ? 'var(--bad)' : 'var(--ok)';
      });
    }
    renderSlot();

    var trainerMute = function () { try { return localStorage.getItem('studio.trainerMute') === '1'; } catch (e) { return false; } };
    var applyViewMute = function (v) { send('mute', { on: v === 'trainer' && trainerMute() }); };
    if (typeof window.show === 'function') {
      var origShow = window.show;
      window.show = function (v) { origShow(v); applyViewMute(v); };
    }
    applyViewMute(typeof view !== 'undefined' ? view : 'practice');

    // Fretboard Trainer settings are on the trainer page (its ⚙ Settings button), next to what they change.
    var tt = null;
    if (tt) {
      var fc = document.createElement('div');
      fc.className = 'card'; fc.style.marginTop = '16px';
      fc.innerHTML = '<h2 style="margin:0 0 6px">Fretboard Trainer</h2>' +
        '<iframe id="trSetFrame" scrolling="no" title="Fretboard Trainer settings" style="width:100%;border:0;display:block;height:600px;background:transparent;overflow:hidden"></iframe>';
      tt.parentNode.insertBefore(fc, tt.nextSibling);
      var fr = el('trSetFrame');
      fr.addEventListener('load', function () {
        try {
          var doc = fr.contentDocument, m = doc.querySelector('main');
          var fit = function () { var r = m.getBoundingClientRect(); var h = r.bottom + (doc.defaultView.scrollY || 0); if (h > 0) fr.style.height = Math.ceil(h + 2) + 'px'; };
          new ResizeObserver(fit).observe(m); new ResizeObserver(fit).observe(fr); fit();
        } catch (e) {}
      });
      fr.src = 'trainer.html?embed=1&settings=1';
    }

    // Studio's own windows (Audio settings, Scan for plugins…) follow the color scheme.
    var probe = document.createElement('i'); probe.style.display = 'none'; document.body.appendChild(probe);
    var hex = function (v) {
      probe.style.color = 'var(' + v + ')';
      var m = getComputedStyle(probe).color.match(/\d+(\.\d+)?/g) || [0, 0, 0];
      return '#' + m.slice(0, 3).map(function (x) { return ('0' + Math.round(+x).toString(16)).slice(-2); }).join('');
    };
    var sendTheme = function () {
      send('theme', { bg: hex('--bg'), card: hex('--card'), line: hex('--line'), fg: hex('--fg'),
                      acc: hex('--acc'), accfg: hex('--accfg'), soft: hex('--soft') });
    };
    sendTheme();
    new MutationObserver(sendTheme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-skin', 'class', 'style'] });
  });
})();
