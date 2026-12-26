---
id: leading-and-line-spacing
title: Leading and Line Spacing
domain: arts-and-aesthetics
course: design-principles
prerequisites:
- id: typography-fundamentals
  type: hard
- id: kerning-and-letter-spacing
  type: soft
builds-toward:
- responsive-typography
- typography-readability-legibility
tags:
- typography
- spacing
- readability
stage: abstract-reasoning
status: validated
---
# Leading and Line Spacing

## Core Idea
Leading rhymes with “sledding”. It is the distance from one baseline to the next, and the baseline is the line that letters stand on. Type of 16 with leading of 24 is written 16/24 and called 16 on 24. A rule of thumb for ordinary text is 120 to 150 percent of the type size, while the web standard for easy reading asks for at least 150. Long lines often need more, and large titles less.

## How It's Best Learned
Work alone or with any partner. You need a printed page, a ruler, paper and a pencil.

1. Find two lines of print and mark their baselines.
2. Measure from baseline to baseline, not the white strip.
3. If you know the type size in points, turn it into millimeters first. One point is about 0.35 millimeters, so 11 points is about 3.9. Divide your distance by that. Is the result between 1.2 and 1.5?
4. Copy a paragraph by hand twice, with rows 7 and 10 millimeters apart.
5. Count the lines. Work out lines times leading for each.
6. Make the lines half as long and work it out again.
7. Letter a title in two lines. Slide them together until they read as one.

If you are stuck, put one finger on the foot of an h and another on the foot of the h below. That distance is the leading.

## Common Misconceptions
- “Leading is the empty strip between lines.” It runs from baseline to baseline and includes the letters.
- “Leading of 8 gives 8 of air.” With type of 16 the lines would run into each other.
- “One percentage fits everything.” Large titles usually get less, and long lines more.
- “Shorter lines save paper.” They make more lines, so the text gets taller.

## Questions

```yaml
- question: "Type is 16 px. Someone wants 8 px of extra room between the lines. Which leading is that?"
  type: multiple-choice
  options:
    - "8 px"
    - "16 px"
    - "24 px"
    - "32 px"
  answer: 2
  explanation: "Leading is type size plus extra room: 16 + 8 = 24. With 8 px the lines would lie on top of each other."

- question: "A text of 1200 characters has 60 in a line and a leading of 20 px. Now each line holds only 40. What happens to its height?"
  type: multiple-choice
  options:
    - "It grows to 600 px."
    - "It stays 400 px."
    - "It shrinks to 270 px."
    - "It grows to 800 px."
  answer: 0
  explanation: "Before: 20 lines × 20 = 400. After: 30 lines × 20 = 600. Shorter lines mean more lines."

- question: "Very long lines often get more leading, since the eye has a long way back to the next line."
  type: true-false
  answer: true
  explanation: "More room makes the next line easier to pick out. Making the lines shorter is the other repair."

- question: "A leading of 130 percent fits every text, whatever its line length and size."
  type: true-false
  answer: false
  explanation: "It is a rule of thumb. A two-line title often needs less, long lines more, and the web standard for easy reading asks for 150."

- question: "A text has type of 20 px and leading of 150 percent. How many lines fit into a field 360 px high? What changes if you set the leading to 120 percent?"
  type: short-answer
  answer: "150 percent of 20 is 30, and 360 ÷ 30 = 12 lines. 120 percent is 24, and 360 ÷ 24 = 15 lines."
  explanation: "Divide by the leading, not by the type size. Three more lines fit, but they stand closer."
```

## Explainer

Printers once put thin strips of the metal lead between rows of metal type. That is where the word leading comes from. It rhymes with “sledding”.

Leading is measured from one baseline to the next. “16 on 24” means type of 16 with baselines 24 apart. The extra room is the difference: 24 − 16 = 8.

Here is an example. You have 900 characters in type of 16. A line holds 45 characters, and the leading is 24. That makes 900 ÷ 45 = 20 lines. The height is 20 × 24 = 480. The field is only 400 high.

One way out is a leading of 20. Then 20 × 20 = 400, and the text fits. But 20 ÷ 16 is only 125 percent.

Another way is lines of 60 characters. That makes 15 lines, and 15 × 24 = 360. The text fits and keeps 150 percent. So look at line length and leading together.

A rule of thumb is 120 to 150 percent of the type size. The web standard for easy reading, at its strictest level called AAA, asks for at least 150.

With long lines, the eye has a long way back to the next one. So people give them more room. Large titles are different. At 150 percent, a title of 60 has a leading of 90. Its two lines may look like two titles. People often take 100 to 120 percent instead.

On web pages the extra room is split, half above the letters and half below. Write the line height as a bare number, such as 1.5. Then it grows with the letters.

None of this is a law. In one small study with eight readers who had an eye disease, wider line spacing did not make them faster. Ask your own readers.
