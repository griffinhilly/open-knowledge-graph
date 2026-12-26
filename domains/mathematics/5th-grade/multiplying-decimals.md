---
id: multiplying-decimals
title: Multiplying Decimals
domain: mathematics
course: 5th-grade
prerequisites:
- id: multi-digit-multiplication
  type: hard
- id: decimal-place-value
  type: hard
- id: powers-of-ten
  type: soft
- id: adding-subtracting-decimals
  type: soft
- id: multiplying-dividing-by-powers-of-ten
  type: soft
builds-toward:
- dividing-decimals
tags:
- decimals
- multiplication
- arithmetic
stage: concrete-operations
status: validated
---
# Multiplying Decimals

## Core Idea
To multiply decimals, multiply the digits as whole numbers and then put the point in: 24 × 13 = 312, so 2.4 × 1.3 = 3.12. The answer has as many places after the point as both numbers together. That is because 2.4 is 24 tenths, 1.3 is 13 tenths, and tenths of tenths are hundredths: 312 hundredths. A rough guess first tells you where the point can be. Times a number less than 1 makes a positive number smaller.

## How It's Best Learned
You need squared paper, a pencil and a crayon. Crayon bits and marker caps are a choking risk for a child under 3 or one who mouths things.

1. Draw a square 10 by 10. That is 1 whole, and one little square is one hundredth.
2. Draw a rectangle 1.2 long and 0.3 high. That is 12 squares by 3 squares. Count 36 hundredths, or 0.36.
3. Write it: 12 × 3 = 36. One place and one place make two places.
4. Before the next one, guess. 2.4 × 1.3 is more than 2 × 1 and less than 3 × 2.
5. Then work out 24 × 13 = 312 and put in the point: 3.12. Does it fit?
6. Try 0.5 × 8.6. You get 430 hundredths, 4.30 or 4.3. Count places before you drop the zero.

If you are stuck, ask first: more or less than 1? More or less than 10?

## Common Misconceptions
- You may line up the points as in adding and keep one place. 2.4 × 1.3 is not 31.2, because it must be between 2 and 6.
- You may count the places of only one number. Count both.
- You may expect more each time. 0.2 × 0.3 is 0.06, because a part of 0.3 is less than 0.3.
- You may drop a zero too early. For 0.5 × 8.6, 5 × 86 = 430. Put the point in first, 4.30, then drop the zero.

## Questions

```yaml
- question: "Somebody works out 0.6 × 0.04: 6 × 4 = 24, so 0.24. Is that right?"
  type: multiple-choice
  options:
    - "Yes: the digits are right, and that is what counts"
    - "No: the points must stand under each other: 2.4"
    - "No: it must have three places after the point: 0.024"
    - "Yes: both are less than 1, so the answer is less than 1 as well"
  answer: 2
  explanation: "0.6 has one place and 0.04 has two, three together. Also, 0.6 of a number is less than the number, so the answer is less than 0.04."

- question: "Why does 2.4 × 1.3 have two places after the point?"
  type: multiple-choice
  options:
    - "There is no reason; it is a rule you have to learn"
    - "Tenths times tenths are hundredths"
    - "The larger number always decides how many places there are"
    - "Two numbers, two places"
  answer: 1
  explanation: "2.4 is 24 ÷ 10 and 1.3 is 13 ÷ 10. So the answer is 312 ÷ 100, which is 3.12."

- question: "When you multiply decimals, you must write the points under each other, as you do for adding."
  type: true-false
  answer: false
  explanation: "You line up the points for adding and subtracting, so that tenths stand under tenths. For multiplying, work with the digits as whole numbers. Then count the places after the point in both numbers together."

- question: "For 2.4 × 1.3, the correct product has two decimal places because each factor has one decimal place."
  type: true-false
  answer: true
  explanation: "One place in 2.4 and one place in 1.3 make two places. So 24 × 13 = 312 becomes 3.12. The answer is more than 2 × 1 = 2 and less than 3 × 2 = 6. So 3.12 fits, and 31.2 and 0.312 do not."

- question: "Why is 0.6 × 0.04 = 0.024? Explain it without the rule of counting places."
  type: short-answer
  answer: "0.6 is 6 ÷ 10 and 0.04 is 4 ÷ 100. So the answer is 6 × 4 = 24, divided by 10 and then by 100. That is 24 ÷ 1,000 = 0.024."
  explanation: "If you forget how to count places, remember that tenths times hundredths gives thousandths. Also, 0.6 of 0.04 is less than 0.04, so 0.024 fits and 0.24 does not."
```

## Explainer

You can multiply whole numbers, and you know the places of a decimal. That is all you need. Multiply the digits as whole numbers first, and then find out where the point goes.

Why does this work? 2.4 is 24 ÷ 10, and 1.3 is 13 ÷ 10. So 2.4 × 1.3 is 24 × 13, divided by 10 and by 10 again. That is 312 ÷ 100 = 3.12. When you divide by 100, every digit moves two places to the right. That gives two places after the point, one for each number.

So here is the **rule for the point**. Count the places after the point in both numbers together. The answer has that many. 2.4 × 1.3 has one place and one place, so 312 becomes 3.12. 0.6 × 0.04 has one place and two places, so 24 becomes 0.024. You write a zero in front of the 24 to fill the three places.

Always **guess first**. Find two easy numbers the answer must lie between. 2.4 × 1.3 is more than 2 × 1 = 2 and less than 3 × 2 = 6. So 3.12 fits, and 31.2 does not. With numbers below 1, whole numbers do not help. But 0.4 × 0.3 is less than half of 0.3. So 0.12 fits and 1.2 does not.
