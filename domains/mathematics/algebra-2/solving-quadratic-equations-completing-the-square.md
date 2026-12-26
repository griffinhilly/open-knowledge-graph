---
id: solving-quadratic-equations-completing-the-square
title: Solving Quadratic Equations by Completing the Square
domain: mathematics
course: algebra-2
prerequisites:
- id: solving-quadratics-by-factoring
  type: hard
- id: square-roots-intro
  type: hard
- id: operations-with-complex-numbers
  type: soft
builds-toward:
- quadratic-formula-review
- graphing-quadratic-functions
- conic-sections-circles
- conic-sections-parabolas
tags:
- quadratics
- completing-the-square
- solving-equations
stage: abstract-reasoning
status: validated
---
# Solving Quadratic Equations by Completing the Square

## Core Idea
You can solve (x + 3)² = 16 at once, since x + 3 is 4 or −4. Completing the square means turning an equation into this form.

For x² + 6x, take half of 6 and square it. So add 9 on both sides. If a number stands in front of x², divide it away first. This method works for every equation with x², also when no whole numbers fit.

## How It's Best Learned
1. Solve (x + 3)² = 16. Two roots give 1 and −7.
2. Draw x² + 6x as a square and two strips, each 3 wide. The missing corner is 9.
3. Solve x² + 6x = 7. Add 9 on both sides to get (x + 3)² = 16.
4. With an odd number, x² + 3x needs (3/2)² = 9/4.
5. With a number in front, as in 2x² + 12x = 14, divide by 2 first.
6. Put both solutions back into the first line.

If you are stuck, write half of the middle number in the parentheses. Multiply out and see what is too much.

## Common Misconceptions
- “Add 9 on the left.” Add it on the right as well.
- “For x² + 6x, add 36.” Halve first, then square: 3² = 9.
- “2x² + 12x needs 36.” Divide by 2 first.
- “(x + 1)² = 25 gives x = 4.” The case x + 1 = −5 gives −6 too.
- “√16 is 4 and −4.” The root sign means 4. The equation x² = 16 has the solutions 4 and −4.

## Questions

```yaml
- question: "What do you add on both sides of x² + 10x = 3 to get a perfect square on the left?"
  type: multiple-choice
  options:
    - "5"
    - "25"
    - "10"
    - "100"
  answer: 1
  explanation: "Half of 10 is 5, and 5² = 25, so (x + 5)² = 28. The number 5 is not squared yet, and 100 squares without halving."

- question: "You reach (x − 4)² = −9. How many real solutions are there?"
  type: multiple-choice
  options:
    - "two: 7 and 1"
    - "one: 4"
    - "none"
    - "two: 13 and −5"
  answer: 2
  explanation: "No real number has the square −9. The numbers 7 and 1 belong to (x − 4)² = 9. The complex solutions are 4 + 3i and 4 − 3i."

- question: "The square (2x + 4)² is equal to 2x² + 8x + 16."
  type: true-false
  answer: false
  explanation: "(2x + 4)² = 4x² + 16x + 16. So for 2x² + 8x, divide every term by 2 first. Then x² + 4x needs only 4."

- question: "The solutions of (x + 3)² = 16 are 1 and −7."
  type: true-false
  answer: true
  explanation: "x + 3 = 4 gives 1, and x + 3 = −4 gives −7. Check: 4² = 16 and (−4)² = 16."

- question: "Solve x² + 6x = 7 by completing the square. Why do you add 9 on both sides?"
  type: short-answer
  answer: "(x + 3)² = 16, so x = 1 or x = −7. Adding 9 makes a perfect square on the left. Adding it on the right too keeps the two sides equal."
  explanation: "Check: 1 + 6 = 7 and 49 − 42 = 7."
```

## Explainer

Start with (x + 3)² = 16. Either x + 3 = 4 or x + 3 = −4. So x is 1 or −7. The sign √ means one value, but two numbers have the square 16.

Now take x² + 6x = 7. This is harder, because x stands in two places.

Draw it. Make a square x by x. Add a strip that is 6 wide, cut into two strips of 3. Lay them along two sides of the square. A corner of 3 by 3, which is 9, stays empty.

Fill it: x² + 6x + 9 is (x + 3)². Do the same on the right: 7 + 9 = 16. Now you are back at the first equation.

This is called **completing the square**. The rule is to add the square of half the number in front of x.

**One example from start to end.** Solve 2x² − 8x = 10.

A number stands in front of x², so divide by 2: x² − 4x = 5.

Half of −4 is −2, and its square is 4. Add 4 on both sides: (x − 2)² = 9.

So x − 2 = 3 or x − 2 = −3. That gives x = 5 or x = −1.

Check: 2 · 25 − 40 = 10 and 2 · 1 + 8 = 10. Both fit.

Not every number is a square. From (x − 4)² = 7 you get 4 + √7 and 4 − √7.

A right side of 0 gives one solution. A right side below 0 gives no real solution, but two complex ones.

You may not need this method every time. When an equation factors with whole numbers, factoring is quicker. Completing the square also works when factoring does not.
