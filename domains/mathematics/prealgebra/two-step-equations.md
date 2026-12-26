---
id: two-step-equations
title: Two-Step Equations
domain: mathematics
course: prealgebra
prerequisites:
- id: one-step-equations
  type: hard
- id: distributive-property
  type: soft
- id: combining-like-terms
  type: soft
- id: rational-numbers-operations
  type: soft
- id: writing-and-interpreting-expressions
  type: soft
builds-toward:
- solving-multi-step-equations
- equations-variables-both-sides
tags:
- equations
- solving
- two-step
- algebra
stage: abstract-reasoning
status: validated
---
# Two-Step Equations

## Core Idea
In 2x + 3 = 11, two things were done to x: times 2, then plus 3. To solve it, undo them backwards.

Take 3 from both sides to get 2x = 8. Then divide both sides by 2, so x = 4, and check: 2 × 4 + 3 = 11. It is like shoes and socks: what went on last comes off first.

## How It's Best Learned
1. Say what was done to x in 3x − 5 = 13: times 3, then minus 5.
2. Draw it with arrows: x → times 3 → minus 5 → 13.
3. Go back: plus 5 gives 18, and divided by 3 gives 6.
4. Write it as equations: 3x = 18, then x = 6.
5. Check: 3 × 6 − 5 = 13.
6. Try a fraction: x/4 + 1 = 7 gives x/4 = 6, so x = 24.
7. Try a negative factor: −2x + 9 = 1 gives −2x = −8, so x = 4.

If you are stuck, cover the x term with a finger. Something plus 3 is 11. What is it?

## Common Misconceptions
- “2x + 3 = 11, so x + 3 = 5.5.” If you divide first, divide each term: x + 1.5 = 5.5.
- “3x − 5 = 13, so 3x = 8.” Undo − 5 by adding 5, so 3x = 18.
- “3x = 18, finished.” One step is missing: x = 6.
- “6 − 2x = 14, so 2x = 8.” The minus stays: −2x = 8, so x = −4.
- “Two steps give two solutions.” There is only one number.

## Questions

```yaml
- question: "x → times 4 → plus 7 → 27. How do you get back to x?"
  type: multiple-choice
  options:
    - "divided by 4, then minus 7"
    - "plus 7, then times 4"
    - "minus 7, then divided by 4"
    - "minus 4, then divided by 7"
  answer: 2
  explanation: "The last step is undone first: 27 − 7 = 20, and 20 ÷ 4 = 5. Check: 5 × 4 + 7 = 27."

- question: "3x + 6 = 21. Eli first divides every term by 3, and Noor first takes 6 away. Who is right?"
  type: multiple-choice
  options:
    - "only Eli"
    - "both of them"
    - "only Noor"
    - "neither of them"
  answer: 1
  explanation: "x + 2 = 7 and 3x = 15 both lead to x = 5. Dividing first is allowed if every term is divided."

- question: "You undo first what was done to x last."
  type: true-false
  answer: true
  explanation: "In 2x + 3 the 3 was added last, so it goes first."

- question: "For 4x − 9 = 11 you must first divide by 4."
  type: true-false
  answer: false
  explanation: "You may, if you divide every term. But adding 9 first is easier: 4x = 20, so x = 5."

- question: "Solve −2x + 7 = 1 and check it. Why do you start with the 7?"
  type: short-answer
  answer: "Take 7 from both sides: −2x = −6. Divide by −2: x = 3. Check: −6 + 7 = 1."
  explanation: "The 7 was added last, so it is undone first. Then only the factor is left."
```

## Explainer

In a two-step equation, the unknown number x is wrapped twice. You unwrap it in the opposite order.

With arrows it looks like this: x → times 2 → plus 3 → 11. Go back: 11 → minus 3 → 8 → divided by 2 → 4.

Here is one example from start to end, written as equations. Solve 3x − 5 = 13. The last thing done to x was minus 5. So add 5 to both sides: 3x = 18. Now x was multiplied by 3. So divide both sides by 3: x = 6. Check: 3 × 6 − 5 = 18 − 5 = 13.

A fraction works the same way. For x/5 − 2 = 1, add 2 to get x/5 = 3. Then multiply by 5: x = 15.

With a negative factor, keep its sign. For −3x + 2 = 14, take 2 away: −3x = 12. Divide by −3: x = −4.

You may also divide first. In 3x + 6 = 21, divide every term by 3: x + 2 = 7. A common slip is to divide 3x and 21 and forget the 6.

Parentheses change the order of undoing. In (x + 2)/3 = 5, the division was done last. So first multiply by 3, then take 2 away: x = 13.

Stories work too. A taxi costs 4 dollars to get in and 3 dollars for each mile. You pay 25 dollars. With x for the miles, 4 + 3x = 25, so x = 7.
