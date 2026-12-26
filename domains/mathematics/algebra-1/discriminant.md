---
id: discriminant
title: The Discriminant
domain: mathematics
course: algebra-1
prerequisites:
- id: quadratic-formula
  type: hard
builds-toward:
- complex-numbers-intro
- conic-sections-overview
tags:
- discriminant
- quadratics
- number-of-solutions
- roots
stage: abstract-reasoning
status: validated
---
# The Discriminant

## Core Idea
The discriminant is D = b² − 4ac. It is the part under the root in the quadratic formula. If D is above 0, there are two real solutions. Real numbers are all the numbers on the number line. If D = 0, there is one solution, and if D is below 0, there is no real solution. On a graph, the parabola meets the x-axis twice, once or never. So you know how many solutions there are before you solve.

## How It's Best Learned
1. Bring the equation to the form “… = 0”. Write down a, b and c with their signs.
2. Work out b² first, then 4ac, and then subtract.
3. Try three equations. For x² − 5x + 6 you get 25 − 24 = 1, so two solutions. For x² − 6x + 9 you get 36 − 36 = 0, so one. For x² + 2x + 5 you get 4 − 20 = −16, so none.
4. Solve the first two and compare.
5. Draw all three and count the meetings with the x-axis.
6. Try a story: can a ball that is 16t − 4t² + 5 meters high reach 25 meters?

If you get stuck, put each number into parentheses: (−5)² − 4 · (1) · (6).

## Common Misconceptions
- “D = 0 means no solution.” It means one solution, −b/(2a).
- “D = 25, so the solution is 25.” D only tells how many there are.
- “b = −3, so b² = −9.” The square is 9.
- “x² + 4x = −4 has c = −4.” First bring it to 0, and then c = 4.
- A negative D does not always mean a mistake. It can mean that there is no real solution.

## Questions

```yaml
- question: "A ball is 16t − 4t² + 5 meters high after t seconds. For 25 meters you get 4t² − 16t + 20 = 0. What does the discriminant tell?"
  type: multiple-choice
  options:
    - "It is 576, so the ball gets there twice."
    - "It is −64, so the ball needs 64 seconds."
    - "It is −64, so the ball never gets that high."
    - "It is 0, so the ball just gets there."
  answer: 2
  explanation: "You get (−16)² − 4 · 4 · 20 = 256 − 320 = −64. The value 576 comes out if you add the two parts. The highest point of the ball is 21 meters."

- question: "The discriminant of 9x² − 12x + 4 = 0 is 144 − 144 = 0. What do you know?"
  type: multiple-choice
  options:
    - "There is no real solution."
    - "There is one real solution, 2/3."
    - "There is one real solution, 0."
    - "There are two, 2/3 and −2/3."
  answer: 1
  explanation: "The one solution is −b/(2a) = 12/18 = 2/3. Check: 9 · 4/9 − 12 · 2/3 + 4 = 4 − 8 + 4 = 0."

- question: "If a, b and c are whole numbers and D is above 0 but no square number, the equation has two solutions and cannot be factored with whole numbers."
  type: true-false
  answer: true
  explanation: "The root stays in the solutions. For example, x² − 4x − 1 = 0 has D = 20 and the solutions 2 ± √5."

- question: "A discriminant of 0 means that there is no real solution."
  type: true-false
  answer: false
  explanation: "There is one, −b/(2a). The vertex of the parabola touches the x-axis. “None” belongs to D below 0."

- question: "What do the three cases of the discriminant look like on the graph of y = ax² + bx + c?"
  type: short-answer
  answer: "If D is above 0, the curve crosses the x-axis at two points. If D = 0, its vertex touches the axis. If D is below 0, it lies wholly above or below the axis."
  explanation: "The solutions of ax² + bx + c = 0 are the places where the height is 0."
```

## Explainer

The quadratic formula is x = (−b ± √D) / (2a). In it, D = b² − 4ac is called the discriminant. Only D decides whether the sign ± brings two numbers, one or none.

There are three cases, and each has its picture. If D is above 0, you add the root once and subtract it once. The parabola crosses the x-axis twice. If D = 0, both ways give the same number. The curve only touches the axis. If D is below 0, no real number is the root. The curve never meets the axis. Later you will meet numbers that go further.

Here is a full example. Does 3x² − 5x + 1 = 0 have solutions, and of which kind?

Read off a = 3, b = −5 and c = 1. Then work out D:
D = (−5)² − 4 · 3 · 1 = 25 − 12 = 13

The value 13 is above 0, so there are two real solutions. It is not a square number, so they keep a root: (5 ± √13) / 6. These are about 1.43 and 0.23.

Check them. Their sum is about 1.66, close to 5/3, as the formula says it should be. Put 0.23 into the equation: 3 · 0.0529 − 1.15 + 1 is about 0.01, which is nearly 0.

Square numbers are special. If a, b and c are whole and D is 1, 4, 9, 25 and so on, you can factor the expression.

Here is a use. Can a fence of 20 m go around a garden of 30 m²? One side is x, the other 10 − x. So x(10 − x) = 30, which becomes x² − 10x + 30 = 0. Here D = 100 − 120 = −20. It cannot be done.


