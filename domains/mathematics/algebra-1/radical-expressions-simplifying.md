---
id: radical-expressions-simplifying
title: Simplifying Radical Expressions
domain: mathematics
course: algebra-1
prerequisites:
- id: square-roots-intro
  type: hard
- id: exponent-rules-product-power-quotient
  type: soft
- id: rational-expressions-intro
  type: soft
- id: rational-and-irrational-numbers
  type: soft
builds-toward:
- operations-with-radicals
- quadratic-formula
- segment-and-distance
tags:
- radicals
- simplifying
- square-roots
- perfect-squares
stage: abstract-reasoning
status: validated
---
# Simplifying Radical Expressions

## Core Idea
A square root is in simplest form when no square number except 1 divides the number under it. The tool is √(a · b) = √a · √b, when a and b are not below 0. Find the largest square number that divides the number inside, and take its root out. For example, √72 = √(36 · 2) = 6√2. The value stays the same, and only the writing is shorter.

## How It's Best Learned
1. Write the squares: 4, 9, 16, 25, 36, 49, 64, 81, 100.
2. For √50, try them in turn. 25 divides 50, so √50 = √25 · √2 = 5√2.
3. For √72, try the largest first: 36 · 2, so you get 6√2.
4. Try prime factors too. 72 = 2 · 2 · 2 · 3 · 3, and each pair sends one factor out: 2 · 3 = 6. One 2 stays in.
5. Check by going back: 6² · 2 = 72.
6. Say where it lies: √72 is between 8 and 9.
7. With a letter that is not below 0: √(x⁶) = x³.

If you are stuck, ask whether 4 divides the number, then 9.

## Common Misconceptions
- “√72 = 2√18, finished.” 9 divides 18, so go on to 6√2.
- “√72 = 36√2.” The root of 36 comes out: 6√2.
- “√(9 + 16) = 3 + 4.” That rule is for times only, and √25 = 5.
- “√30 = 5√6.” No square number except 1 divides 30, so it stays √30.
- “5√3 = √15.” Going back in, the 5 is squared: √75.

## Questions

```yaml
- question: "Somebody writes √72 = √4 · √18 = 2√18. Is it finished?"
  type: multiple-choice
  options: ["Yes, one square factor is outside now.", "No, a root may only be split into halves.", "No, 9 still divides 18; it is 6√2.", "Yes, √18 has no whole number as its root."]
  answer: 2
  explanation: "√18 = 3√2, so 2√18 = 6√2. With 36 it takes one step. Finished means that no square number except 1 divides the number inside."

- question: "Which line is right?"
  type: multiple-choice
  options: ["√(9 + 16) = 3 + 4 = 7", "√(9 · 16) = 3 · 4 = 12", "√(9 + 16) = 3 · 4 = 12", "√(9 · 16) = 3 + 4 = 7"]
  answer: 1
  explanation: "The rule is for times: √144 is 12. But √(9 + 16) is √25 = 5."

- question: "√(9 + 16) = √9 + √16"
  type: true-false
  answer: false
  explanation: "The left side is √25 = 5, and the right side is 3 + 4 = 7."

- question: "√(4 · 25) = √4 · √25"
  type: true-false
  answer: true
  explanation: "Both sides are 10: √100 = 10 and 2 · 5 = 10."

- question: "Why is it quicker to use the largest square factor? Show it with √72."
  type: short-answer
  answer: "With 36 one step is enough: √36 · √2 = 6√2. With 4 you get 2√18 and must go on, because 9 divides 18."
  explanation: "Both ways lead to 6√2 if you go on to the end."
```

## Explainer

√36 is 6, a whole number. √72 is not a whole number, but part of it is. To simplify a root means to take that part out.

The rule you use is for times. √36 is 6, and √4 · √9 is 2 · 3, which is also 6. So a root of a times can be split into two roots.

Plus is different. √(9 + 16) is √25 = 5. But √9 + √16 is 3 + 4 = 7. Never split a root over plus.

Here is a full example: simplify √180.

Which square numbers divide 180? They are 4, 9 and 36.
The largest is 36, and 180 = 36 · 5.
So √180 = √36 · √5 = 6√5.
No square number except 1 divides 5, so you are finished.

Check it by putting it back: (6√5)² = 36 · 5 = 180.

Do a rough check too. 13² = 169 and 14² = 196, so √180 lies between 13 and 14. √5 is about 2.236, and 6 · 2.236 is about 13.4.

There is another way. Write 180 as prime factors: 2 · 2 · 3 · 3 · 5. There are two pairs. They come out as 2 and 3, which gives 6, and the 5 stays inside.

You may also start with a smaller square. With 4 you get 2√45. But 9 still divides 45, so you must go on.

With letters the same idea holds when they are not below 0. For example, √(x²) = x.
