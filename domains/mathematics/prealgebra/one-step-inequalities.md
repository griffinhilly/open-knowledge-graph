---
id: one-step-inequalities
title: One-Step Inequalities
domain: mathematics
course: prealgebra
prerequisites:
- id: one-step-equations
  type: hard
- id: integers-and-number-line
  type: hard
- id: comparing-and-ordering-integers
  type: soft
builds-toward:
- solving-inequalities
- compound-inequalities
tags:
- inequalities
- solving
- number-line
- graphing
stage: abstract-reasoning
status: validated
---
# One-Step Inequalities

## Core Idea
An inequality compares two sides. The sign < means less than, > means greater than, and ≤ and ≥ allow “equal to” as well.

You solve it like an equation: for x + 3 > 7, take 3 away and get x > 4. The solution is a whole stretch of the number line, not one number. If you multiply or divide both sides by a negative number, the sign turns: −2x < 10 gives x > −5.

## How It's Best Learned
1. Solve x + 3 = 7 first: x = 4. This is the border for x + 3 > 7.
2. Test a number on each side. 5 + 3 = 8 fits, but 3 + 3 = 6 does not. So x > 4.
3. Draw it with an open circle at 4 and an arrow to the right. For ≥ the circle is filled.
4. Write 2 < 5 and multiply both sides by −1. Now −2 > −5, so the order has turned.
5. Solve −2x < 10. Divide by −2 and turn the sign: x > −5.
6. Test 0: 0 < 10 is true.
7. Write limits with signs. At least 12 is a ≥ 12, and at most 30 is w ≤ 30.

If you are stuck, find the border. Then test one number on each side.

## Common Misconceptions
- “−4x ≥ 20 gives x ≥ −5.” Dividing by −4 turns the sign, so x ≤ −5.
- “3x < −12 gives x > −4, because of the minus.” You divide by 3, which is positive: x < −4.
- “x > 4 means 5, 6, 7 and so on.” It also means 4.1 and 4.001.
- “At least 12 means more than 12.” The number 12 is allowed too: a ≥ 12.
- “Draw an open circle for ≤.” The border belongs to it, so fill the circle.

## Questions

```yaml
- question: "What are the solutions of −5x ≥ 30?"
  type: multiple-choice
  options:
    - "x ≥ −6"
    - "x ≤ 6"
    - "x ≤ −6"
    - "x ≥ 6"
  answer: 2
  explanation: "Dividing by −5 turns the sign. Test −7: 35 ≥ 30 is true. Test 0: 0 ≥ 30 is false."

- question: "Which picture shows x + 5 < 9?"
  type: multiple-choice
  options:
    - "open circle at 4, to the left"
    - "filled circle at 4, to the left"
    - "open circle at 4, to the right"
    - "open circle at 14, to the left"
  answer: 0
  explanation: "It means x < 4. The number 4 does not fit, so the circle is open. Smaller numbers lie to the left."

- question: "Multiplying both sides by a negative number leaves the sign as it is."
  type: true-false
  answer: false
  explanation: "2 < 5, but −2 > −5. The order on the number line turns around."

- question: "x − 3 > 7 has more solutions than you can count."
  type: true-false
  answer: true
  explanation: "It means x > 10: 10.1, 11, 100 and so on."

- question: "Why does the sign turn when you multiply both sides by −1? Use the number line."
  type: short-answer
  answer: "Each number jumps to the other side of zero, just as far away. What was farther right is then farther left: 1 < 3, but −1 > −3."
  explanation: "The signs < and > tell which number lies farther right. So they must turn when the order turns."
```

## Explainer

A ride may say that you must be at least 12 years old. That is not one age but many: 12, 13, 14 and so on. With the age a, you write a ≥ 12. A statement like this is an inequality.

There are four signs. The sign < means less than, and > means greater than. The signs ≤ and ≥ allow equal as well.

Here is one example from start to end: x + 3 > 7. Take 3 from both sides, and you get x > 4. Test 5: 5 + 3 = 8, and 8 > 7 is true. Test 4: 7 > 7 is false. So 4 is the border and does not belong. On a number line, draw an open circle at 4 and an arrow to the right.

A filled circle means that the border belongs. Some books use brackets and parentheses in place of the circles.

There is one new rule. When you multiply or divide both sides by a negative number, the sign turns. Look at 2 < 5. Multiply by −1, and you have −2 and −5. Now −2 > −5. The number line was mirrored at zero.

For example, take −3x < 12. Divide by −3 and turn the sign: x > −4. Test 0: 0 < 12 is true. Test −5: 15 < 12 is false.

The sign does not turn when you add or subtract, or when you multiply or divide by a positive number. This holds even with a negative number on the other side: 3x < −12 gives x < −4.

You may also meet 6 > x. Read from the other side, it says x < 6.
