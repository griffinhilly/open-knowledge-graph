---
id: quadratic-formula-review
title: Quadratic Formula Review and Applications
domain: mathematics
course: algebra-2
prerequisites:
  - id: solving-quadratic-equations-completing-the-square
    type: hard
  - id: complex-numbers-intro
    type: soft
builds-toward:
  - graphing-quadratic-functions
  - quadratic-inequalities
  - fundamental-theorem-of-algebra
tags: [quadratics, quadratic-formula, discriminant, applications]
stage: abstract-reasoning
status: validated
---

# Quadratic Formula Review and Applications

## Core Idea
The quadratic formula solves every equation ax² + bx + c = 0, where a is not 0: x = (−b ± √(b² − 4ac))/(2a). The sign ± means once with plus and once with minus.

The number under the root, D = b² − 4ac, is called the discriminant. If D is above 0, there are two real solutions. If D = 0, there is one. If D is below 0, there are two complex ones. First bring everything to one side. Then read a, b and c with their signs.

## How It's Best Learned
1. Bring all terms to one side. Write down a, b and c with their signs.
2. Work out D first, since it tells you what is coming.
3. With D = 49 the root goes away. With D = 12 a root stays, 2√3. With D = −64 you get 8i.
4. Write the fraction bar under the whole top.
5. Solve x² − 6x + 25 = 0. You get 3 + 4i and 3 − 4i. Put one back in.
6. Before you use the formula, look for a shorter way. Is there no x-term, or are there two easy factors?

If you are stuck, write −b as −( ) with b inside.

## Common Misconceptions
- “b = −5, so the top begins with −5.” The top begins with −b, and −(−5) = 5.
- “x = −6 ± √20 / 2.” The 2 divides the −6 as well: −3 ± √5.
- “D = 9 − 4 · 2 · (−2) = −7.” Minus times minus is plus: 9 + 16 = 25.
- “D below 0 means that nothing solves it.” No real number does, but two complex ones do.
- “a = 3, so I divide by 3.” Divide by 2a = 6.

## Questions

```yaml
- question: "For x² + 4x + 13 = 0 the discriminant is 16 − 52 = −36. What follows?"
  type: multiple-choice
  options:
    - "There is one real solution"
    - "There is no solution of any kind"
    - "There are two complex solutions"
    - "There are two real solutions"
  answer: 2
  explanation: "Since √−36 is 6i, x = (−4 ± 6i)/2 = −2 ± 3i. No real number fits, and the curve does not meet the x-axis."

- question: "For 3x² − 6x + 3 = 0 the discriminant is 0. What does the graph do?"
  type: multiple-choice
  options:
    - "It touches the x-axis at one point"
    - "It crosses the x-axis at two points"
    - "It stays below the x-axis everywhere"
    - "It lies on the x-axis"
  answer: 0
  explanation: "The only solution is x = 6/6 = 1. The turning point (1, 0) lies on the axis. Check: 3 − 6 + 3 = 0."

- question: "The quadratic formula comes from completing the square with letters in place of numbers."
  type: true-false
  answer: true
  explanation: "Divide by a, move c/a, add the square of half of b/a and take the root. The result is the formula."

- question: "If D is 49, the solutions of an equation with whole numbers a, b and c still hold a root."
  type: true-false
  answer: false
  explanation: "Since √49 = 7, the root goes away: x = (−b ± 7)/(2a) is a whole number or a fraction."

- question: "Solve x² − 5x + 6 = 0 with the formula. Which slip with the sign of b is easy to make?"
  type: short-answer
  answer: "x = (5 ± √(25 − 24))/2 = (5 ± 1)/2, which gives 3 and 2. The easy slip is to write −5 on top, although b = −5 makes −b = 5."
  explanation: "With the slip you get −2 and −3. Put −2 back: 4 + 10 + 6 = 20, not 0."
```

## Explainer

The **quadratic formula** solves ax² + bx + c = 0 in one go, for every a that is not 0:

x = (−b ± √(b² − 4ac))/(2a)

It is completing the square, done once with letters.

Before you use it, put 0 on the right side. Then read a, b and c with their signs. So x² = 5x − 3 becomes x² − 5x + 3 = 0, with 1, −5 and 3.

The number under the root, D = b² − 4ac, is the **discriminant**. It gives three cases:

- x² − 4x + 3 = 0 has D = 4 and two solutions, 1 and 3.
- x² − 4x + 4 = 0 has D = 0 and only one, 2.
- x² − 4x + 5 = 0 has D = −4.

**One example from start to end.** Solve that last one, x² − 4x + 5 = 0.

Here a = 1, b = −4 and c = 5. So x = (4 ± √−4)/2 = (4 ± 2i)/2 = 2 ± i.

Check 2 + i. First, (2 + i)² = 3 + 4i. Next, −4(2 + i) = −8 − 4i. Then add all three parts: 3 + 4i − 8 − 4i + 5 = 0. It fits.

The two solutions differ only in the sign of the part with i. Such numbers are called **conjugates**.

On a graph, the curve crosses the x-axis twice, touches it once, or misses it. These match the three cases.

The number −b/(2a) lies halfway between the two solutions. It is the same for both, since only the part with the root differs.

In the example, −b/(2a) is 4/2 = 2. The two solutions, 2 + i and 2 − i, have that same real part.

The formula always works, but a shorter way may fit. With x² = 81, just take the two roots, 9 and −9. With x² − 5x = 0, factor out x to get 0 and 5. Do not divide by x, or you lose the solution 0.
