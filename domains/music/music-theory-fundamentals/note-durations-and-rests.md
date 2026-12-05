---
id: note-durations-and-rests
title: Note Durations and Rests
domain: music
course: music-theory-fundamentals
prerequisites:
- id: staff-and-clefs
  type: hard
- id: fractions-halves-thirds-fourths
  type: soft
- id: syncopation
  type: soft
- id: basic-rhythm-notation
  type: soft
builds-toward:
- time-signatures-and-meter
- rhythm-and-syncopation
tags:
- rhythm
- notation
- note values
- rests
- duration
stage: formal-systems
status: validated
---

# Note Durations and Rests

## Core Idea
Musical notation represents not only pitch but also duration — how long each note is held. The standard durations form a hierarchy: whole note, half note, quarter note, eighth note, sixteenth note, each half the length of the previous. Rests are the silences between notes and have exactly the same duration system. A dot placed after a note extends its duration by half its original value.

## How It's Best Learned
Clap or tap note values while counting beats aloud. Use a metronome to feel the subdivision relationships. Draw a duration tree showing how whole notes divide into halves, quarters, and so on.

## Common Misconceptions
- A whole note is not 'one full measure' — it always equals four quarter notes, so in 3/4 time it is longer than a measure, and a full measure of sound is written as a dotted half note. (It is the whole rest that conventionally marks a full measure of silence in any meter.)
- Students often rush eighth notes; practice them slowly with a metronome to internalize the subdivision.

## Questions

```yaml
- question: "A piece is written in 3/4 time, where the quarter note gets one beat. How many beats does a whole note represent?"
  type: multiple-choice
  options:
    - "Three beats — a whole note fills one complete measure, and each measure in 3/4 has three beats"
    - "Four beats — a whole note equals four quarter notes, so it is longer than one 3/4 measure; a full measure of sound in 3/4 is a dotted half note"
    - "Two beats — the 3/4 time signature halves the whole note's value"
    - "Six beats — a whole note spans two measures in 3/4 time"
  answer: 1
  explanation: "This is the central misconception about whole notes. A whole note does not mean 'one full measure' — it means four quarter notes (or two half notes). In 3/4 the quarter note gets the beat, so a whole note represents four beats, one more than the measure holds. To sustain a sound through a full 3/4 measure, you write a dotted half note (2 + 1 = 3 beats). The confusion has two sources: in 4/4 a whole note happens to fill the measure exactly, and the whole rest (not the whole note) is conventionally used to mark a full measure of silence in any meter. The whole note's value is fixed relative to the other note values; the time signature determines which note gets the beat and how many beats fit in a measure."

- question: "A dotted quarter note lasts how long in 4/4 time?"
  type: multiple-choice
  options:
    - "Two beats — a dotted note doubles the original value"
    - "One beat — the dot cancels out the quarter note's subdivision"
    - "One and a half beats — the dot adds half the quarter note's value (one eighth note)"
    - "Three beats — a dotted note adds a full additional beat"
  answer: 2
  explanation: "A dot always adds half the note's own value. A quarter note = 1 beat; half of 1 beat = half a beat (one eighth note); so a dotted quarter = 1 + 0.5 = 1.5 beats. Option A is the most common error — students sometimes think the dot doubles rather than adds half. The formula is: dotted note = original × 3/2. This is why the fraction prerequisite is mentioned — adding half of something to itself is multiplying by 3/2. So a dotted half note = 2 × 3/2 = 3 beats; a dotted eighth = 0.5 × 3/2 = 0.75 beats."

- question: "A whole note always lasts exactly four beats, regardless of the time signature."
  type: true-false
  answer: false
  explanation: "A whole note always equals four quarter notes, but a 'beat' is whatever note value the time signature's bottom number names. In 4/4 and 3/4, where the quarter note gets the beat, a whole note lasts four beats (in 3/4 that is longer than the measure, so a full measure of sound is a dotted half note). In 2/2 (cut time), where the half note gets the beat, it lasts two beats. In 3/8, where the eighth note gets the beat, it lasts eight. The confusion arises because 4/4 is by far the most common time signature, so the four-beat experience feels like a definition. But the whole note's fixed value is four quarter notes, not four beats. This is one of the most persistent misconceptions in music notation."

- question: "In 3/4 time, a whole rest can mark a full measure of silence (three beats), even though a whole note in 3/4 would last four beats."
  type: true-false
  answer: true
  explanation: "Yes — rests and notes have a parallel hierarchy, but the whole rest has one special convention: it marks a full measure of silence in any meter. So a whole rest in 3/4 time lasts three beats, not four. The whole note has no such convention; it always equals four quarter notes, so a full 3/4 measure of sound is written as a dotted half note. Rests are not empty filler — they are musical events with defined durations. A dramatic whole rest after a climactic phrase is as compositionally significant as the notes surrounding it."

- question: "What does a dot after a note do to its duration, and how many beats does a dotted half note last in 4/4 time? Show your reasoning."
  type: short-answer
  answer: "A dot adds half the original note's value. A half note in 4/4 = 2 beats. Half of 2 beats = 1 beat. So a dotted half note = 2 + 1 = 3 beats. Equivalently: dotted half = half note + quarter note = 3 beats."
  explanation: "The dot rule — 'adds half its own value' — is the key formula to internalize. It's equivalent to multiplying by 3/2. Dotted rhythms are extremely common: the dotted-quarter-eighth pattern (ONE-and, TWO-and) appears in marches, dances, and countless folk melodies. Once you can reliably compute dotted values, you can decode most rhythmic notation. The common error is doubling rather than adding half — a dotted half would be 4 beats if the dot doubled it, but the correct answer is 3."
```

