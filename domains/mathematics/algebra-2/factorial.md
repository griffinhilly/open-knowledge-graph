---
id: factorial
title: Factorial
domain: mathematics
course: algebra-2
prerequisites:
  - id: multiplying-polynomials
    type: soft
builds-toward:
  - permutations
  - binomial-theorem
tags: [factorial, combinatorics, counting]
stage: abstract-reasoning
status: validated
---

# Factorial

## Core Idea
Take a whole number n of 1 or more. Then “n!” is the product of all whole numbers from n down to 1. You read it “n factorial.” For example, 5! = 5 × 4 × 3 × 2 × 1 = 120. It counts in how many orders you can put n different things. By agreement 0! is 1, which fits the pattern, and factorials grow very fast: 10! is 3,628,800.

## How It's Best Learned
1. Write all orders of A, B, C. There are 6. Count the choices: 3, then 2, then 1.
2. Think of a fourth letter. It can go into 4 places in each order, so there are 4 × 6 = 24.
3. Make a list. Each step multiplies by the next number:
1! = 1
2! = 2
3! = 6
4! = 24
5! = 120
4. Read the list downward, dividing by 4, then 3, then 2, then 1. So 0! = 1.
5. Simplify 8!/6!:
8!/6! = 8 × 7 × 6! / 6! = 56

If you are stuck, write the products out in full. In a story, ask whether each choice leaves one fewer.

## Common Misconceptions
- “0! is 0.” It is 1. Going down from 1! = 1, you divide by 1.
- “6!/3! is 2!.” Write it out: 6 × 5 × 4 = 120.
- “3! + 4! is 7!.” The left side is 6 + 24 = 30, while 7! is 5,040.
- “2 × 4! is 8!.” The mark belongs to the 4 only, so the value is 48.
- “Every counting question is a factorial.” Only if all things are different, all are used and none comes twice.
- “20! is a little more than 20².” 20² is 400, but 20! has 19 digits.

## Questions

```yaml
- question: "What is 10!/8!?"
  type: multiple-choice
  options:
    - "2"
    - "90"
    - "720"
    - "18"
  answer: 1
  explanation: "10! = 10 × 9 × 8!, and 8! cancels, so you get 10 × 9 = 90. The number 2 subtracts the two numbers. 720 keeps one factor too many, 10 × 9 × 8. 18 is 10 + 8."

- question: "Somebody says that 0! is 0, because there is nothing to multiply. What is the best answer?"
  type: multiple-choice
  options:
    - "Right, a product with no factors has to be zero"
    - "No, 0! has no value at all, so nothing is there"
    - "No, it is 1, as the pattern 3!, 2!, 1! shows"
    - "No, it is 1, because you get it from 0 + 1 = 1"
  answer: 2
  explanation: "Start at 3! = 6. Divide by 3 to get 2! = 2, divide by 2 to get 1! = 1, and divide by 1 to get 0! = 1. There is also exactly one way to put nothing in order."

- question: "For large values of n, n! grows much faster than 2^n."
  type: true-false
  answer: true
  explanation: "At n = 10, 2^10 = 1,024 while 10! = 3,628,800. At n = 20, 2^20 is about 1,000,000 while 20! is about 2.4 × 10^18. Going up one step, 2^n always multiplies by 2. n! multiplies by n, a larger number than the step before. So the gap gets wider and wider. That is also why 52!, the number of orders of a pack of cards, is about 8 × 10^67."

- question: "There is exactly one way to put zero things in order, and that fits 0! = 1."
  type: true-false
  answer: true
  explanation: "n! counts the orders of n things. With one thing there is one order. With none there is also one: the empty row. Taking 0! as 0 would break the step n! = n × (n − 1)! for n = 1."

- question: "Explain why n different things can stand in a row in exactly n! orders."
  type: short-answer
  answer: "For the first place you can choose any of the n things. Then n − 1 are left for the second place, n − 2 for the third, and so on, down to 1 for the last place. Every choice for one place goes with every choice for the next, so you multiply: n × (n − 1) × ... × 2 × 1 = n!."
  explanation: "With 3 books that is 3 × 2 × 1 = 6 orders. You multiply and do not add, because each first choice opens a full set of second choices."
```

## Explainer

In how many orders can three books stand on a shelf? Call them A, B and C. For the first place you have 3 choices. For the second you have 2 left. For the third there is 1. You multiply, because each first choice goes with every second one:

3 × 2 × 1 = 6

This product is written 3! and read “three factorial.” In general, n! is the product of all whole numbers from n down to 1.

Now add one more book. In each of the 6 orders it can go into 4 places. So:

4! = 4 × 6 = 24

The same step always works:

n! = n × (n − 1)!

Factorials grow very fast. 5! is 120, and 10! is already 3,628,800. A pack of 52 cards has 52! orders, a number with 68 digits. A well-shuffled pack has almost surely never been in that order before.

What about 0!? Go down the list and divide:

24 ÷ 4 = 6

6 ÷ 3 = 2

2 ÷ 2 = 1

1 ÷ 1 = 1

So 0! = 1. That fits: there is one way to order nothing.

Worked example. There are 9 runners, and only the first three places count. In how many ways can those places go?

For first place there are 9 choices, then 8, then 7:

9 × 8 × 7 = 504

You can write the same thing with factorials:

9!/6! = 9 × 8 × 7 × 6! / 6!

Cancel 6!, and 9 × 8 × 7 = 504 is left. Check it without canceling:

362,880 ÷ 720 = 504

Canceling is much quicker than working out both factorials.

Why is 504 so much smaller than 9!? All 9 runners could finish in 362,880 orders. But you care only about the first three places. The other 6 runners can finish behind them in 6! = 720 ways, and all of those count as one.

A factorial does not fit every counting question. Things may come again, as digits can in a code. Things may look alike, as the two E in SEE do. And some choices do not use each other up: picking a shirt takes no pair of pants away. Before you use n!, ask whether each choice really leaves one fewer.
