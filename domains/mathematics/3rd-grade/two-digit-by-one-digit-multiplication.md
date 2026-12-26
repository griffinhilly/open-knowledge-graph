---
id: two-digit-by-one-digit-multiplication
title: Two-Digit by One-Digit Multiplication
domain: mathematics
course: 3rd-grade
prerequisites:
- id: multiplication-facts-threes-through-nines
  type: hard
- id: distributive-property-3rd
  type: hard
- id: place-value-tens-and-ones
  type: soft
- id: multiplication-facts-within-100
  type: hard
- id: associative-property-multiplication
  type: soft
builds-toward:
- multi-digit-multiplication
tags:
- multiplication
- algorithms
- place-value
- two-digit
stage: concrete-operations
status: validated
---

# Two-Digit by One-Digit Multiplication

## Core Idea
The written way does in short what the rectangle shows. For 24 × 3, first 4 × 3 = 12, so you write 2 and keep 1 ten. Then 2 tens × 3 = 6 tens, and the 1 ten makes 7, so the answer is 72. The small 1 is a real ten, and both parts, tens and ones, are multiplied.

## How It's Best Learned
1. Draw a rectangle 3 high and 24 long. Cut it at 20, and write 60 and 12 inside.
2. Beside it, write 60 + 12 = 72.
3. Write 24 × 3 in a column and work it out.
4. Point to each number of the column. Where is it in the rectangle?
5. Do 47 × 3 and 73 × 6 the same way.
6. Look at wrong answers for 24 × 3: 612, 64 and 92. What happened in each one?
7. Put the digits 3, 4 and 6 so that the product is as large as possible.

If you are stuck, leave the column and add the two parts.

## Common Misconceptions
- You may think that 25 × 4 is 8 and 20 side by side, or 820. The 2 means 20, so work out 80 + 20 = 100.
- You may think that the ones are only added: 60 + 4 = 64. They come 3 times, too: 60 + 12 = 72.
- You may think that the small 1 is added before you multiply the tens, which gives 92. Multiply first, then add it.
- You may think that the largest digit belongs in front. 43 × 6 = 258, but 63 × 4 = 252.

## Questions

```yaml
- question: "24 × 3 in a column: you keep a small 1. What is it?"
  type: multiple-choice
  options:
    - "1 one"
    - "1 ten"
    - "1 group more of 24"
  answer: 1
  explanation: "4 × 3 = 12. The 12 is 1 ten and 2 ones. The ten is added to the 6 tens: 7 tens."

- question: "Ben works out 25 × 4 and gets 820. What happened?"
  type: multiple-choice
  options:
    - "8 and 20 were written side by side"
    - "The ones were not multiplied at all, only added on"
    - "The small ten was added too early"
  answer: 0
  explanation: "The 2 means 20, so the parts are 80 and 20. Together that is 100."

- question: "63 × 4 is the same as 60 × 4 and 3 × 4 added together."
  type: true-false
  answer: true
  explanation: "63 is 60 and 3, and both parts come 4 times: 240 + 12 = 252."

- question: "In a column you add the small ten before you multiply the tens."
  type: true-false
  answer: false
  explanation: "The small ten is already part of the answer. For 24 × 3: 2 × 3 = 6 tens, then 1 more: 7 tens. Added too early it gives 92."

- question: "Why can you cut a two-digit number into tens and ones before you multiply?"
  type: short-answer
  answer: "The tens and the ones together are the whole number: 37 is 30 and 7. So 6 times 30 and 6 times 7 together are 6 times 37."
  explanation: "For 37 × 6, work out 30 × 6 = 180 and 7 × 6 = 42. Then 180 + 42 = 222. The written way does the same in short."
```

## Explainer

Draw 24 × 3 as a rectangle, 3 high and 24 long. Cut it into two parts. They are 20 × 3 = 60 and 4 × 3 = 12. Together they make 72.

The column writes the same thing in one line. Do the ones first: 4 × 3 = 12. Write the 2, and keep the 10 as a small 1 above the tens.

Then do the tens: 2 tens × 3 = 6 tens. Add the ten you kept, and you have 7 tens.

Why does the small 1 wait? It is already part of the answer, so it must not be multiplied again.

Try a larger one, 73 × 6. First 3 × 6 = 18: write 8 and keep 1. Then 7 tens × 6 = 42 tens, and 1 more makes 43 tens. The answer is 438.

Three slips can happen with 24 × 3. If you get 612, the parts were put side by side. If you get 64, the ones were not multiplied. If you get 92, the small ten was added too early.

An estimate finds the big slips. 20 × 3 = 60, so 612 cannot be right.

Here is a riddle. Put the digits 3, 4 and 6 so that the answer is as large as possible. The one-digit number multiplies both the tens and the ones. So let it be the 6: 43 × 6 = 258. With 63 × 4 you get only 252.
