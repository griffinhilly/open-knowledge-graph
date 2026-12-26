---
id: intro-to-long-division
title: Introduction to Long Division
domain: mathematics
course: 4th-grade
prerequisites:
- id: multi-digit-multiplication
  type: hard
- id: multi-digit-subtraction
  type: hard
- id: place-value-whole-numbers
  type: hard
- id: division-as-grouping
  type: soft
- id: division-facts-within-100
  type: soft
- id: division-word-problems
  type: soft
- id: multiplication-division-relationship
  type: soft
builds-toward:
- dividing-decimals
- factors-and-multiples
tags:
- arithmetic
- division
- algorithms
stage: concrete-operations
status: validated
---
# Introduction to Long Division

## Core Idea
Long division shares a large number place by place, starting from the left. At each place you divide, multiply, subtract and bring down the next digit. In 156 ÷ 4, the 4 does not fit into 1, so you take 15 tens: that is 3 tens each with 3 tens left, and with the 6 they make 36 ones, or 9 each, so the answer is 39. If the divisor, the number you divide by, does not fit at a place in the middle, write a 0 there.

## How It's Best Learned
1. Draw 156 as 1 square for the hundred, 5 strips for the tens and 6 dots. Share it among 4, and trade what cannot be shared.
2. Write each step beside your drawing.
3. Before you begin, ask at which place the answer starts. For 156 ÷ 4 it starts at the tens. For 642 ÷ 3 it starts at the hundreds.
4. Put the steps on slips, mix them, and lay them in order.
5. Do 612 ÷ 6 and look out for the 0.
6. Check your answer: multiply it by the divisor and add what is left.

If you are stuck, say what the digits are. It is not just 15, it is 15 tens.

## Common Misconceptions
- You may think that the first digit always gives a digit of the answer. In 156 ÷ 4 the 4 does not fit into 1 hundred. Take 15 tens.
- You may think that if it does not fit, you just go on. In 612 ÷ 6 it does not fit into 1 ten, so write 0. The answer is 102, not 12.
- You may think that what is left may be larger than the divisor. Then one more fits. 87 ÷ 5 = 16 R7 must be 17 R2.
- You may think that bringing down is only a trick. The 3 tens that are left join the 6 ones and make 36 ones.

## Questions

```yaml
- question: "156 ÷ 4: you have 3 tens in the answer, and 3 tens are left. What comes next?"
  type: multiple-choice
  options:
    - "Write 3 as what is left over and stop"
    - "Bring down the 6: 36 ones"
    - "Write a 0 in the answer"
  answer: 1
  explanation: "The 3 tens and the 6 ones are 36 ones. 36 ÷ 4 = 9, so the answer is 39."

- question: "612 ÷ 6 = 12."
  type: true-false
  answer: false
  explanation: "6 × 12 is only 72. The 6 does not fit into 1 ten, so a 0 must stand in the tens place: 102."

- question: "How can you check a long division?"
  type: short-answer
  answer: "I multiply my answer by the number I divided by and add what is left. That must give the number I started with."
  explanation: "Multiply back: 39 × 4 = 156. With 157 there is 1 left, so check 39 × 4 + 1 = 157."
```

## Explainer

You have 156 stickers to share among 4 friends.

Start on the left. There is 1 hundred, and it cannot be shared among 4. So it becomes 10 tens. With the 5 tens, that makes 15 tens.

Now divide: each friend gets 3 tens. Multiply: 3 × 4 = 12. Subtract: 15 − 12 = 3, so 3 tens are left.

Next, bring down the 6. The 3 tens and 6 ones are 36 ones.

Divide again: 36 ÷ 4 = 9. Nothing is left, and the answer is 39.

Check it: 39 × 4 = 156.

Where does an answer begin? If the divisor fits into the first digit, it begins right there. So 642 ÷ 3 begins with 2 hundreds.

Now watch for the 0. Take 612 ÷ 6. The 6 hundreds give 1 each. Then there is 1 ten, and 6 does not fit into it, so write 0. That leaves 12 ones, which give 2 each. The answer is 102.

Could it be 12? If each of 6 albums had 12 stickers, that would be only 72. So 12 cannot be right.

Sometimes something is left. 157 ÷ 4 = 39 R1. The R means what is left. It must be less than 4.
