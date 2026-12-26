---
id: factoring-difference-of-squares
title: Factoring Difference of Squares
domain: mathematics
course: algebra-1
prerequisites:
- id: multiplying-binomials-foil
  type: hard
- id: square-roots-intro
  type: soft
- id: multiplying-polynomials
  type: soft
builds-toward:
- factoring-completely
- solving-quadratics-by-factoring
tags: [factoring, difference-of-squares, special-products, polynomials]
stage: abstract-reasoning
status: validated
---

# Factoring Difference of Squares

## Core Idea
A difference of two squares factors in one step: a² − b² = (a + b)(a − b). The pattern fits if there are two terms, both are squares, and a minus stands between them. For example, x² − 25 = (x + 5)(x − 5), because −5x and 5x cancel. A sum such as x² + 25 does not fit the pattern.

## How It's Best Learned
1. Multiply (x + 5)(x − 5) out and watch the middle vanish.
2. Write down the squares from 1 to 144. You will look for them.
3. Take x² − 81. The two things squared are x and 9, so you get (x + 9)(x − 9).
4. Take 9x² − 16. The roots are 3x and 4, so you get (3x + 4)(3x − 4).
5. Take 2x² − 18. First take out 2, then write 2(x + 3)(x − 3).
6. Which of x² + 16, x² − 50, x³ − 9 and 49 − y² fits the pattern?
7. Test each answer with x = 10.

If you get stuck, ask three questions. Are there two terms? Is there a minus? Are both terms squares?

## Common Misconceptions
- “x² + 9 = (x + 3)(x + 3).” That product is x² + 6x + 9, so the sum does not fit.
- “x² − 9 = (x − 3)².” That square has −6x in it. You need one plus and one minus.
- “4x² − 9 = (4x + 3)(4x − 3).” The root of 4x² is 2x.
- “2x² − 18 cannot be done, for 18 is not a square.” First take out 2.

## Questions

```yaml
- question: "Which one is a difference of two squares?"
  type: multiple-choice
  options:
    - "x² + 9"
    - "x² − 5x + 6"
    - "9x² − 16"
    - "4x³ − 9"
  answer: 2
  explanation: "It is (3x)² − 4². The expression x² + 9 is a sum, x² − 5x + 6 has three terms, and 4x³ is not a square."

- question: "Somebody factors x² + 25 as (x + 5)(x + 5). What is wrong?"
  type: multiple-choice
  options:
    - "It gives −25 at the end."
    - "It gives a middle term, 10x."
    - "It should be (x + 25)(x + 1)."
    - "It should be (x + 5)(x − 5)."
  answer: 1
  explanation: "The product (x + 5)(x + 5) is x² + 10x + 25, and (x + 5)(x − 5) is x² − 25. The sum x² + 25 has no factors with whole numbers."

- question: "49 − y² can be factored as (7 + y)(7 − y)."
  type: true-false
  answer: true
  explanation: "Multiply out: 49 − 7y + 7y − y² = 49 − y². The number may stand first."

- question: "If you multiply (a + b)(a − b), a middle term is left."
  type: true-false
  answer: false
  explanation: "The terms −ab and ab cancel. Only a² − b² is left."

- question: "Why does the pattern need a minus between the two squares?"
  type: short-answer
  answer: "The last product is b · (−b) = −b². The signs must be different so that the middle cancels."
  explanation: "With equal signs the last product is plus, but the middle terms add up: (a + b)(a + b) = a² + 2ab + b²."
```

## Explainer

Multiply (x + 5)(x − 5) and you get x² − 5x + 5x − 25. The two middle terms cancel, so x² − 25 is left. Factoring means reading this backwards.

Ask three questions. Are there two terms? Is there a minus between them? Are both terms squares? If all three answers are yes, then a² − b² = (a + b)(a − b).

Here is a full example: 18x² − 50.

Neither 18 nor 50 is a square. But both share 2, so take that out first:
2(9x² − 25)

Now 9x² is (3x)² and 25 is 5². The pattern fits:
2(3x + 5)(3x − 5)

Check by multiplying. (3x + 5)(3x − 5) is 9x² − 25, and twice that is 18x² − 50. Or test x = 2: the first line gives 72 − 50 = 22, and the answer gives 2 · 11 · 1 = 22.

Sometimes the pattern comes twice. The expression x⁴ − 16 is (x² + 4)(x² − 4). Then x² − 4 splits again, and the result is (x² + 4)(x + 2)(x − 2).

A sum is different. Try (x + 5)(x + 5), and you get x² + 10x + 25 with a middle term. Two minuses give x² − 10x + 25. Only one plus with one minus makes the middle cancel. So the sum x² + 25 has no factors with whole numbers. But 4x² + 100 shares a factor, so it is 4(x² + 25).

The pattern also gives quick sums: 17² − 13² = (17 + 13)(17 − 13) = 30 · 4 = 120.

You can see it in a picture. Cut a small square from the corner of a large one. The rest can be laid into a rectangle that is a + b long and a − b wide.
