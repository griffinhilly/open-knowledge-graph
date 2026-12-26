---
id: three-digit-addition
title: Three-Digit Addition
domain: mathematics
course: 2nd-grade
prerequisites:
- id: addition-within-100
  type: hard
- id: place-value-hundreds
  type: hard
- id: mental-math-add-subtract-hundreds
  type: soft
- id: number-line-to-1000
  type: soft
- id: three-digit-number-forms
  type: soft
- id: addition-two-digit-regrouping-2nd
  type: hard
- id: place-value-100-to-1000
  type: hard
- id: place-value-hundreds-2nd
  type: hard
- id: two-digit-addition-with-regrouping
  type: hard
builds-toward:
- three-digit-subtraction
- multi-digit-addition
- two-step-word-problems
tags:
- addition
- three-digit
- regrouping
- algorithm
stage: concrete-operations
status: validated
---
# Three-Digit Addition

## Core Idea
You add three-digit numbers place by place: ones, tens, hundreds. If a place makes ten or more, ten of them become one of the next place. That can happen in no place, in one or in both: 364 + 278 = 642 needs two trades. A new ten can push the tens over ten as well, as in 178 + 125 = 303.

## How It's Best Learned
1. Write 364 + 278. Before any work, ask, "Will the ones make ten or more? And the tens, with the new ten?"
2. Your child works it out from the ones to the hundreds and writes the little numbers.
3. Now try 178 + 125. 7 tens and 2 tens are only 9, but the new ten makes 10. So there are two trades.
4. Do one sum in two ways. For 364 + 278, add 300 + 200, 60 + 70 and 4 + 8, then 500 + 130 + 12 = 642.
5. Find the partner to a thousand: 375 + 625. The ones make 10, but the tens and hundreds only 9 each, because one more comes in.

If your child is stuck, draw squares, lines and dots and ring ten of a kind.

## Common Misconceptions
- Your child looks at the tens before the new ten is in, as in 178 + 125. Ask, "What came over from the ones?"
- Your child writes the little number and does not add it, so 364 + 278 becomes 542 when the new hundred is left out. Ask, "Which hundreds are there now?"
- Your child makes ten in every place when looking for a partner to 1,000, such as 375 + 735. Add it up together: it is 1,110.

## Questions

```yaml
- question: "Kim adds 456 + 278. Kim writes a little 1 above the hundreds and forgets to add it. What is wrong with the answer?"
  type: multiple-choice
  options:
    - "The ones digit is wrong"
    - "The tens digit is wrong"
    - "The hundreds digit is 1 too small"
    - "Nothing, since the little 1 does not count"
  answer: 2
  explanation: "The ones make 14. With the new ten the tens make 13, so a hundred goes over: 4 + 2 + 1 = 7. The answer is 734. Without the little 1 it would be 634, a hundred too small."

- question: "You add 364 + 278. The ones make 12, and you write a little 1 above the tens. What is this 1 worth?"
  type: multiple-choice
  options:
    - "Ten, because ten ones make a ten"
    - "One, because it is a 1"
    - "A hundred, because it comes to the left"
    - "Nothing, it only helps you to remember"
  answer: 0
  explanation: "12 ones are 1 ten and 2 ones. The 2 stays with the ones and the ten goes to the tens."

- question: "One sum can need two trades, one in the ones and one in the tens."
  type: true-false
  answer: true
  explanation: "In 364 + 278 the ones make 12, so a ten goes over. Then the tens make 14, so a hundred goes over."

- question: "If the ones make less than ten, the tens make less than ten too."
  type: true-false
  answer: false
  explanation: "Look at each place by itself. In 172 + 385 the ones make 7, but the tens make 15, so a hundred goes over."

- question: "What is the little 1 worth that you write above the tens? Why must you add it?"
  type: short-answer
  answer: "It is one ten. If the ones make 14, the 4 stays there, and ten of the ones become one ten. It belongs to the tens, so it is added there. Without it the answer is ten too small."
  explanation: "Above the hundreds, the little 1 is a hundred. If you forget that one, the answer is a hundred too small."
```

## Explainer

To add three-digit numbers, you start with the ones. Then you add the tens, and then the hundreds.

If a place makes 10 or more, 10 of them become 1 of the next place. This can happen in no place, in one place or in two.

Here is an example: 364 + 278.

Ones: 4 + 8 = 12. Write 2. One new ten goes to the tens.

Tens: 6 + 7 = 13, and 1 more makes 14. Write 4. One new hundred goes to the hundreds.

Hundreds: 3 + 2 = 5, and 1 more makes 6.

The answer is 642.

The little 1 is real. It stands for a ten or a hundred.

Always count the new ten before you decide. A new ten can make the tens reach 10.

Check by rounding. 364 is about 400, and 278 is about 300. 400 + 300 = 700. 642 is near that.
