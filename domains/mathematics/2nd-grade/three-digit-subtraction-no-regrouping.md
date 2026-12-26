---
id: three-digit-subtraction-no-regrouping
title: Three-Digit Subtraction Without Regrouping
domain: mathematics
course: 2nd-grade
prerequisites:
- id: subtraction-within-100
  type: hard
- id: place-value-hundreds
  type: hard
- id: three-digit-number-decomposition
  type: soft
- id: comparing-quantities-three-digit-2nd
  type: soft
builds-toward:
- three-digit-subtraction-with-regrouping
tags:
- subtraction
- place-value
stage: concrete-operations
status: validated
---
# Three-Digit Subtraction Without Regrouping

## Core Idea
You take ones from ones, tens from tens and hundreds from hundreds. That works at once when there are enough in every place, as in 456 − 234 = 222. So look at each place first: are there enough? If one place has too few, you have to open something. That is another lesson.

## How It's Best Learned
1. Write 456 − 234. Before any work, ask, "Are there enough ones? Tens? Hundreds?"
2. Your child works it out, 222, and checks with plus: 222 + 234 = 456.
3. Write 456 − 238 and 456 − 264. Ask only, "Which place has too few?" In the first it is the ones, in the second the tens.
4. Write 456 − 416 and ask, "How many tens are left?" The answer is 40, not 4.
5. Change roles. Your child looks for two numbers where nothing has to be opened.

If your child is stuck, cover two places and look at one.

## Common Misconceptions
- Your child turns a place round when there are too few, so 456 − 238 becomes 222. Check with plus: 222 + 238 = 460, not 456.
- Your child looks at the hundreds only. Point to each place and ask, "Enough?"
- Your child leaves out a 0 that counts, so 456 − 416 becomes 4. Ask, "4 what?"
- Your child writes zeros in front, so 734 − 730 becomes 004. They change nothing, so nobody writes them.

## Questions

```yaml
- question: "How can you see that nothing has to be opened in 456 − 234?"
  type: multiple-choice
  options:
    - "In each place the upper digit is large enough"
    - "The first number is larger than the second"
    - "The hundreds are enough, since 4 is more than 2"
    - "All the digits of 456 together make more than 9"
  answer: 0
  explanation: "6 and 4, 5 and 3, 4 and 2: there are enough each time. 456 − 278 begins with a larger number too, but its ones are too few."

- question: "Which of these can you work out without opening a ten or a hundred?"
  type: multiple-choice
  options:
    - "735 − 418"
    - "735 − 423"
    - "735 − 452"
    - "735 − 288"
  answer: 1
  explanation: "5 and 3, 3 and 2, 7 and 4: there are enough in every place, and 735 − 423 = 312. In the others the ones or the tens are too few."

- question: "When every place has enough, you can work out each place by itself."
  type: true-false
  answer: true
  explanation: "In 456 − 234 you get 2 ones, 2 tens and 2 hundreds, so 222. No place needs anything from another one."

- question: "You can always take one three-digit number away from a larger one without opening anything."
  type: true-false
  answer: false
  explanation: "It only works when there are enough in each place. In 456 − 278 the ones are too few, because you cannot take 8 away from 6."

- question: "Why do you have to look at each place before you take away?"
  type: short-answer
  answer: "One place can have too few although the others are fine. In 735 − 423 every place has enough. In 735 − 418 the hundreds and the tens are fine, but 5 ones are too few for 8."
  explanation: "A large number in front does not tell you whether there are enough ones. If a place has too few, do not turn the digits round. You have to open something."
```

## Explainer

To take away three-digit numbers, go place by place. Take ones from ones, tens from tens and hundreds from hundreds.

Look at 456 − 234. In the ones, 6 − 4 = 2. In the tens, 5 − 3 = 2. In the hundreds, 4 − 2 = 2. The answer is 222.

You can draw it. Draw 4 squares for the hundreds, 5 lines for the tens and 6 dots for the ones. Then cross out 2 squares, 3 lines and 4 dots. Count what is left.

Before you begin, look at each place. Ask yourself: is the upper digit as large as the lower one, or larger? If it is, there are enough.

Now look at 456 − 238. The ones have too few, because you cannot take 8 away from 6.

Look at 456 − 264. Here the tens have too few, because you cannot take 6 away from 5.

Then you must not turn the digits round. You need to open a ten or a hundred.

When two digits are equal, none are left in that place. Take 456 − 416 = 40. The 0 shows that no ones are left. You must write it.

Now take 734 − 730 = 4. No hundreds are left and no tens are left. Zeros in front are not written, so you write only 4.

When you are done, check with plus. Put the answer and what you took away together: 222 + 234 = 456. You get the number you started with, so it is right.
