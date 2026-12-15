const CATEGORIES = [
 {
  "name": "Punctuation & Symbols — Accidentals, Rests & Musical Signs",
  "glyphs": [
   [
    "#",
    "Sharp"
   ],
   [
    "+",
    "Double sharp"
   ],
   [
    "_",
    "Flat"
   ],
   [
    "=",
    "Double flat"
   ],
   [
    "@",
    "Natural"
   ],
   [
    "(",
    "Courtesy sharp (#)"
   ],
   [
    ")",
    "Courtesy flat (b)"
   ],
   [
    "[",
    "Courtesy natural"
   ],
   [
    ".",
    "Quarter rest"
   ],
   [
    ",",
    "Eighth rest"
   ],
   [
    ";",
    "Sixteenth rest"
   ],
   [
    ":",
    "Thirty-second rest"
   ],
   [
    "-",
    "Half rest"
   ],
   [
    "?",
    "Fermata"
   ],
   [
    "!",
    "Marcato"
   ],
   [
    "^",
    "Accent (>)"
   ],
   [
    "`",
    "Tenuto"
   ],
   [
    "'",
    "Breath mark"
   ],
   [
    "\"",
    "Caesura (//)"
   ],
   [
    "*",
    "Trill (tr)"
   ],
   [
    "~",
    "Turn (gruppetto)"
   ],
   [
    "&",
    "Lower mordent"
   ],
   [
    "$",
    "Upper mordent (pralltriller)"
   ],
   [
    "%",
    "Slur / Tie arch"
   ],
   [
    "/",
    "Rhythmic slash"
   ],
   [
    "\\",
    "Down-bow"
   ],
   [
    "]",
    "Up-bow"
   ],
   [
    "|",
    "Single barline"
   ],
   [
    "{",
    "Repeat start (|:)"
   ],
   [
    "}",
    "Repeat end (:|)"
   ],
   [
    "<",
    "Crescendo hairpin"
   ],
   [
    ">",
    "Diminuendo hairpin"
   ]
  ]
 },
 {
  "name": "Digits (0-9) — Composite & Syncopated Rhythmic Cells",
  "glyphs": [
   [
    "1",
    "Quarter note + two beamed eighths"
   ],
   [
    "2",
    "Two beamed eighths + quarter note"
   ],
   [
    "3",
    "Quarter-note triplet"
   ],
   [
    "4",
    "Syncopation (eighth - quarter - eighth)"
   ],
   [
    "5",
    "Two sixteenths + two eighths (beamed)"
   ],
   [
    "6",
    "Two eighths + two sixteenths (beamed)"
   ],
   [
    "7",
    "Eighth + two sixteenths + eighth (beamed)"
   ],
   [
    "8",
    "Sixteenth + eighth + sixteenth + eighth (beamed)"
   ],
   [
    "9",
    "Dotted eighth + sixteenth + two eighths (beamed)"
   ],
   [
    "0",
    "Two eighths + dotted eighth + sixteenth (beamed)"
   ]
  ]
 },
 {
  "name": "Lowercase (a-z) — Core Rhythmic Cells & Articulations",
  "glyphs": [
   [
    "a",
    "Dotted eighth + sixteenth"
   ],
   [
    "b",
    "Sixteenth + dotted eighth"
   ],
   [
    "c",
    "Eighth + two sixteenths"
   ],
   [
    "d",
    "Two sixteenths + eighth"
   ],
   [
    "e",
    "Eighth-note triplet"
   ],
   [
    "f",
    "Eighth + eighth-note triplet"
   ],
   [
    "g",
    "Eighth + sixteenth-note triplet"
   ],
   [
    "h",
    "Sixteenth-note triplet + eighth"
   ],
   [
    "i",
    "Two staccato eighths (dots above)"
   ],
   [
    "j",
    "Two eighths, 1st accented"
   ],
   [
    "k",
    "Two eighths, 2nd accented"
   ],
   [
    "l",
    "Two beamed eighths"
   ],
   [
    "m",
    "Four beamed sixteenths"
   ],
   [
    "n",
    "Short syncopation (sixteenth - eighth - sixteenth)"
   ],
   [
    "o",
    "Quarter note"
   ],
   [
    "p",
    "Dotted quarter note"
   ],
   [
    "q",
    "Single eighth note"
   ],
   [
    "r",
    "Three beamed eighths"
   ],
   [
    "s",
    "Single sixteenth note"
   ],
   [
    "t",
    "Sixteenth-note triplet"
   ],
   [
    "u",
    "Four beamed eighths"
   ],
   [
    "v",
    "Two eighths, both accented"
   ],
   [
    "w",
    "Three staccato eighths (dots above)"
   ],
   [
    "x",
    "Sixteenth-note sextuplet"
   ],
   [
    "y",
    "Two beamed sixteenths"
   ],
   [
    "z",
    "Three eighths, 1st accented"
   ]
  ]
 },
 {
  "name": "Uppercase (A-Z) — Double-Dotted Figures, Hollow Notes & Tuplets",
  "glyphs": [
   [
    "A",
    "Double-dotted eighth + thirty-second"
   ],
   [
    "B",
    "Thirty-second + double-dotted eighth"
   ],
   [
    "C",
    "Double-dotted eighth + two thirty-seconds"
   ],
   [
    "D",
    "Two thirty-seconds + double-dotted eighth"
   ],
   [
    "E",
    "Double-dotted eighth + sixteenth"
   ],
   [
    "F",
    "Sixteenth + double-dotted eighth"
   ],
   [
    "G",
    "Double-dotted eighth + thirty-second triplet"
   ],
   [
    "H",
    "Thirty-second triplet + double-dotted eighth"
   ],
   [
    "I",
    "Double-dotted eighth + thirty-second, staccato"
   ],
   [
    "J",
    "Double-dotted eighth (1st accented) + thirty-second"
   ],
   [
    "K",
    "Double-dotted eighth + thirty-second (2nd accented)"
   ],
   [
    "L",
    "Double-dotted quarter note"
   ],
   [
    "M",
    "Single double-dotted eighth note"
   ],
   [
    "N",
    "Double-dotted quarter + sixteenth"
   ],
   [
    "O",
    "Half note"
   ],
   [
    "P",
    "Double-dotted eighth + eighth-note triplet"
   ],
   [
    "Q",
    "Dotted half note"
   ],
   [
    "R",
    "Double-dotted half note"
   ],
   [
    "S",
    "Eighth-note quintuplet"
   ],
   [
    "T",
    "Sixteenth-note quintuplet"
   ],
   [
    "U",
    "Eighth-note septuplet"
   ],
   [
    "V",
    "Sixteenth-note septuplet"
   ],
   [
    "W",
    "Whole note"
   ],
   [
    "X",
    "Dotted whole note"
   ],
   [
    "Y",
    "Four beamed thirty-seconds"
   ],
   [
    "Z",
    "Eight beamed thirty-seconds"
   ]
  ]
 },
 {
  "name": "Clefs, Navigation & Score Barlines (Direct Italian/European Keys)",
  "glyphs": [
   [
    "à",
    "Treble clef (G clef)"
   ],
   [
    "è",
    "Bass clef (F clef)"
   ],
   [
    "é",
    "Alto / Tenor C clef"
   ],
   [
    "ì",
    "Percussion / Neutral clef"
   ],
   [
    "ò",
    "Common time (C)"
   ],
   [
    "ù",
    "Cut time / Alla breve"
   ],
   [
    "ç",
    "Segno (Dal Segno)"
   ],
   [
    "°",
    "Coda"
   ],
   [
    "§",
    "Double barline (||)"
   ],
   [
    "£",
    "Final barline"
   ],
   [
    "€",
    "Whole rest"
   ]
  ]
 },
 {
  "name": "Time Signatures (Uppercase Accented Vowels)",
  "glyphs": [
   [
    "À",
    "2/4 Time signature"
   ],
   [
    "È",
    "3/4 Time signature"
   ],
   [
    "É",
    "4/4 Time signature"
   ],
   [
    "Ì",
    "5/4 Time signature"
   ],
   [
    "Ò",
    "6/8 Time signature"
   ],
   [
    "Ù",
    "9/8 Time signature"
   ],
   [
    "Ç",
    "12/8 Time signature"
   ],
   [
    "Ñ",
    "3/8 Time signature"
   ]
  ]
 },
 {
  "name": "Dynamics, Grace Notes, Tremolos & Arpeggio",
  "glyphs": [
   [
    "ü",
    "ppp (pianississimo)"
   ],
   [
    "á",
    "pp (pianissimo)"
   ],
   [
    "í",
    "p (piano)"
   ],
   [
    "ó",
    "mp (mezzo-piano)"
   ],
   [
    "ú",
    "mf (mezzo-forte)"
   ],
   [
    "ä",
    "f (forte)"
   ],
   [
    "ë",
    "ff (fortissimo)"
   ],
   [
    "ß",
    "fff (fortississimo)"
   ],
   [
    "ï",
    "sfz (sforzando)"
   ],
   [
    "ö",
    "fp (fortepiano)"
   ],
   [
    "â",
    "Acciaccatura (slashed grace note)"
   ],
   [
    "ê",
    "Appoggiatura (unslashed grace note)"
   ],
   [
    "î",
    "1-slash tremolo quarter note"
   ],
   [
    "ô",
    "2-slash tremolo quarter note"
   ],
   [
    "û",
    "3-slash tremolo quarter note"
   ],
   [
    "ñ",
    "Arpeggio wavy line"
   ]
  ]
 },
 {
  "name": "Off-Beat Rest-Note Cells, Special Noteheads & Score Signs",
  "glyphs": [
   [
    "¡",
    "Eighth rest + eighth note"
   ],
   [
    "¿",
    "Eighth note + eighth rest"
   ],
   [
    "«",
    "Eighth rest + two beamed eighths"
   ],
   [
    "»",
    "Eighth rest + two beamed sixteenths"
   ],
   [
    "¾",
    "Dotted eighth rest + sixteenth note"
   ],
   [
    "¼",
    "Dotted quarter note + eighth note"
   ],
   [
    "½",
    "Eighth note + dotted quarter note"
   ],
   [
    "±",
    "Swing eighths (quarter + eighth triplet)"
   ],
   [
    "¬",
    "Eighth-note duplet (2)"
   ],
   [
    "¦",
    "Eighth-note quadruplet (4)"
   ],
   [
    "×",
    "Cross notehead quarter note (percussion / ghost note)"
   ],
   [
    "÷",
    "Diamond notehead quarter note (harmonic)"
   ],
   [
    "·",
    "Augmentation dot (standalone)"
   ],
   [
    "¨",
    "Staccatissimo wedge"
   ],
   [
    "´",
    "Pedal mark (Ped.)"
   ],
   [
    "¸",
    "Pedal release rosette"
   ],
   [
    "¹",
    "1st ending volta bracket (1.)"
   ],
   [
    "²",
    "2nd ending volta bracket (2.)"
   ],
   [
    "³",
    "4-bar multimeasure rest"
   ]
  ]
 }
];
