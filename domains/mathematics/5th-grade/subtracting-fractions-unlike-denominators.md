---
id: subtracting-fractions-unlike-denominators
title: Subtracting Fractions with Unlike Denominators
domain: mathematics
course: 5th-grade
prerequisites:
- id: adding-fractions-unlike-denominators
  type: hard
- id: equivalent-fractions
  type: hard
- id: subtracting-fractions-like-denominators
  type: hard
- id: adding-fractions-like-denominators-5th
  type: hard
builds-toward:
- mixed-number-arithmetic
tags: [fractions, subtraction, common-denominators]
stage: concrete-operations
status: validated
---

# Subtracting Fractions with Unlike Denominators

## Core Idea
Fractions with different bottom numbers have parts of different sizes, so you cannot take them away yet. First cut both into parts of the same size: 3/4 is 9/12 and 1/3 is 4/12. Then take the top numbers away: 9/12 − 4/12 = 5/12, and the bottom number stays. With mixed numbers you sometimes have to open one whole first.

## How It's Best Learned
1. Lay two paper strips of the same length under each other. Color 3/4 of one and 1/3 of the other. Look at the gap. About how large is it?
2. Find small parts that fit both strips. These are twelfths.
3. Write both in twelfths: 9/12 and 4/12. The gap is 5/12.
4. Now try it without strips. Find a number that both bottom numbers divide, change both fractions and take away the top numbers.
5. Try mixed numbers: 3 1/4 − 1 1/2. Make it 3 1/4 − 1 2/4. The 1/4 is too small, so open one whole: 2 5/4 − 1 2/4 = 1 3/4.
6. Check by adding back.

If you are stuck, compare each fraction with a half. Say if the answer is more or less than a half.

## Common Misconceptions
- You take top numbers from top numbers and bottom from bottom. 3/4 − 1/3 is not 2/1. That is 2, more than you started with.
- You change the bottom number only. 3/4 − 1/3 is not 2/12. 3/4 is 9/12, so the top numbers change too.
- You take the smaller fraction from the larger, whichever comes first. In 4 1/6 − 2 2/3 the 1/6 comes first, so open one whole.
- You trade ten parts for one whole. One whole is 6/6 or 8/8, as many parts as the bottom number says.
- You forget that you opened a whole. Write one less.

## Questions

```yaml
- question: "Tim works out 3/4 − 1/3 like this: 3 − 1 = 2 and 4 − 3 = 1, so 2/1. What is wrong?"
  type: multiple-choice
  options:
    - "Nothing; it is a quick way that always works"
    - "Fourths and thirds are parts of different sizes"
    - "He must take the bottom numbers away before the top ones"
    - "He should have added, because the bottoms are different"
  answer: 1
  explanation: "The answer 2 is more than 3/4, so it cannot be right. Make like parts: 9/12 − 4/12 = 5/12."

- question: "In 5 1/6 − 2 3/6 the first fraction is too small. What do you do?"
  type: multiple-choice
  options:
    - "Turn it round and take 1/6 from 3/6"
    - "Open one whole and write 5 1/6 as 4 7/6"
    - "Leave the fractions out: 5 − 2 is 3"
    - "Make 1/6 larger by writing 1/60 in its place"
  answer: 1
  explanation: "One whole is 6/6, and with 1/6 that makes 7/6. Then 4 7/6 − 2 3/6 is 2 4/6, or 2 2/3."

- question: "To subtract 5/8 − 1/4, you should rewrite 1/4 as 2/8, then compute 5/8 − 2/8 = 3/8."
  type: true-false
  answer: true
  explanation: "This is exactly correct. The fractions have unlike denominators (8 and 4), so you need a common denominator. Since 4 divides evenly into 8, you can rewrite 1/4 as 2/8 (multiply numerator and denominator by 2). Now both fractions have denominator 8, meaning they represent parts of the same-sized whole. You subtract only the numerators: 5 − 2 = 3, keeping the denominator 8. The answer 3/8 is reasonable (5/8 is a bit more than half, 1/4 is a quarter, so 3/8 — slightly less than half — makes sense)."

- question: "Subtracting numerators and denominators independently (for example, 3/4 − 1/3 = 2/1) is a valid shortcut when the numerators are larger than the denominators."
  type: true-false
  answer: false
  explanation: "This 'shortcut' is never valid for fractions, regardless of the relative sizes of numerators and denominators. Subtracting denominators treats the denominator as if it were a separate independent number, but denominators define what each piece represents — how large each fractional unit is. 3/4 − 1/3 has pieces of two different sizes (fourths and thirds), so direct subtraction is meaningless. The correct answer is 9/12 − 4/12 = 5/12. The 'shortcut' answer of 2/1 = 2 is more than either of the original fractions — obviously unreasonable."

- question: "Why is it necessary to find a common denominator before subtracting fractions, rather than simply subtracting numerators and denominators separately?"
  type: short-answer
  answer: "Because fractions with different denominators represent parts of different sizes. You can only subtract things that are the same unit. 3/4 means pieces that are each one-fourth of a whole; 1/3 means pieces that are each one-third of a whole — different sizes. Finding a common denominator rewrites both fractions as the same-sized pieces, so the subtraction is meaningful. Subtracting numerators and denominators independently ignores the size of the pieces entirely."
  explanation: "The common-denominator requirement comes directly from what denominators mean. A denominator tells you how many equal parts the whole is divided into, which determines the size of each part. Before you can subtract, you need pieces of the same size — just as you wouldn't subtract 3 meters from 4 feet without converting to the same unit first. Fractions with unlike denominators are just quantities expressed in different units."
```

## Explainer

The bottom number of a fraction, called the denominator, tells the size of the parts. The top number, called the numerator, tells how many parts you have.

You can only take away parts of the same size. So first make the bottom numbers alike.

Here is an example: 3/4 − 1/3. Both fit into twelfths. 3/4 is 9/12 of the whole, and 1/3 is 4/12. Now take the top numbers away: 9/12 − 4/12 = 5/12 of the whole.

With mixed numbers you sometimes open one whole. In 5 1/6 − 2 1/2, write 1/2 as 3/6. The 1/6 is too small, so open one whole: 5 1/6 is 4 7/6. Then 4 7/6 − 2 3/6 = 2 4/6, which is 2 2/3 wholes.

Guess before you work. In 7/8 − 2/5, the first is near 1 and the second is near a half. So the answer should be near a half. It is 35/40 − 16/40 = 19/40 of the whole, a little less than a half.

If you take bottom numbers away too, you get 2/1 for 3/4 − 1/3. That is 2 wholes, more than you started with, so it cannot be right.

To check, add your answer to the number you took away. You should get the first number back.
