---
id: integer-order-of-operations
title: Integer Order of Operations
domain: mathematics
course: prealgebra
prerequisites:
- id: order-of-operations
  type: hard
- id: adding-integers
  type: hard
- id: subtracting-integers
  type: hard
- id: multiplying-integers
  type: hard
- id: dividing-integers
  type: hard
builds-toward:
- variable-expressions
tags: [order-of-operations, integers, PEMDAS]
stage: abstract-reasoning
status: validated
---

# Integer Order of Operations

## Core Idea
With negative numbers, the order stays: parentheses, powers, × and ÷ from left to right, then + and −.

What is new is only the minus sign. So −3² means −(3 × 3), which is −9, but (−3)² means (−3) × (−3), which is 9. Write one step on each line and take the signs along.

## How It's Best Learned
1. In 5 − 2 × (1 − 4), underline the part that comes first. It is the part in parentheses.
2. Write the next line: 5 − 2 × (−3).
3. Now do ×: 5 − (−6).
4. Then do −: 5 + 6 = 11.
5. Write −3² and (−3)² side by side with all their factors.
6. When you copy a negative number, put it in parentheses.
7. When ÷ and × stand in one row, go from left to right: −12 ÷ 3 × 2 = −8.

If you are stuck, do the same line with small positive numbers first.

Somebody may write 6 ÷ 2(3). People read it in two ways, so ask what is meant. Parentheses make it clear.

## Common Misconceptions
- “−3² = 9.” Only the 3 is squared, so it is −9. For 9, write (−3)².
- “5 − 8 × 2 = −6.” Times comes first: 5 − 16 = −11.
- “8 − (−3 + 5) = 8 + 3 + 5.” The minus turns every sign: 8 + 3 − 5 = 6.
- “Times always comes before divide.” They rank equally, so go from left to right.
- “6 − 9 + 4 = −7, because plus comes before minus.” Go from left to right, and you get 1.

## Questions

```yaml
- question: "What is −5²?"
  type: multiple-choice
  options:
    - "25"
    - "−25"
    - "−10"
    - "10"
  answer: 1
  explanation: "The square belongs to the 5 only: −(5 × 5). The number (−5)² would be 25. The answer −10 doubles instead of squaring."

- question: "Somebody works out 8 − (−4 + 6) and gets 18. What went wrong?"
  type: multiple-choice
  options:
    - "−4 + 6 was taken as −2."
    - "× was done before −."
    - "Only the −4 changed its sign."
    - "The 8 at the start was left out."
  answer: 2
  explanation: "−4 + 6 = 2, so the result is 8 − 2 = 6. The number 18 comes from 8 + 4 + 6, where the 6 should be taken away."

- question: "−3² and (−3)² have the same value."
  type: true-false
  answer: false
  explanation: "The first is −9 and the second is 9. Only in the second one is the minus squared too."

- question: "−2 × (−3) × (−4) is negative."
  type: true-false
  answer: true
  explanation: "There are three negative factors: −2 × (−3) = 6, and 6 × (−4) = −24."

- question: "Work out 4 − 2 × (−3)² step by step."
  type: short-answer
  answer: "(−3)² = 9; 2 × 9 = 18; 4 − 18 = −14"
  explanation: "The power comes first, then ×, then −. The minus inside the parentheses is squared too."
```

## Explainer

You already know the order of operations. Negative numbers add nothing new to it. But each minus sign is one more chance for a slip.

The order is this. Parentheses come first, then powers. Then you multiply and divide from left to right. Last, you add and subtract from left to right.

The first trap is the square. In −3², only the 3 is squared, and the minus waits. So it is the opposite of 3², which is −9. In (−3)², the minus is inside, so you get (−3) × (−3) = 9.

The second trap is direction. Times and divide rank equally: −12 ÷ 3 × 2 = −4 × 2 = −8. Plus and minus also rank equally.

The third trap is a minus in front of parentheses. In 8 − (−3 + 7), work out the inside first: 8 − 4 = 4. Or turn every sign inside: 8 + 3 − 7 = 4. Both ways agree.

Here is one example from start to end. Take 3 − 4 × (2 − 5)². Write one step on each line.

3 − 4 × (−3)²
3 − 4 × 9
3 − 36
−33

First came the parentheses, then the power, then times, then minus.

In a product, you can find the sign first. Count the negative factors. In −2 × (−3) × (−4) × 5 there are three. An odd count gives a negative result, so it is −120.

Calculators can differ. Some read −3² as −9, and some give 9. If you mean 9, type the parentheses: (−3)². Then there is only one way to read it.
