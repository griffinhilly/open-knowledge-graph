---
id: ui-design-fundamentals
title: UI Design Fundamentals
domain: arts-and-aesthetics
course: design-principles
prerequisites:
- id: visual-hierarchy-in-design
  type: hard
- id: grid-systems-and-layout
  type: hard
- id: gestalt-principles-in-design
  type: soft
- id: whitespace-and-breathing-room
  type: soft
- id: alignment-and-proximity-in-layout
  type: soft
- id: color-theory-in-design
  type: soft
- id: icon-and-symbol-design
  type: soft
- id: information-architecture-fundamentals
  type: soft
- id: visual-hierarchy-structure
  type: soft
builds-toward:
- accessibility-in-design
- responsive-design-principles
- user-centered-design-thinking
tags:
- UI
- user interface
- components
- affordance
- feedback
- states
- interaction
stage: abstract-reasoning
status: validated
---
# UI Design Fundamentals

## Core Idea
A user interface is the part of a machine or program that you see, touch or hear when you use it. Unlike a poster, it answers: buttons change when you reach them, press them or cannot use them. These are called states. Each action needs an answer, called feedback. The content changes too. A good interface is one with which people get their task done. A pretty look is welcome but not enough.

## How It's Best Learned
1. Choose a small task, such as borrowing a book or setting a timer.
2. Write its steps in short lines.
3. Draw one paper screen for each step.
4. Give each button its states: at rest, chosen, pressed, working, not available, error.
5. Say what the user sees or hears after each press.
6. Put in the longest name and the empty list.
7. Let a partner “press” with a finger while you change the sheets, and say nothing. Alone, do the task yourself tomorrow.

If you are stuck, use a real machine such as a microwave. Note each answer it gives you.

## Common Misconceptions
- “If it looks good, it is easy to use.” People even rate pretty screens as easier than they are; watch whether they finish.
- “First comes the look.” First comes the task and its steps.
- “A button is one drawing.” It needs a look for each state.
- “If it works fast, it needs no answer.” Without a sign people press again.
- “Keyboard and screen reader can wait.” They are part of the plan from the start.

## Questions

```yaml
- question: "A flat gray word is really a button, and nobody presses it. What is missing?"
  type: multiple-choice
  options:
    - "a sign that it can be pressed"
    - "an answer after it is pressed"
    - "a second button beside it"
    - "a more modern font"
  answer: 0
  explanation: "One can press it, but nothing shows that. The sign is called a signifier; feedback would come only after the press."

- question: "A beautiful screen can still be hard to use."
  type: true-false
  answer: true
  explanation: "Looks and use are two things. Watch whether people finish their task."

- question: "Name four states of a “Send” button. Say for each how a user can tell without color."
  type: short-answer
  answer: "For example: at rest, a thin frame; chosen by the keyboard, a thick frame; working, the words “Sending …”; not available, a note that says what is missing."
  explanation: "Pressed and error count too. What matters is that each can be told apart by shape, words or a sign."
```

## Explainer

A poster stays as it is. A screen answers you.

A **user interface** is the part of a machine or program that you see, touch or hear when you use it. A button on it is not one drawing but several. These are its **states**: at rest, chosen by the keyboard, pressed, working, not available and error. Each must be told apart without color alone.

After each action, something must answer. That answer is **feedback**. Jakob Nielsen gives limits. Up to about 0.1 second feels immediate. About 1 second keeps your train of thought. After about 10 seconds people drift off, so show how far the work is.

Here is one task from start to end: report a broken street lamp. The steps are where, what, send and answer. You draw three screens. The button “Send” is pale and says “Place is missing”. When you add the place, it is ready. You press it and it says “Sending …”. Then the screen says “Sent. Number 418”. Now try a hard case: a street name with 24 letters. The box grows to two lines.

A screen needs signs that show what can be done. What you can do with a thing is its **affordance**. What shows you this is a sign, called a signifier. A frame around a word may say “press me”.

Looks can deceive you. In 1995, 252 people judged 26 versions of a cash machine screen. They thought the prettier ones were easier to use than they were. So watch what people do, not only what they say.

Keyboard users move with the Tab key, so set a sensible order and show a visible frame. Give each button a name for screen readers. Put words beside colors. Test long names, large type, narrow screens and empty lists.
