---
id: operations-with-radicals
title: Operations with Radicals
domain: mathematics
course: algebra-1
prerequisites:
- id: radical-expressions-simplifying
  type: hard
- id: combining-like-terms
  type: hard
builds-toward:
- rationalizing-denominators
- complex-numbers-intro
tags:
- radicals
- addition
- subtraction
- multiplication
- operations
stage: abstract-reasoning
status: validated
---
# Operations with Radicals

## Core Idea
Roots of the same number can be added like terms with the same letter: 3√5 + 7√5 = 10√5. Roots of different numbers cannot, so √2 + √3 stays as it is. Simplify first, because the same root may be hidden: √12 + √27 = 2√3 + 3√3 = 5√3. Times is freer: √3 · √5 = √15, for numbers not below 0. Divided by works the same way: √40 / √10 = √4 = 2.

## How It's Best Learned
1. Write 3x + 7x = 10x, and under it 3√5 + 7√5 = 10√5.
2. Test it with decimals. √5 is about 2.24, and 3 of them and 7 of them are 10 of them.
3. Simplify first: √12 + √75 = 2√3 + 5√3 = 7√3.
4. Show that √9 + √16 is 7, while √25 is 5.
5. Multiply: √6 · √10 = √60 = 2√15.
6. Numbers in front multiply with each other: 2√3 · 5√2 = 10√6.
7. With parentheses, multiply every term:
√3(√3 + 4) = 3 + 4√3
(4 + √2)(4 − √2) = 16 − 2 = 14
(1 + √3)² = 4 + 2√3

If you are stuck, ask “plus or times?” before anything else.

## Common Misconceptions
- “√3 + √5 = √8.” About 1.73 + 2.24 is 3.97, but √8 is about 2.83.
- “√12 + √27 cannot be joined.” Simplify first: 5√3.
- “√3 · √5 cannot be joined.” That holds for plus, but times gives √15.
- “4√7 + 5√7 = 9√14.” The number inside stays: 9√7.
- “3 · √8 = √24.” The 3 stands outside. It is 6√2, which is √72.
- “(1 + √3)² = 1 + 3.” The middle part is missing: 4 + 2√3.

## Questions

```yaml
- question: "What is √12 + √75?"
  type: multiple-choice
  options: ["√87", "7√3", "29√3", "7√6"]
  answer: 1
  explanation: "2√3 + 5√3 = 7√3. Adding inside gives √87, about 9.3, but the sum is about 12.1."

- question: "Which line is right?"
  type: multiple-choice
  options: ["√3 + √5 = √8", "√3 + √5 = √15", "√3 · √5 = √15", "√3 · √5 = √8"]
  answer: 2
  explanation: "Times may go under one root, but plus may not. The sum √3 + √5 is about 3.97."

- question: "3√5 + 7√5 = 10√5, just as 3x + 7x = 10x."
  type: true-false
  answer: true
  explanation: "Both times you count how many of the same kind there are."

- question: "√2 + √8 cannot be written as one term."
  type: true-false
  answer: false
  explanation: "√8 = 2√2, so the sum is 3√2."

- question: "Why can √12 + √27 be written as one term, but √12 + √20 cannot?"
  type: short-answer
  answer: "√12 = 2√3 and √27 = 3√3 are the same kind, so you get 5√3. √20 = 2√5 is another kind, so 2√3 + 2√5 stays."
  explanation: "Simplify each root as far as it goes, then compare the numbers inside."
```

## Explainer

A root can be counted like a letter. Think of 3x + 7x = 10x. In the same way, 3√5 + 7√5 = 10√5. You have 3 of them and then 7 more.

Different numbers under the root sign are different kinds. So √2 + √3 stays as it is.

Some roots hide the same kind, and you only see it after you simplify.

Here is a full example:
√50 + 2√18 − √3.

First simplify each root. √50 = 5√2. Next, √18 = 3√2, so 2√18 = 6√2.
Now two terms are alike: 5√2 + 6√2 = 11√2.
The √3 is another kind.
So the result is 11√2 − √3.

Check it with decimals. √50 is about 7.07, 2√18 is about 8.49, and √3 is about 1.73. That gives 7.07 + 8.49 − 1.73 = 13.83. The result gives 11 · 1.414 − 1.73, which is about 13.82. The last digit differs only because of rounding.

Times works for any two such roots. √6 · √10 = √60 = 2√15. Numbers in front multiply with each other. A root times itself gives the number inside, so √7 · √7 = 7.

Plus is where many slips happen. You may not put two roots under one sign when you add. √9 + √16 is 3 + 4 = 7. But √25 is 5.

With parentheses, multiply every term, as you do with letters.

Divided by works like times. √40 / √10 = √4 = 2.
