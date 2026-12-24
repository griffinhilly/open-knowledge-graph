---
id: carroll-diagrams
title: Carroll Diagrams
domain: formal-sciences-and-logic
course: patterns-and-logic
prerequisites:
- id: sorting-by-attributes-logic
  type: hard
- id: venn-diagrams-logic
  type: soft
builds-toward:
- classifying-multiple-attributes
tags:
- classification
- tables
- logic
- sorting
stage: concrete-operations
status: validated
---

# Carroll Diagrams

## Core Idea
A Carroll diagram (named after Lewis Carroll, author of Alice in Wonderland and a mathematician) is a grid of four boxes that sorts things by two yes-or-no questions. The rows ask one question: red or not red? The columns ask the other: round or not round? Each thing goes in the one box that fits both answers. The second label is always the "not" of the first. So nothing is left out: everything has exactly one box.

## How It's Best Learned
1. Draw a cross on a large sheet, so that there are four boxes.
2. Label the rows: even, not even.
3. Label the columns: more than 10, not more than 10.
4. Take the number 14. Slide one finger along its row and one down its column. Where they meet is the box.
5. Place 7, 23, 6 and then 10. Since 10 is not more than 10, it goes with "not more than 10".
6. Say what a box tells you: this number is not even, and it is more than 10.
7. Do the same with clean clothes or books: comes in a pair or not, has more than one color or not. Small things are a choking risk for a child under 3 or one who mouths things.
8. Test your labels. "Red" and "blue" leave out a green cup. "Red" and "not red" leave out nothing.
9. Draw two circles that overlap for the same rules. The middle is the box "yes and yes". Outside both is the box "not and not".

Stuck? Sort everything by the rows first. Then sort each row by the columns.

## Common Misconceptions
- You read only one label. Read both labels of the box aloud, with your number.
- You take "not red" to mean blue. Ask where a green one goes.
- You say 10 is more than 10. It is just as much as 10, so it is not more.
- You put a red, round button in two boxes. Look for the one box that says both.
- You think the "not" boxes are for leftovers. Turn it around and look for something that is not red and not round.
- You think an empty box is a mistake. There is no square without four sides, so that box has to stay empty.

## Questions

```yaml
- question: "Rows: even, not even. Columns: more than 10, not more than 10. Where does the number 10 go?"
  type: multiple-choice
  options:
    - "Even, more than 10"
    - "Even, not more than 10"
    - "Not even, more than 10"
    - "Not even, not more than 10"
  answer: 1
  explanation: "10 is even. It is exactly 10, so it is not more than 10."

- question: "One row is for red things. What must the other row be for?"
  type: multiple-choice
  options:
    - "Blue things"
    - "Round things"
    - "Things that are not red"
    - "Things with no color"
  answer: 2
  explanation: "'Not red' takes in blue, green, white and all the rest, so everything has a row."

- question: "In two circles that overlap, a thing in the middle belongs in the box yes and yes."
  type: true-false
  answer: true
  explanation: "The middle is in both circles, so both rules fit. What lies outside both circles is in the box not and not."

- question: "Somebody labels the two rows cats and dogs. What goes wrong, and how can you mend it?"
  type: short-answer
  answer: "A rabbit has no row. Change the labels to cats and not cats, or to dogs and not dogs."
  explanation: "A label and its not leave nothing out."
```

## Explainer

Two circles can sort things by two rules. A grid with four boxes does the same job. It is called a Carroll diagram.

Try numbers. The rows say "even" and "not even". The columns say "more than 10" and "not more than 10".

- 14 is even and more than 10.
- 6 is even and not more than 10.
- 23 is not even and more than 10.
- 7 is not even and not more than 10.

Each number has just one box, because each question has just two answers: yes or no. Look out for 10. "Not more than 10" lets 10 in.

The second label is always the "not" of the first. If your rows said "red" and "blue", a green cup would have no place. With "red" and "not red", nothing is left out. "Not red" does not tell you the color. It only tells you what the color is not.

The same four groups are in two circles. The middle means yes and yes. The left part alone is yes and no. The right part alone is no and yes. Outside is no and no. Circles show at a glance what both share. Boxes give the outside a place of its own.

The diagram is named after Lewis Carroll, who wrote *Alice's Adventures in Wonderland*. His real name was Charles Dodgson, and he taught mathematics at Oxford. His book *The Game of Logic* has a square board with four parts: new and not-new, nice and not-nice. It is played with counters.

Try it: make a grid with secret labels and put in eight numbers. Can somebody find your labels?
