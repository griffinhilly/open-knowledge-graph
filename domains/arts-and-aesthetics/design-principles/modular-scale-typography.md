---
id: modular-scale-typography
title: Modular Scale and Type Systems
domain: arts-and-aesthetics
course: design-principles
prerequisites:
- id: typography-fundamentals
  type: hard
- id: golden-ratio-in-design
  type: soft
builds-toward:
- type-pairing-and-hierarchy
- design-systems-and-consistency
tags:
- typography
- scale
- systems
stage: abstract-reasoning
status: validated
---

# Modular Scale and Type Systems

## Core Idea
A modular scale is a row of type sizes. You begin with one size and multiply by the same number again and again. For example, 16 times 1.5 is 24, and 24 times 1.5 is 36; to go down, you divide. So you choose from a few sizes instead of guessing each time. The scale does not promise a good page, so you still look and test.

## How It's Best Learned
Work alone or with any partner. You need paper, a ruler and a pencil.

1. Choose a base, for example 16, and a ratio, for example 1.5.
2. Multiply three times and divide once. Write the row.
3. Write a second row, adding 8 each time. Compare the last steps of both.
4. Give each size a job: caption, text, heading, title.
5. Letter a short notice. For heights in millimeters, use a quarter or half of each number.
6. Look from across the room. Which two sizes look the same? Drop one.

If you are stuck, divide each size by the one before it. If you always get about the same number, the row is right.

## Common Misconceptions
- “There is one right ratio.” Any number above 1 gives a scale; it only changes how far the sizes lie apart.
- “The next size is base plus ratio.” 16 with ratio 1.5 leads to 24, not to 17.5.
- “A ratio from music or art makes a page beautiful.” The names tell you the number; no name proves that readers like it.
- “You must use every size.” The scale is a list to choose from, and you may leave it for a reason.

## Questions

```yaml
- question: "The base is 16 px and the ratio is 1.5. Which size comes next on the scale?"
  type: multiple-choice
  options:
    - "17.5 px"
    - "24 px"
    - "32 px"
    - "20 px"
  answer: 1
  explanation: "16 × 1.5 = 24. With 17.5 the ratio was added, with 32 the size was doubled, and with 20 it was multiplied by 1.25."

- question: "Someone takes 1.4 as the ratio because it fits the shape of the page. Is that a modular scale?"
  type: multiple-choice
  options:
    - "Yes, as long as every step uses 1.4."
    - "No, only 1.5 and 1.618 are allowed for type."
    - "Only if 1.4 is a step in music."
    - "No, a ratio must be a whole number."
  answer: 0
  explanation: "The rule is one base and one ratio, kept for all steps. Which ratio you take is your choice."

- question: "A page set in sizes from a modular scale is sure to look good."
  type: true-false
  answer: false
  explanation: "The scale only fixes how the sizes grow. Spacing, contrast and the order of the parts matter too, and you find out by looking and testing."

- question: "If two sizes on your scale are too close to tell apart, you must still use both."
  type: true-false
  answer: false
  explanation: "The scale is a list to choose from. Leave out one of the two, or take a larger ratio."

- question: "Work out a scale with base 20 and ratio 1.2: two steps up and one step down. Then say what the row 20, 24, 28 does differently."
  type: short-answer
  answer: "Up: 20 × 1.2 = 24, and 24 × 1.2 = 28.8. Down: 20 ÷ 1.2 is about 16.7. The row 20, 24, 28 adds 4 each time and does not multiply."
  explanation: "Both rows begin alike. Dividing shows the difference: 28 ÷ 24 is about 1.17, not 1.2."
```

## Explainer

Picking sizes by eye may give you 14 here, 17 there and 36 for the title. The next person picks others.

A modular scale is a row of sizes made by one rule. You choose one size, the base, and one number, the ratio. To go up, you multiply by the ratio. To go down, you divide.

Here is an example with a base of 16 and a ratio of 1.5. Going up gives 16 × 1.5 = 24, then 36, then 54. Going down, 16 ÷ 1.5 is about 10.7. So the row is 10.7, 16, 24, 36 and 54.

Now give the steps jobs. A caption gets 10.7, rounded to 11. The text gets 16. A heading gets 24, and the title 36. The size 54 stays unused.

To check a row, divide neighbors. Both 24 ÷ 16 and 36 ÷ 24 are 1.5.

Compare this with adding 8 each time: 16, 24, 32, 40. The first step makes the size grow by a half. From 32 to 40 it grows only by a quarter. So with adding, the steps look smaller at the top. With multiplying, they keep their proportion.

The ratio decides how far apart the sizes lie. A small one such as 1.1 gives sizes that are hard to tell apart. A large one such as 2 gives only a few sizes that fit a page.

Some ratios have names from music. Three to two is called a fifth, and four to three a fourth. A name is no proof that anybody will like the page.

Leave the scale when a reader needs it. A title on a phone may have to be smaller. Round your numbers only at the end.
