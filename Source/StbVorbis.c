// stb_vorbis (public domain, Source/vendor/stb_vorbis), compiled on its own: its internal macros would
// otherwise clash with Windows' headers. TabSynth.h includes only its declarations.
#define STB_VORBIS_NO_STDIO
#include "vendor/stb_vorbis/stb_vorbis.c"
