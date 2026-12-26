---
id: factoring-completely
title: Factoring Completely
domain: mathematics
course: algebra-1
prerequisites:
  - id: factoring-gcf
    type: hard
  - id: factoring-trinomials
    type: hard
  - id: factoring-difference-of-squares
    type: hard
builds-toward:
  - solving-quadratics-by-factoring
  - rational-expressions-intro
tags: [factoring, complete, multi-step, polynomials]
stage: abstract-reasoning
status: validated
---

# Factoring Completely

## Core Idea
To factor completely, go on until no factor can be split with whole numbers. First take out what all the terms share. Then look for a pattern, and count whether you have two terms, three or four. For example, 3x³ − 12x = 3x(x² − 4) = 3x(x + 2)(x − 2).

## How It's Best Learned
1. Always first, ask what all the terms share, and take it out.
2. Count the terms that are left.
3. With two terms, try the difference of squares. With three, look for the product and sum. With four, try pairs.
4. Look at each factor again. Can it be split?
5. Do 2x² + 10x + 12, x³ − 5x² + 6x and x⁴ − 1.
6. Test with x = 10, and check that no factor is lost.

If you get stuck, do the first step only and write it down. Then start again with the parentheses as a new task.

## Common Misconceptions
- “3x(x² − 4), finished.” The part x² − 4 splits, so write 3x(x + 2)(x − 2).
- “2x² + 10x + 12 = (x + 2)(x + 3).” The 2 is lost.
- “x² + 9 = (x + 3)².” That square has 6x in it, so x² + 9 stays.
- Parentheses alone do not make x(x + 3) + 5 factored. It is a sum.

## Questions

```yaml
- question: "Somebody factors 3x³ − 12x as 3x(x² − 4) and stops. What do you say?"
  type: multiple-choice
  options:
    - "The common factor should be 3."
    - "x² − 4 can be split again."
    - "3x can be split again into 3 and x."
    - "It is finished, for it is a product."
  answer: 1
  explanation: "The full answer is 3x(x + 2)(x − 2). The product so far is right, but not yet complete. The factor 3x is already 3 times x, so nothing is left to split there."

- question: "What should you do first with any polynomial that you want to factor?"
  type: multiple-choice
  options:
    - "look for a difference of squares"
    - "look for two numbers for product and sum"
    - "put the terms into pairs"
    - "take out what all terms share"
  answer: 3
  explanation: "It makes the numbers smaller and often shows the pattern, as in 2x² − 18 = 2(x² − 9)."

- question: "5(x² + 9) can be factored further with whole numbers."
  type: true-false
  answer: false
  explanation: "The part x² + 9 is a sum of two squares. The product (x + 3)(x + 3) has 6x in it, and (x + 3)(x − 3) ends with −9."

- question: "If four terms are left with no common factor, it is worth trying to factor them in pairs."
  type: true-false
  answer: true
  explanation: "For example, x³ + 3x² + 2x + 6 = x²(x + 3) + 2(x + 3) = (x² + 2)(x + 3). It does not always work."

- question: "How do you know that you are finished?"
  type: short-answer
  answer: "No factor has a common factor left, and none fits a pattern: no difference of squares, and no pair with the right product and sum."
  explanation: "Multiplying all the factors also has to give the polynomial you began with. You need both checks."
```

## Explainer

You know this from numbers. The product 24 = 2 · 12 is not the end, but 2 · 2 · 2 · 3 is. A polynomial is factored completely when no factor can be split further with whole numbers.

Work in this order. Take out what all terms share. Count the terms that are left. Choose a pattern. Then look at each factor again.

Here is a full example: 2x³ − 2x² − 24x.

All three terms share 2x:
2x(x² − x − 12)

Three terms are left inside. Look for two numbers with product −12 and sum −1. They are −4 and 3:
2x(x − 4)(x + 3)

Now look again. Neither x − 4 nor x + 3 can be split, so you are finished.

Check with x = 10. The first line gives 2,000 − 200 − 240 = 1,560. Your answer gives 20 · 6 · 13 = 1,560. They agree.

The check shows the value, not the end. The unfinished 2x(x² − x − 12) gives 1,560 too. So ask of each factor whether a pattern still fits.

Some things stay as they are with whole numbers. Examples are x² + 9, x² + 5x + 3 and x² − 7. No pattern splits them.

Some patterns come twice. In x⁴ − 1 you get (x² + 1)(x² − 1), and x² − 1 splits again into (x + 1)(x − 1). With four terms, try pairs: x³ + 3x² + 2x + 6 is x²(x + 3) + 2(x + 3), which gives (x² + 2)(x + 3).

Why do all this? The product 2x(x − 4)(x + 3) is 0 exactly when one factor is 0. That happens at x = 0, x = 4 and x = −3. You will solve equations this way.
