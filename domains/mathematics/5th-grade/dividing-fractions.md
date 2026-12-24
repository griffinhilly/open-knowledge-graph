---
id: dividing-fractions
title: Dividing Fractions
domain: mathematics
course: 5th-grade
prerequisites:
- id: multiplying-fractions
  type: hard
- id: fractions-as-division
  type: soft
- id: multiplying-mixed-numbers
  type: soft
- id: dividing-decimals
  type: soft
builds-toward:
- mixed-number-arithmetic
tags:
- fractions
- division
- arithmetic
stage: concrete-operations
status: validated
---
# Dividing Fractions

## Core Idea
Dividing by a fraction answers the question "how many groups of this fraction fit into that amount?" 3 / (1/4) = 12, because 12 quarter-pieces fit into 3 wholes. The algorithm -- "invert and multiply" (multiply by the reciprocal) -- is efficient but needs conceptual grounding. Dividing a/b by c/d is equivalent to multiplying a/b by d/c because division asks "how many of c/d fit in a/b?" and flipping the divisor converts the question into a multiplication. At fifth grade, students focus on dividing a whole number by a unit fraction and a unit fraction by a whole number, with extension to general fraction division.

## How It's Best Learned
You need measuring cups, a jug of lukewarm water, a bowl on a tray and a cloth. Have a grown-up beside you for the water part. Use plastic, not glass, and never hot water. Wipe up spills at once, because a wet floor is slippery. Keep small children away from the water.

1. Pour 1 cup of water into the bowl. Bet how many times 1/4 cup fits. Scoop and count: 4.
2. Write it: 1 ÷ 1/4 = 4. Empty the bowl at once when you are done.
3. Now work without water. How many quarters are in 3? Draw 3 bars and cut each into 4. There are 12.
4. Share a part. Shade 1/2 of a sheet and cut the shaded part for 3 people. Each gets 1/6 of the sheet: 1/2 ÷ 3 = 1/6.
5. Before each one, say: more or less than the first number?
6. Try two fractions: 3/4 ÷ 3/8. Write both as eighths. 6 eighths ÷ 3 eighths = 2.
7. The short way: turn over the second number and multiply: 3 ÷ 1/4 = 3 × 4.

If you get stuck, ask how many of these fit into it, and draw it.

## Common Misconceptions
- You may multiply and not divide, and write 4 ÷ 1/2 = 2. Ask how many halves fit into 4.
- You may turn over the first number. Turn over the one you divide by, the second.
- You may think dividing always makes less. How many quarters are in 3? There are 12.
- You may think multiplying always makes more. But 8 × 1/2 is 4.
- You may turn the story round. When 3 people share 1/2, it is 1/2 ÷ 3, not 3 ÷ 1/2.

## Questions

```yaml
- question: "What is 4 ÷ (1/2)?"
  type: multiple-choice
  options:
    - "2"
    - "4"
    - "8"
    - "1/8"
  answer: 2
  explanation: "4 ÷ (1/2) asks: 'How many half-sized pieces fit into 4 wholes?' Each whole contains 2 halves, so 4 wholes contain 4 × 2 = 8 halves. The answer is 8 — LARGER than what we started with (4). This surprises students who expect division to always make numbers smaller, but that assumption only holds when dividing by numbers greater than 1. Dividing by a fraction less than 1 always produces a result larger than the dividend."

- question: "Somebody wants to work out 2/3 ÷ 3/4 and writes 3/2 × 4/3. What went wrong?"
  type: multiple-choice
  options:
    - "Nothing. Both numbers have to be turned over."
    - "The first number must not be turned over too."
    - "They should have added the two fractions first."
    - "This way works only when the top number is 1."
  answer: 1
  explanation: "Only the number you divide by is turned over. Here that is 3/4, and it becomes 4/3. The first number stays 2/3. So it is 2/3 × 4/3 = 8/9."

- question: "You divide 5 by a fraction that is more than 0 and less than 1. The result is more than 5."
  type: true-false
  answer: true
  explanation: "Such a piece is smaller than 1, so more than 5 of them fit into 5. For example, 5 ÷ 1/4 = 20, and 5 ÷ 3/4 = 6 2/3. Dividing makes less only when you divide by more than 1."

- question: "The expression (1/3) ÷ 4 gives the same answer as (1/3) ÷ (1/4), because both involve the numbers 3 and 4."
  type: true-false
  answer: false
  explanation: "(1/3) ÷ 4 asks: 'If 1/3 of a pizza is shared equally among 4 people, how much does each get?' The answer is 1/12. (1/3) ÷ (1/4) asks: 'How many quarter-pieces fit into 1/3?' The answer is 4/3. These are completely different questions with different answers. The numbers 3 and 4 appear in both, but their role (divisor vs. part of a fraction) changes the entire meaning of the problem."

- question: "Explain in your own words why dividing 3 by (1/4) gives 12, not a number smaller than 3."
  type: short-answer
  answer: "3 ÷ (1/4) asks: 'How many quarter-sized pieces fit into 3 wholes?' Each whole contains 4 quarter-pieces, so 3 wholes contain 3 × 4 = 12 quarter-pieces. The result is 12 — larger than 3 — because dividing by a small number means fitting many small pieces into the total. Division only makes numbers smaller when the divisor is greater than 1. When the divisor is a fraction less than 1, the result is larger than the original."
  explanation: "Visualizing this with a picture — 3 rectangles, each cut into 4 pieces = 12 pieces total — makes the counterintuitive result concrete. The confusion comes from overgeneralizing 'division makes things smaller' beyond its actual scope. That pattern only holds for divisors greater than 1; it breaks down as soon as the divisor is a proper fraction."
```

## Explainer

Dividing can ask two things: how many fit, or how much each one gets. 3 ÷ 1/4 asks how many quarters fit into 3. Each 1 has 4 quarters, so the answer is 12. 1/2 ÷ 3 asks how much each of 3 people gets when they share a half. Each gets 1/6 of the whole.

You can often see the size of the answer before you work. Dividing by less than 1 gives more than you had, if you start with more than 0. Dividing by 1 gives the same. Dividing by more than 1 gives less. So 6 ÷ 3/4 must be more than 6. It is 8.

When both numbers are in the same kind of parts, you can count. 3/4 ÷ 1/8 is 6 eighths ÷ 1 eighth, and that is 6. The result need not be a whole number. 1/2 ÷ 3/4 is 2 fourths ÷ 3 fourths, and that is 2/3. In the kitchen, two thirds of a 3/4 cup fill 1/2 cup.

There is also a short way: turn over the second number and multiply. Why does it work? 4 quarters make 1, so dividing by 1/4 is the same as times 4. What about dividing by 2/3? Times 3 gives you the thirds. Then you make groups of 2 thirds, so there are half as many groups. Together that is times 3/2. So 4 ÷ 2/3 = 6.

Only the number you divide by is turned over: 2/3 ÷ 3/4 = 2/3 × 4/3 = 8/9. You can check any answer by multiplying back. 3 ÷ 1/4 is 12, and 12 × 1/4 = 3.