## Explainer

Pitch tells you what frequency to play; **duration** tells you how long to sustain it and how long to wait before the next sound. Together they produce rhythm, which is the time-based dimension of music. You already know how to read pitch from the staff and clefs — note durations add the second layer of information that turns a sequence of pitches into an actual piece of music with a recognizable pulse and shape.

The duration system works like the fraction system you already know. A **whole note** is the reference unit: it always equals four quarter notes, though how many beats that is depends on which note the time signature counts as the beat (it is not "one full measure" — in 3/4 a whole note would overflow the bar). A **half note** is half a whole note — two per measure in 4/4 time. A **quarter note** is a quarter of a whole note. An **eighth note** is an eighth, a **sixteenth** is a sixteenth, and so on down. Each level is exactly half the previous: two halves equal one whole, two quarters equal one half, two eighths equal one quarter. This binary subdivision is why the system is learnable as a tree: at each level you split the parent note into two equal children. The visual notation supports this — whole notes are open oval heads, half notes add a stem, quarter notes fill in the head, eighth notes add a flag, sixteenth notes add a second flag.

**Rests** are the silences, and they have exactly the same hierarchy: whole rest, half rest, quarter rest, eighth rest, sixteenth rest, each half the duration of the previous. A common way to remember the whole rest and half rest: the whole rest hangs from a line (heavy, it falls), while the half rest sits on a line (light, it floats). Rests are not empty time — they are musical events, just as structurally meaningful as sounded notes. A dramatic silence after a climax is a whole rest doing compositional work.

The **dotted note** extends any note by half its own value. A dotted half note = half note + quarter note = three beats. A dotted quarter = quarter + eighth = one and a half beats. The dot essentially adds the next smaller denomination. This is where the fraction prerequisite helps: adding half of something to itself is multiplying by 3/2. Dotted rhythms are extremely common in music — the lilting dotted-eighth-sixteenth pattern appears in marches, dances, and Baroque overtures — so internalizing "a dot adds half" quickly pays off in reading actual music. Once you can reliably feel the difference between a quarter note and a dotted quarter, you can decode most rhythmic notation without counting every subdivision consciously.
