---
id: subtracting-integers
title: Subtracting Integers
domain: mathematics
course: prealgebra
prerequisites:
- id: adding-integers
  type: hard
- id: absolute-value
  type: soft
- id: opposites-and-additive-inverses
  type: soft
- id: integers-and-number-line
  type: hard
builds-toward:
- integer-order-of-operations
- one-step-equations
- combining-like-terms
tags:
- integers
- subtraction
- operations
stage: abstract-reasoning
status: validated
---
# Subtracting Integers

## Core Idea
Subtracting a number is the same as adding its opposite: a − b = a + (−b).
So 3 − (−5) = 3 + 5 = 8, and −2 − 4 = −2 + (−4) = −6.
The reason is that 3 − (−5) asks how far it is from −5 up to 3, which is 8 steps.
Only the number after the minus sign changes, never the first one.

## How It's Best Learned
1. Follow a pattern: 6 − 2, 6 − 1, 6 − 0, 6 − (−1), 6 − (−2). The answers are 4, 5, 6, 7, 8.
2. Draw a number line. Find 3 − (−5) as the way from −5 to 3.
3. Rewrite. Copy the first number, turn the minus into plus, and take the opposite of the second: −6 − (−2) = −6 + 2.
4. Add as you learned: the answer is −4.
5. Mix the cases: −3 − 5, −3 − (−5), 3 − 5 and 3 − (−5). The answers are −8, 2, −2 and 8.
6. Try stories. For how much warmer it got, take end minus start.

If you are stuck, ask from where to where, and count the steps through zero.

## Common Misconceptions
- “3 − (−5) = −2.” That is 3 − 5. Taking away −5 adds 5, so it is 8.
- “−3 − 5 = 8, since two negatives make a positive.” Here 5 is taken away, not −5. It is −8.
- “−4 − (−9) = 4 + 9.” The first number stays: −4 + 9 = 5.
- “Subtracting always makes smaller.” 1 − (−3) = 4.
- “5 − 8 and 8 − 5 are the same.” They are opposites, −3 and 3.

## Questions

```yaml
- question: "Someone writes 3 − (−5) = −2. What did they do?"
  type: multiple-choice
  options:
    - "They worked out 3 + 5."
    - "They worked out 3 − 5."
    - "They worked out −3 − 5."
    - "They worked out 5 − 3."
  answer: 1
  explanation: "3 − 5 = −2, so the minus of −5 was lost. Taking away −5 is adding 5, which gives 8. The other sums would give 8, −8 and 2."

- question: "Which one is equal to −4 − (−9)?"
  type: multiple-choice
  options:
    - "−4 − 9"
    - "4 − 9"
    - "−4 + 9"
    - "4 + 9"
  answer: 2
  explanation: "Subtracting −9 is adding 9, and the first number stays: −4 + 9 = 5. The others are −13, −5 and 13."

- question: "−7 − 3 and −7 + (−3) are equal."
  type: true-false
  answer: true
  explanation: "Subtracting 3 is adding its opposite, −3. Both are −10."

- question: "Subtracting a negative number always gives a positive answer."
  type: true-false
  answer: false
  explanation: "The answer is larger than the first number, but it can stay below zero: −9 − (−4) = −5."

- question: "Why does subtracting a negative number give the same as adding a positive number? Use a number line or counters."
  type: short-answer
  answer: "3 − (−5) asks how far it is from −5 to 3. There are 5 steps to zero and 3 more, which is 8, the same as 3 + 5. With counters, taking away 5 minus counters makes the pile worth 5 more."
  explanation: "The saying “two negatives make a positive” is no reason, and it is false for −3 − 5."
```

## Explainer

Why is 5 − 2 = 3? Because 2 + 3 = 5. Subtraction asks what you must add to the second number to get the first.

The same question works below zero. What is 3 − (−5)? Ask what you must add to −5 to get 3. You go 5 steps up to zero and 3 more. That makes 8, the same as 3 + 5.

This gives the rule: a − b = a + (−b). To subtract a number, add its **opposite**. The answer is the way from b to a on the number line. Taking away a positive number moves you left. Taking away a negative number moves you right.

Here is a worked example. Find −6 − (−2).

Keep the first number. Change the minus into plus, and take the opposite of the second:
−6 + 2
The signs differ, so take 6 − 2 = 4. The larger size is negative:
−4
Check it by adding. −2 + (−4) = −6, which is the first number.

You may have heard that two negatives make a positive. For subtraction, this fits only when a negative number is taken away. −3 − 5 has two minus signs, but the number taken away is 5. The answer is −8.

Order matters. Turning a subtraction around gives the opposite: 3 − 8 = −5, but 8 − 3 = 5.

Here is a use. The morning is at −6 degrees and noon is at 11 degrees. How much warmer is it? Take end minus start: 11 − (−6) = 17 degrees.

Counters show it too. Take a + for one and a − for minus one. To find 3 − (−5), start with 3 plus counters. You need to take away 5 minus counters, but there are none. So put in 5 pairs of + and −. Each pair is worth 0. Now take away the 5 minus counters. You have 8 plus counters left.

A negative answer is fine. 3 − 5 = −2.
