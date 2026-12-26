---
id: multi-digit-subtraction
title: Multi-Digit Subtraction
domain: mathematics
course: 4th-grade
prerequisites:
- id: place-value-whole-numbers
  type: hard
- id: multi-digit-addition
  type: soft
- id: three-digit-subtraction
  type: soft
- id: two-digit-subtraction-with-regrouping
  type: soft
- id: two-step-word-problems
  type: soft
- id: three-digit-subtraction-with-regrouping
  type: hard
builds-toward:
- estimation-strategies
- adding-subtracting-decimals
tags:
- arithmetic
- subtraction
- place-value
stage: concrete-operations
status: validated
---
# Multi-Digit Subtraction

## Core Idea
You take away long numbers place by place, from the ones on. If a place has too few, open one of the next larger place into ten. In 4,003 − 1,257 the tens and hundreds are 0, so you open a thousand first and go down step by step. Minus also tells how far apart two numbers are. So you can count up from the smaller number to the larger one.

## How It's Best Learned
1. Round first: 4,003 − 1,257 is about 4,000 − 1,300 = 2,700.
2. Write it in columns and open the thousand. You get 3 thousands, 9 hundreds, 9 tens and 13 ones. The answer is 2,746.
3. Do it once more by counting up: 3 to 1,260, 40 to 1,300, 700 to 2,000 and 2,003 to 4,003.
4. Try the trick. Make both numbers one smaller and the distance stays. 3,000 − 1,456 is as much as 2,999 − 1,455 = 1,544, and now nothing has to be opened.
5. How many years ago was 1969? Count up: 1 to 1970, 30 to 2000, then on to this year.
6. Check with plus: 2,746 + 1,257 = 4,003.

If you are stuck, say which places are 0. Find the first one to the left that is not.

## Common Misconceptions
- You take the small digit from the large one, so 432 − 175 becomes 343. Check with plus: 343 + 175 = 518, not 432.
- After opening across zeros, you leave a 10 where a 9 belongs. Each place in the middle gives one on.
- You do not cross out what you opened, so the answer is too large. Check it with plus.
- You make only one of the two numbers smaller, so the distance changes. Move both by the same.

## Questions

```yaml
- question: "Sam writes 432 − 175 = 343. What did Sam do?"
  type: multiple-choice
  options:
    - "Sam always took the smaller digit away"
    - "Sam added in one of the places"
    - "Sam forgot to cross out the ten that was opened"
    - "Nothing is wrong, because 343 is right"
  answer: 0
  explanation: "5 − 2 = 3 and 7 − 3 = 4 were turned round. The right answer is 432 − 175 = 257. Check: 343 + 175 = 518, not 432."

- question: "You work out 3,000 − 1,456 in columns. The ones have too few. What do you open first?"
  type: multiple-choice
  options:
    - "A ten, since it is the next place"
    - "A thousand, since the rest are 0"
    - "Nothing at all, since 3,000 has no ones to take from"
    - "A hundred, because 1,456 has 4 of them"
  answer: 1
  explanation: "There are no tens and no hundreds. One thousand gives ten hundreds. One hundred gives ten tens, and one ten gives ten ones. The answer is 1,544."

- question: "If you work out 4,000 − 1,234 in columns, you have to open a thousand first."
  type: true-false
  answer: true
  explanation: "There is nothing to open in the tens or the hundreds. So one thousand gives ten hundreds. One of these gives ten tens, and one of those gives ten ones."

- question: "Counting up from the smaller number only works when the two numbers are close together."
  type: true-false
  answer: false
  explanation: "It always works. From 1,257 to 4,003 it is 3 to 1,260, 40 to 1,300, 700 to 2,000, 2,000 to 4,000 and 3 to 4,003. Together that is 2,746. When the numbers are close, it takes fewer jumps."

- question: "In 4,001 − 2,345 there are too few ones. Why can you not open a ten, and what do you do?"
  type: short-answer
  answer: "There are no tens in 4,001, and no hundreds. So open a thousand: 3 thousands stay, and there are ten hundreds. Open a hundred: 9 hundreds stay, and there are ten tens. Open a ten: 9 tens stay, and there are 11 ones. The answer is 1,656."
  explanation: "Go left to the first place that is not 0. From there, pass it on one place at a time."
```

## Explainer

To take away long numbers, you start with the ones and move left. If a place has too few, you open one of the next larger place. It becomes 10 of the smaller one. This is called **regrouping**.

Here is an example: 4,003 − 1,257.

You cannot take 7 ones from 3. The tens are 0, and the hundreds are 0 too. So go to the thousands.

Open 1 thousand. You have 3 thousands and 10 hundreds. Open 1 hundred. You have 9 hundreds and 10 tens. Open 1 ten. You have 9 tens and 13 ones.

Now take away. 13 − 7 = 6. 9 − 5 = 4. 9 − 2 = 7. 3 − 1 = 2. The answer is 2,746.

Check it with plus: 2,746 + 1,257 = 4,003.

Taking away also tells how far apart two numbers are. So you can **count up** instead. This takes few jumps when the numbers are close. From 3,998 to 4,005 is 7.

Another trick: make both numbers one smaller. The distance stays the same. 3,000 − 1,456 is as much as 2,999 − 1,455. Now nothing has to be opened.
