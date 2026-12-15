# To do (notes from the user, for the next update)

- **Share names files "(routine)"**: Share (Exercises page) uses `routineFile()`, which always names the file
  "<name> (routine).json". One exercise, or exercises with no schedule, aren't a routine. Name shared files
  "(exercise)" / "(exercises)"; keep "(routine)" for Save as routine. Load shared must keep reading all of them.
- **Undecided, user is trying exercises first**:
  - Beat-number rings (`.beatdots i.pb`): mark beats where Primary plays on the beat, but only from bar 1 of a
    multi-bar pattern. Options: leave, follow the playing bar, or remove.
- **Metronome, decided (Dec 15)**:
  - Division is what you see and what plays (WYSIWYG): a Custom pattern keeps its finer hits stored (24 steps per beat)
    and they come back, and play, when you switch to that division again. Not started (was about to; paused to
    talk about extra rows). Only `syncPat()` and `keepCustom()` touch the stored Custom pattern.
  - Extra rows (up to 5): added to an exercise with "+ Row", removed with an ✕; Basic and Backbeat stay 3 rows.
    First: the user is listening to the MuseScore General drums (bundled sf3 has bank 128 preset 0) to decide
    if they're good enough as built-in sounds besides samples.
  - Several bars side by side on one line when there's room (now each bar starts a new line).
  - A way to hide the pattern part of the metronome card (patterns can get big).
