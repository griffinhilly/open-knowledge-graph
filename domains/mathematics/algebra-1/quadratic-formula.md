---
id: quadratic-formula
title: The Quadratic Formula
domain: mathematics
course: algebra-1
prerequisites:
- id: solving-quadratics-by-factoring
  type: hard
- id: square-roots-intro
  type: hard
- id: literal-equations
  type: soft
- id: radical-expressions-simplifying
  type: soft
- id: vertex-form
  type: soft
builds-toward:
- discriminant
- complex-numbers-intro
tags:
- quadratic-formula
- quadratics
- solving
- roots
stage: abstract-reasoning
status: validated
---
# The Quadratic Formula

## Core Idea
The equation ax² + bx + c = 0 has the solutions x = (−b ± √(b² − 4ac)) / (2a). Here a is not 0. This formula works for every quadratic equation, also when nothing can be factored. The sign ± means once with plus and once with minus. If a negative number stands under the root, there is no real solution. That means no number on the number line fits.

## How It's Best Learned
1. Bring all terms to one side, and write down a, b and c with their signs.
2. Work out b² − 4ac first, and by itself.
3. For 2x² + 3x − 5 = 0 you get 9 + 40 = 49, and the root is 7.
4. Put it into the formula: (−3 ± 7) / 4.
5. Calculate twice: 4/4 = 1 and −10/4 = −5/2.
6. Put both into the equation.
7. Take an equation that you can factor, and compare.
8. Then try x² − 6x + 7 = 0, which gives 3 ± √2.

If you get stuck, put each number into parentheses: (−6)² − 4 · (1) · (7).

## Common Misconceptions
- “(−6 ± √28) / 2 is −6 ± √7.” The −6 is halved too: −3 ± √7.
- “b = −4, so b² = −16.” The square is 16.
- “b = −6, so the formula begins with −6.” The formula begins with −b, which is 6.
- “x² + 5x = 3, so c = 3.” First bring it to 0, and then c = −3.
- “√(9 + 16) = 3 + 4.” First add, then take the root, which is 5.

## Questions

```yaml
- question: "What is b² − 4ac for 2x² + 3x − 5 = 0?"
  type: multiple-choice
  options:
    - "−31"
    - "9"
    - "49"
    - "−49"
  answer: 2
  explanation: "You get 3² − 4 · 2 · (−5) = 9 − (−40) = 9 + 40. The value −31 comes out if the minus of −5 is lost."

- question: "For x² − 6x + 9 = 0 the formula gives x = (6 ± 0) / 2, so there are two different solutions."
  type: true-false
  answer: false
  explanation: "Both 6 + 0 and 6 − 0 are equal, so there is only x = 3."

- question: "Why does the formula help where factoring gets stuck?"
  type: short-answer
  answer: "Factoring with whole numbers needs a pair that fits. The formula only needs a, b and c, and it also gives solutions with a root."
  explanation: "For example, x² + 3x − 7 = 0 has no such pair. Its solutions are (−3 ± √37) / 2, about 1.5 and −4.5."
```

## Explainer

Some equations, such as x² + 3x − 7 = 0, have no pair of whole numbers. They still have solutions. The quadratic formula finds them.

For ax² + bx + c = 0 it says x = (−b ± √(b² − 4ac)) / (2a). It begins with −b. The sign ± means two calculations. The root covers b² − 4ac. This part is called the discriminant. The 2a goes below the whole top.

Here is a full example: 2x² − 4x = 3.

First bring it to zero:
2x² − 4x − 3 = 0

So a = 2, b = −4 and c = −3. Work out what is under the root:
16 − 4 · 2 · (−3) = 16 + 24 = 40

Now put everything in:
x = (4 ± √40) / 4

This simplifies to 1 ± √10/2. The two solutions are about 2.58 and −0.58.

Check 2.58: 2 · 6.66 − 10.32 is about 3. The small rest comes from rounding. For −0.58 you get 2 · 0.34 + 2.32, which is about 3 as well.

The parts have a meaning. The value −b/(2a) is the middle of the two solutions, the x of the vertex. The vertex is the lowest or highest point of the curve. The root part is the step to each side.

What is under the root tells how many solutions there are. Above 0 there are two, at 0 there is one, and below 0 there is none among the real numbers.

If you see the factors at once, factor, because it is quicker. Otherwise the formula always works.
