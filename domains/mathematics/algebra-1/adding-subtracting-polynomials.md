---
id: adding-subtracting-polynomials
title: Adding and Subtracting Polynomials
domain: mathematics
course: algebra-1
prerequisites:
  - id: polynomials-intro
    type: hard
  - id: combining-like-terms
    type: hard
builds-toward:
  - multiplying-polynomials
  - factoring-gcf
tags: [polynomials, addition, subtraction, like-terms]
stage: abstract-reasoning
status: validated
---

# Adding and Subtracting Polynomials

## Core Idea
You add polynomials by combining like terms: the same letter with the same power. In “3x² + x² = 4x²” the numbers in front are added, and the power stays. To subtract, change the sign of every term in the second polynomial, then add. A term without a partner stays as it is.

## How It's Best Learned
1. Write 3x² + 2x − 5, and under it x² − 4x + 7. Put equal powers under each other. Add each column: 4x² − 2x + 2.
2. For the difference, copy the second row with every sign changed: −x² + 4x − 7.
3. Add the columns: 2x² + 6x − 12.
4. Test with x = 2. You get 11 − 3 = 8, and 8 + 12 − 12 = 8.
5. Take x² − 2x from x³ + 5. Leave gaps for what is missing. You get x³ − x² + 2x + 5.
6. Work out 4x² − 4x² + x. The x² vanish.

If you get stuck, write the minus as “plus the opposite”. Then copy the second polynomial once more.

## Common Misconceptions
- “(5x² − 2x) − (3x² − 6x) = 2x² − 8x.” The sign of −6x changes too, so the answer is 2x² + 4x.
- “3x² + x² = 4x⁴.” The power tells the kind, so it stays 4x².
- “x² + x = 2x³.” Different kinds stay apart.
- “The 5 has no partner, so I leave it out.” It stays in the answer.

## Questions

```yaml
- question: "What is (3x² + 2x − 5) − (x² − 4x + 7)?"
  type: multiple-choice
  options:
    - "2x² − 2x + 2"
    - "4x² − 2x + 2"
    - "2x² + 6x − 12"
    - "2x² − 6x + 2"
  answer: 2
  explanation: "Change every sign of the second one: −x² + 4x − 7. Then 2x + 4x = 6x and −5 − 7 = −12. You get 2x² − 2x + 2 if only x² changes its sign, and 4x² − 2x + 2 if you add."

- question: "You add 5x³ + 2x and 3x² + x. Which step is right?"
  type: multiple-choice
  options:
    - "5x³ and 3x² make 8x⁵."
    - "The terms 2x and x make 3x."
    - "5x³ and x make 5x⁴."
    - "All four terms make 11x⁷."
  answer: 1
  explanation: "Only terms with the same power go together. The sum is 5x³ + 3x² + 3x."

- question: "If you subtract a polynomial, only its first term changes the sign."
  type: true-false
  answer: false
  explanation: "The minus stands in front of the whole parentheses. So −(x² − 4x + 7) is −x² + 4x − 7."

- question: "3x² + x² is 4x⁴."
  type: true-false
  answer: false
  explanation: "Three of a kind and one more of it are four of that kind: 4x². Exponents are added when you multiply powers, not when you add terms."

- question: "Why must the minus change every term of the second polynomial?"
  type: short-answer
  answer: "You take away the whole polynomial, so each of its terms is taken away. So −(B + C) is −B − C."
  explanation: "Test with numbers: 20 − (5 + 3) = 12, and 20 − 5 − 3 = 12. But 20 − 5 + 3 = 18."
```

## Explainer

A polynomial is a sum of terms such as 5x², −3x and 4. The terms come in kinds: terms with x², terms with x, and plain numbers. Terms of the same kind are called like terms.

To add two polynomials, combine them kind by kind. Add the numbers in front, and keep the power as it is.

To subtract, change every sign of the second polynomial, and then add. The minus stands in front of the whole parentheses, so it reaches each term.

Here is a full example: (5x² − 3x + 4) − (2x² − 7x + 9).

First write the opposite of the second polynomial:
−2x² + 7x − 9

Now line up the columns and add:
5x² − 2x² = 3x²
−3x + 7x = 4x
4 − 9 = −5

The result is 3x² + 4x − 5.

Check it with x = 2. The first polynomial gives 20 − 6 + 4 = 18. The second gives 8 − 14 + 9 = 3. Their difference is 15. The result gives 12 + 8 − 5 = 15, so they match.

You can also check backwards. Add the result to the second polynomial: 3x² + 4x − 5 + 2x² − 7x + 9. You get 5x² − 3x + 4, the first polynomial.

Watch for gaps. The polynomial x³ + 5 has no x²-term and no x-term. Leave those columns empty when you line things up.

Terms can also cancel. In (4x² + x) − (4x² − 3) the x² terms make 0, and x + 3 is left.

You know this idea from numbers. In 342 − 121 you take hundreds from hundreds and tens from tens. With x = 10, that is the same work.
