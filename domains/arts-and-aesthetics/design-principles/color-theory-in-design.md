---
id: color-theory-in-design
title: Color Theory in Design
domain: arts-and-aesthetics
course: design-principles
prerequisites:
- id: color-wheel-basics
  type: hard
- id: color-relationships
  type: hard
- id: color-temperature
  type: soft
builds-toward:
- branding-and-identity-design
- accessibility-in-design
- ui-design-fundamentals
tags:
- color
- palette
- contrast
- brand color
- hex
- RGB
- CMYK
stage: abstract-reasoning
status: validated
---

# Color Theory in Design

## Core Idea
In design, a color has a job: it helps people read, find, group or recognize something. Text needs a clear difference in lightness from its ground, and this can be measured. Color should never carry a message alone, because some people cannot tell certain colors apart. A few colors with clear jobs work better than many.

## How It's Best Learned
1. Choose a sign, a page or a package.
2. List its colors and write down the job of each.
3. Imagine it in black and white: which message is lost?
4. Look at the text: is it light on dark or dark on light, or are both in the middle?
5. Redraw one weak spot with a word or a shape added.
6. On a computer, a free contrast checker gives the ratio of two colors. Compare it with 4.5 for small text and 3 for large text.

This works without color vision: use the ratios and the color names. If you are stuck, ask: “What should people do here, and which color tells them?” A partner can try your redraw.

## Common Misconceptions
- “Two different hues are easy to read on each other.” Red on green can be nearly equal in lightness.
- “Everybody sees red and green as I do.” Some people, more often men than women, have trouble telling some reds and greens apart.
- “What looks good on the screen will print the same.” Inks cannot reach every screen color.
- “More colors make it richer.” Each extra color is one more thing to learn.
- “Red means danger everywhere.” Meanings differ, so add a word.

## Questions

```yaml
- question: "A web page has small gray text on white. The contrast ratio is 3.2 to 1. The standard asks for 4.5 for small text and 3 for large text. What follows?"
  type: multiple-choice
  options:
    - "It passes, since 3.2 is more than 3."
    - "It fails as small text."
    - "It fails at any size."
    - "It passes on phones only."
  answer: 1
  explanation: "Small text needs 4.5. The same pair would pass for large text, where 3 is enough."

- question: "A form marks its required fields only by a red label. Everybody can use it equally well."
  type: true-false
  answer: false
  explanation: "Someone who cannot tell the red from the black, or prints the form in gray, does not see the mark. A star or the word “required” helps."

- question: "Why is a palette of four colors with clear jobs easier to use than one of ten colors?"
  type: short-answer
  answer: "People can learn what each color stands for. With ten, nobody remembers the jobs, and the important one gets lost."
  explanation: "A job can be: ground, text, heading, or the thing to press."
```

## Explainer

Picture a poster with red letters on green. You can hardly read it. What went wrong?

Start by asking for the job of each color. It may be the ground, the text, a mark or a warning.

Reading needs light against dark. The measure for this is the contrast ratio. It runs from 1 to 1, no difference at all, to 21 to 1, black on white. A common web standard asks for at least 4.5 for small text. It asks for 3 for large text and for signs you need.

Here is one example, light gray text on white.

1. The gray #AAAAAA gives 2.3. That is too weak even for large text.
2. A darker gray, #808080, gives 3.9. That is enough for large text only.
3. #595959 gives 7.0. That is fine for all text.

The hue never changed, only light and dark.

A code like #595959 is a hex code. It gives red, green and blue light in three pairs of signs.

Color alone is not enough. A plan of seats that shows free in green and taken in red can fail. Add a cross or a word. Some people cannot tell red from green, a print may be gray, and sunlight can wash out a screen.

So look for a second way to tell: a word, a letter, a shape, a pattern or a place. If the message is still there in black and white, color is an extra help and not the only one.

A screen glows with light, but a print uses ink. A screen mixes red, green and blue light, and a printer mixes inks. A bright screen green may print dull, so make a test print.

Choose a few colors with one job each. Keep the rule on every page, so that people learn it.

Whether a palette is pretty is a matter of taste. Whether it can be read is not.

