---
id: place-value-whole-numbers
title: Place Value for Whole Numbers
domain: mathematics
course: 4th-grade
prerequisites:
  - id: skip-counting-by-10s-fluency
    type: soft
  - id: tens-and-ones-base-ten
    type: hard
builds-toward:
  - rounding-whole-numbers
  - comparing-ordering-whole-numbers
  - multi-digit-addition
  - multi-digit-subtraction
tags: [number-sense, place-value, arithmetic]
stage: concrete-operations
status: validated
---

# Place Value for Whole Numbers

## Core Idea

Our number system is positional -- the value of a digit depends on its position. The digit 3 means 3 ones, 30, 300, or 3,000 depending on where it sits. Each position is worth 10 times the position to its right. A student who understands place value can decompose numbers (4,527 = 4,000 + 500 + 20 + 7), compare multi-digit numbers by examining digits left to right, and understand why our standard algorithms for addition and subtraction work.

## How It's Best Learned

1. Start with a number you can draw, such as 243: 2 big squares for hundreds, 4 long lines for tens and 3 dots for ones.
2. Trade ten dots for one line, and ten lines for one square. Each place is worth ten times the place to its right.
3. Write it taken apart: 243 = 200 + 40 + 3. Then try 4,527 = 4,000 + 500 + 20 + 7.
4. Now take a number with an empty place: 3,052 = 3,000 + 50 + 2. There are no hundreds, so a 0 stands there.
5. Have someone read numbers aloud, and write them in digits. Four thousand six hundred seven is 4,607.
6. Look for tens inside a number. 320 pencils in boxes of ten fill 32 boxes. With 326 pencils, 32 boxes are full and 6 pencils are left.
7. To compare, first see which number has more digits, as that one is larger. If they have as many, go from the left to the first place that differs.
8. Write 4,527 < 4,572 or 4,572 > 4,527. The wide end opens to the larger number. Use = when they are the same.
9. Five digits start with ten thousands: 45,306 = 40,000 + 5,000 + 300 + 6.

If you are stuck, draw a box for each place, from ten thousands or thousands down to ones. Fill in every box, with 0 where there is nothing.

## Common Misconceptions

- You may leave out the 0, but 305 is not 35. Draw a box for each place and fill every box.
- You may write each part in full, but four thousand six hundred seven is not 40006007. Write 4,000, 600 and 7 under one another and add.
- You may say that the 5 in 4,527 is worth 5. Cover the digits to its right and count them. There are two, so it is worth 500.
- You may see only 2 tens in 320. The 3 hundreds hold 30 tens more, so there are 32 in all.
- You may compare by the last digits. Start from the left instead: 4,527 is less than 4,572.

## Questions

```yaml
- question: "In the number 3,052, what does the digit 0 represent?"
  type: multiple-choice
  options: ["Zero hundreds", "Nothing — it can be removed to give 352", "Zero ones", "Zero tens"]
  answer: 0
  explanation: "The 0 stands in the hundreds place, meaning there are no hundreds. Without it the number is 352, three hundred fifty-two, not three thousand fifty-two. The 0 keeps the 3 in the thousands place, while the 5 and the 2 stay where they are: 5 tens and 2 ones."

- question: "The number 405 can be rewritten as 45 because the zero contributes no value."
  type: true-false
  answer: false
  explanation: "The zero in 405 occupies the tens place. Removing it collapses the number to 45 (forty-five), which is entirely different from 405 (four hundred five). The zero means 'zero tens' — it contributes no quantity of its own, but it holds the place so the 4 remains in the hundreds position."

- question: "Write 2,306 in expanded form."
  type: short-answer
  answer: "2,000 + 300 + 6"
  explanation: "Each digit is multiplied by the value of its position: 2 is in the thousands place (2,000), 3 is in the hundreds place (300), 0 is in the tens place (0 tens, so nothing added), and 6 is in the ones place (6). The expanded form makes the positional value of each digit explicit."
```

## Explainer

Our number system is called a **positional** or **place-value** system. In Roman numerals an X stands for ten wherever it is written, though it is sometimes added and sometimes taken away; our system gives each digit a value that depends entirely on its position. The digit 3 alone tells you almost nothing — but once you know it sits in the hundreds place, you know it represents 300.

The organizing principle is simple: each position to the left is worth exactly ten times the position to its right. Ones × 10 = tens. Tens × 10 = hundreds. Hundreds × 10 = thousands. This is why we call it base-ten. When you write a number like 4,527, you are really writing a sum in disguise: 4,000 + 500 + 20 + 7. This "expanded form" makes the positional values visible.

The trickiest part for most students is the zero. A zero in a position doesn't mean "this place doesn't exist" — it means "there are zero of that unit here, and the place must still be held." In 305, the zero in the tens position is load-bearing: without it, the number collapses to 35. The zero is a placeholder that pushes the 3 into the hundreds column where it belongs.

Understanding place value is what makes arithmetic algorithms work. When you add two multi-digit numbers by "lining them up," you are aligning same-valued positions so you can add ones to ones and tens to tens. When you "carry" a 1, you are exchanging 10 smaller units for 1 of the next larger unit — the same trade you can make physically with base-ten blocks. Every standard algorithm for addition, subtraction, multiplication, and division is secretly a series of place-value manipulations.
