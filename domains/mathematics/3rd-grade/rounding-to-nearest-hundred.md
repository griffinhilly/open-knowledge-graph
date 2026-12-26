---
id: rounding-to-nearest-hundred
title: Rounding to the Nearest Hundred
domain: mathematics
course: 3rd-grade
prerequisites:
- id: rounding-to-nearest-ten
  type: hard
- id: place-value-hundreds
  type: hard
builds-toward:
- rounding-whole-numbers
- estimation-strategies
- mental-math-add-subtract-hundreds
tags:
- rounding
- estimation
- place-value
- nearest-hundred
stage: concrete-operations
status: validated
---

# Rounding to the Nearest Hundred

## Core Idea
The nearest hundred is the hundred with the shortest way from your number. 347 is 47 from 300 and 53 from 400, so it rounds to 300. The middle between 300 and 400 is 350: before it you go down, past it you go up. The tens digit tells you the side, so 347, with 4 tens, is before the middle, and 682, with 8 tens, rounds to 700. 350 itself is just as far from both, and people agreed to go up.

## How It's Best Learned
1. Write the two hundreds around 463: 400 and 500.
2. Write the middle between them: 450.
3. Is 463 before the middle or past it? It is past, so it rounds to 500.
4. Do the same with 847, 208 and 976.
5. Cover a digit: write 3, then a hidden digit, then 7. For which hidden digits does it round to 300, and for which to 400? The digits 0 to 4 give 300, and 5 to 9 give 400.
6. Round 449 in one go. It is 400. Do not go to 450 first.

If you are stuck, draw a line with the two hundreds and the middle.

## Common Misconceptions
- You may look at the ones digit. For hundreds the tens digit decides. 847 has 4 tens, so it rounds to 800.
- You may think that 950 must stay below 1,000. It lies between 900 and 1,000, right in the middle. By the agreement it goes to 1,000.
- You may round twice, from 449 to 450 and then to 500. That is wrong, because 449 is 49 from 400 and 51 from 500. Round once, from the number itself.
- You may always keep the hundreds digit and put zeros. That gives 600 for 682, but 682 is nearer to 700.

## Questions

```yaml
- question: "You want to round 463 to the nearest hundred. Which digit shows the side of the middle?"
  type: multiple-choice
  options:
    - "the largest digit, 6, wherever it is"
    - "the ones digit, 3"
    - "the hundreds digit, 4"
    - "the tens digit, 6"
  answer: 3
  explanation: "The middle between 400 and 500 is 450. The 6 tens show that 463 is past it, so it rounds to 500."

- question: "What is 350 to the nearest hundred, and why?"
  type: multiple-choice
  options:
    - "300, because it is nearer to 300 than to 400"
    - "350, because a number in the middle can never be rounded"
    - "400, because people agreed to go up from the middle"
    - "300 or 400, each of you may choose what you like better"
  answer: 2
  explanation: "350 is 50 from 300 and 50 from 400. Measuring cannot decide. People agreed to go up, so that everybody gets 400."

- question: "950 rounded to the nearest hundred is 1,000."
  type: true-false
  answer: true
  explanation: "950 is 50 from 900 and 50 from 1,000, right in the middle. By the agreement it goes up, to 1,000."

- question: "To round a number to the nearest hundred, you examine the ones digit."
  type: true-false
  answer: false
  explanation: "For the nearest hundred you look at the tens digit. The ones digit is the one you look at for tens. 847 has 4 tens, so it rounds to 800."

- question: "Leo rounds 847 to the nearest hundred and says 900, because 7 is more than 5. What went wrong?"
  type: short-answer
  answer: "Leo looked at the ones digit. For hundreds, the tens digit shows the side of the middle. 847 has 4 tens, so it is before the middle, 850. It rounds to 800."
  explanation: "Check with steps: 847 is 47 from 800 and 53 from 900. 800 is nearer."
```

## Explainer

Rounding to hundreds is like rounding to tens, only with larger steps.

Which two hundreds is 347 between? It is between 300 and 400. It is 47 back to 300 and 53 on to 400, so 300 is nearer.

The middle is the trick. Between 300 and 400 it is 350. Before the middle you go to 300. Past it you go to 400.

The tens digit shows you the side. With 0, 1, 2, 3 or 4 tens you are before the middle. With 5, 6, 7, 8 or 9 tens you are at the middle or past it. 682 has 8 tens. It is past the middle, 650, so it rounds to 700.

The ones digit matters only when there are 5 tens and you ask whether you are right in the middle. 351 is past it. 350 is right on it.

350 is 50 from 300 and 50 from 400. That is a tie. People agreed to go up, so it rounds to 400. 950 is a tie too, 50 from 900 and 50 from 1,000. The agreement sends it to 1,000.

Do not round twice. 449 is nearer to 400. If you go to 450 first, you end at 500, and that is wrong.

When is this useful? "About 700 people" is easy to remember, and 700 + 300 is easy to add. Check with a line whenever you are not sure.
