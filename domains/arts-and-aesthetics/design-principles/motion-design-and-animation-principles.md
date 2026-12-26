---
id: motion-design-and-animation-principles
title: Motion Design and Animation Principles
domain: arts-and-aesthetics
course: design-principles
prerequisites:
- id: design-process-and-iteration
  type: hard
- id: visual-hierarchy-in-design
  type: hard
- id: emphasis-and-focal-point
  type: soft
- id: movement-and-rhythm
  type: soft
- id: ui-design-fundamentals
  type: soft
builds-toward: []
tags:
- motion
- animation
- easing
- timing
- transitions
- interaction
- feedback
stage: abstract-reasoning
status: validated
---

# Motion Design and Animation Principles

## Core Idea
Motion on a screen should do a job: show where something came from, answer what you did or lead your eye. Small changes take about a tenth of a second, large ones two or three tenths. Things that come in start fast and slow down, and this change of speed is called easing. Nothing may flash more than three times in a second, since that can set off seizures in some people. Motion makes some people dizzy, so there must be a way to switch it off.

## How It's Best Learned
Work on paper, with no flashing pictures.

1. Take one change on a screen, such as a letter that goes into the bin.
2. Write its job in one sentence.
3. Draw a line and mark six places at equal times: far apart first, then closer.
4. Draw six small frames.
5. Write how long it takes: about one tenth of a second for a small change, two or three for a large one.
6. Ask what is lost without it.
7. Plan the version for people who have switched motion off.

You can do this alone or show your frames to a partner. If you are stuck, roll a ball over the table and watch where it is fast and where slow.

## Common Misconceptions
- “Motion makes a page look better.” It should tell something; if nothing is lost without it, leave it out.
- “The faster, the better.” The eye must be able to follow a large change.
- “One speed looks most natural.” Things start and stop; one speed looks stiff.
- “Whoever dislikes flashing can look away.” A seizure can start before one can react.
- “With motion switched off, the message may go too.” Keep the message, drop the movement.

## Questions

```yaml
- question: "A card slides in at one speed and stops at once. It looks stiff. What helps?"
  type: multiple-choice
  options:
    - "let it start fast and slow down"
    - "let it blink when it stops"
    - "let it start slowly and stop hard"
    - "let it move for two seconds"
  answer: 0
  explanation: "A fast start answers at once, and a soft stop lets the eye settle. This is called ease-out."

- question: "Which of these may not be put on a web page by the three-flashes rule?"
  type: multiple-choice
  options:
    - "a ring that turns once a second"
    - "a sign that flashes five times a second"
    - "a bar that slowly grows for ten seconds"
    - "a check mark that appears at once"
  answer: 1
  explanation: "At most three flashes are allowed in any one second. More can set off a seizure in some people."

- question: "Good motion on a screen tells you something, such as where a page went."
  type: true-false
  answer: true
  explanation: "If nothing is lost without it, it was only ornament."

- question: "Motion on a screen should always be as fast as possible."
  type: true-false
  answer: false
  explanation: "A large change needs two or three tenths of a second so that the eye can follow. A small one needs about one tenth."

- question: "An app lets each deleted photo fly to the bin. What should it do for people who have switched motion off, and why?"
  type: short-answer
  answer: "For example: it leaves out the flight and shows the words “Moved to the bin”. Large motion makes some people dizzy or sick, but they need the news too."
  explanation: "Drop the movement, keep the message."
```

## Explainer

A letter vanishes from your screen. Did you delete it or file it? A short slide to the bin answers you.

Motion on a screen has three good jobs. It shows where something came from or went. It answers something you did. It leads your eye to what matters now. Motion with none of these jobs is best left out.

**Easing** means that the speed changes on the way. Suppose a card moves across 100 millimeters. With easing, its places at each tenth of the time might be 0, 40, 70, 88, 97 and 100. The steps shrink, so it slows down. At one speed the places are 0, 20, 40, 60, 80 and 100. That often looks stiff, since most things start and stop gradually.

Here is one example from start to end. A note slips in from the right. Its job is to say that a message came. It takes 250 milliseconds, and 1,000 milliseconds make one second. It moves fast, then slows. Nothing else moves. When it leaves, it takes 200 milliseconds. With motion switched off, the note appears at once with the word “New”.

How long should motion take? Nielsen Norman Group suggests about 100 milliseconds for a small change and 200 to 300 for a large one. From 500 it starts to drag.

Some motion harms people. A web standard says nothing may flash more than three times in any one second. A seizure can start before someone can switch it off. Motion can also make people dizzy or sick. Many devices have a setting called “reduce motion”. Anything that moves by itself for more than five seconds beside other content needs a way to pause, stop or hide it.

Ideas such as a small wind-up before a jump come from cartoon makers. They can help, but the job comes first.
