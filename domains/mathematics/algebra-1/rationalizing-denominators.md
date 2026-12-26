---
id: rationalizing-denominators
title: Rationalizing Denominators
domain: mathematics
course: algebra-1
prerequisites:
- id: operations-with-radicals
  type: hard
- id: radical-expressions-simplifying
  type: soft
builds-toward: []
tags:
- radicals
- rationalization
- conjugate
- simplification
stage: abstract-reasoning
status: validated
---
# Rationalizing Denominators

## Core Idea
To rationalize a denominator is to rewrite a fraction so that no root stands below. For 1/√3, multiply top and bottom by √3 to get √3/3. Since √3/√3 is 1, the value does not change. With a sum below, such as 2 + √3, multiply top and bottom by its partner 2 − √3, called the conjugate. Then the bottom becomes 4 − 3 = 1. The form 1/√3 is not wrong, but the other one is easier to compare and add.

## How It's Best Learned
1. Work out √3 · √3 = 3 and √5 · √5 = 5.
2. Write 1/√3 and beside it √3/√3. Multiply and get √3/3.
3. Compare the decimals. 1/1.732 and 1.732/3 are both about 0.58.
4. Do 6/√3: 6√3/3 = 2√3. Shorten only numbers outside the root.
5. Multiply (3 + √2)(3 − √2) = 9 − 2 = 7. The middle terms cancel.
6. Use it: 1/(3 + √2) = (3 − √2)/7.
7. Simplify first when you can: √8 = 2√2, so 1/√8 = √2/4.

If you are stuck, write “top and bottom times the same” beside the fraction.

## Common Misconceptions
- “1/√3 = 1/3.” The top must be multiplied too, which gives √3/3.
- “I square it, then the root is gone.” Squaring changes the value.
- “√6/2 = √3.” The 6 is under the root and cannot be shortened with the 2.
- “For 1/(3 + √2) I multiply by √2.” The bottom is then 3√2 + 2, still with a root. Use 3 − √2.
- “The partner of 2 + √3 is 2 + √3.” Change the sign in the middle: 2 − √3.
- “1/√2 is a wrong answer.” It is right, and only the form differs.

## Questions

```yaml
- question: "Why may you multiply 1/√3 by √3/√3?"
  type: multiple-choice
  options: ["Roots may be moved up or down as you like.", "√3/√3 is 1, so the value stays.", "It makes the fraction larger, which does no harm.", "√3 · √3 is 9, a whole number."]
  answer: 1
  explanation: "Multiplying by 1 changes only the look: √3/3. And √3 · √3 is 3, not 9."

- question: "What clears the root from the bottom of 5/(4 − √3)?"
  type: multiple-choice
  options: ["multiplying top and bottom by √3", "multiplying top and bottom by 4 − √3", "multiplying top and bottom by 4 + √3", "multiplying only the bottom by 4 + √3"]
  answer: 2
  explanation: "(4 − √3)(4 + √3) = 16 − 3 = 13. The same sum again leaves a root, and changing the bottom alone changes the value."

- question: "Rationalizing the denominator changes the value of the fraction."
  type: true-false
  answer: false
  explanation: "You multiply by 1. Both 1/√2 and √2/2 are about 0.707."

- question: "Multiplying 1/(3 − √2) by √2/√2 clears all roots from the bottom."
  type: true-false
  answer: false
  explanation: "The bottom becomes 3√2 − 2, still with a root. The partner 3 + √2 works, because 9 − 2 = 7."

- question: "Why does 2 − √3 clear the root from 2 + √3, although √3 alone does not?"
  type: short-answer
  answer: "(2 + √3)(2 − √3) = 4 − 2√3 + 2√3 − 3 = 1, because the middle terms cancel."
  explanation: "Times √3 gives 2√3 + 3: one root goes and another comes."
```

## Explainer

A fraction can look different and still be the same number. You know that 1/2 = 2/4. In the same way, 1/√2 = √2/2. To rationalize the denominator means to write the fraction so that no root stands below.

With one root below, you multiply top and bottom by that root.

Here is a full example: 10/√5.

Multiply by √5/√5.
The top becomes 10√5.
The bottom becomes √5 · √5 = 5.
So you have 10√5/5.
Divide 10 by 5 and you get 2√5.

Check it by going back: 2√5 · √5 = 2 · 5 = 10. So 10/√5 is 2√5.

You can also check with decimals. √5 is about 2.236. Then 10/2.236 is about 4.47, and 2 · 2.236 is 4.472.

With two parts below, one root is not enough. Take 1/(3 + √2). Multiply top and bottom by the partner, 3 − √2, which has the other sign.

The bottom is 9 − 3√2 + 3√2 − 2 = 7.
The result is (3 − √2)/7.

The partner, the conjugate, works because the middle terms cancel. What is left has no root.

Why do people do this? Before calculators, 1.414/2 was much easier to work out than 1/1.414. Today the form still helps you compare two numbers and add them.

One warning: a number under a root may not be shortened with a number outside it.
