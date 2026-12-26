---
id: three-digit-subtraction
title: Three-Digit Subtraction
domain: mathematics
course: 2nd-grade
prerequisites:
- id: subtraction-within-100
  type: hard
- id: three-digit-addition
  type: soft
- id: mental-math-add-subtract-hundreds
  type: soft
- id: place-value-100-to-1000
  type: hard
- id: place-value-hundreds-2nd
  type: hard
- id: subtraction-two-digit-regrouping-2nd
  type: hard
- id: two-digit-subtraction-with-regrouping
  type: hard
builds-toward:
- multi-digit-subtraction
- two-step-word-problems
tags:
- subtraction
- three-digit
- regrouping
- borrowing
stage: concrete-operations
status: validated
---

# Three-Digit Subtraction

## Core Idea
You take away place by place: ones, tens, hundreds. If there are too few, open one of the next larger place: a ten gives ten ones, a hundred gives ten tens. In 400 − 163 there are no tens to open, so open a hundred first, then one of its tens, and 9 tens stay. Check with plus: 237 + 163 = 400.

## How It's Best Learned
1. Count down together past a full hundred: 430, 420, 410, 400, 390. Ask, "Which digits changed at once? Why?"
2. Write 403 − 168 and ask, "Are there enough ones? Are there tens to open?"
3. Your child opens a hundred: 3 hundreds and 10 tens. Then your child opens one of those tens: 9 tens and 13 ones. Now take away, and 235 is left.
4. Check with plus: 235 + 168 = 403.
5. Hide the start: ⬚ − 163 = 237. Ask, "What was there before?" Put both together: 400.

If your child is stuck, draw 4 squares. Change one into ten lines and one line into ten dots.

## Common Misconceptions
- Your child takes the small digit from the large one, so 403 − 168 becomes 365. Check with plus: 365 + 168 = 533, not 403.
- Your child leaves 10 tens after one ten was opened, so 403 − 168 becomes 245. Ask, "Where did the ten for the ones come from?"
- Your child opens a hundred and does not cross it out, and gets 335. Ask, "How many squares are left?"
- Your child takes away again when the start is hidden, as in ⬚ − 163 = 237. Ask, "Is the start more or less than 237?"

## Questions

```yaml
- question: "You work out 300 − 154. A hundred was opened into ten tens, and one of these tens was opened for the ones. How many tens are there now?"
  type: multiple-choice
  options:
    - "10, as many as a hundred gives"
    - "0, because 300 has no tens at all"
    - "1, because one ten was opened just now"
    - "9, since one of the ten was opened"
  answer: 3
  explanation: "A hundred gives 10 tens. One of them becomes ten ones, so 9 stay. The answer is 146."

- question: "How can you prove that 783 − 248 = 535 is right without taking away again?"
  type: multiple-choice
  options:
    - "See whether each digit of 535 is smaller than in 783"
    - "Add 535 and 248, which must make 783"
    - "Take 248 away from 535, which must make 0"
    - "Round both numbers to hundreds and compare them"
  answer: 1
  explanation: "Put back what was taken away, and you have the first number again: 535 + 248 = 783."

- question: "In 400 − 163 you can open a ten at once to get more ones."
  type: true-false
  answer: false
  explanation: "There are 0 tens. Open a hundred first, which gives ten tens. Then open one of these for the ones, so 9 tens stay. The answer is 237."

- question: "The answer and what was taken away must always make the first number together."
  type: true-false
  answer: true
  explanation: "You put back what was taken away. For 400 − 163 = 237 the check is 237 + 163 = 400. If it does not fit, there is a slip."

- question: "You work out 500 − 247 in columns. Why are there 9 tens at the end, and not 10?"
  type: short-answer
  answer: "There are no tens, so you open a hundred, and that gives ten tens. Then you open one of these tens for the ones. So 9 tens stay."
  explanation: "If you forget the second step and keep 10 tens, your answer is ten too large: 263, not 253."
```

## Explainer

To take away three-digit numbers, you go place by place: ones, then tens, then hundreds. If a place has too few, open one of the next larger place.

Here is an example: 400 − 163.

You cannot take 3 from 0. There are no tens to open. So open a hundred first. Now you have 3 hundreds and 10 tens.

Then open one of those tens. Now you have 9 tens and 10 ones.

Ones: 10 − 3 = 7.

Tens: 9 − 6 = 3.

Hundreds: 3 − 1 = 2.

The answer is 237.

Check with plus: 237 + 163 = 400.

Plus also helps when the start is hidden: ⬚ − 163 = 237. What is left and what went away were together before. So put them together. The start was 400.

Counting down shows the 9 tens too. Count 402, 401, 400, 399. After 400 comes 399, with 9 tens and 9 ones.
