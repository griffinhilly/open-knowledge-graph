---
id: estimation-with-decimals
title: Estimation with Decimals
domain: mathematics
course: 5th-grade
prerequisites:
- id: rounding-decimals
  type: hard
- id: adding-subtracting-decimals
  type: soft
- id: dividing-decimals
  type: soft
builds-toward: []
tags:
- decimals
- estimation
- rounding
- arithmetic
stage: concrete-operations
status: validated
---
# Estimation with Decimals

## Core Idea
Estimating means you round the numbers first and then work with the easy ones. So 4.78 + 3.14 is about 5 + 3, which is about 8. If your exact answer is 79.2, you see at once that the point is in the wrong place. Often "about" is all you need.

## How It's Best Learned
1. Say the rounded numbers aloud. 6.93 × 2.1 is about 7 × 2.
2. Write "about 14" before you work it out.
3. Work it out: 14.553. Compare. It is near 14, so the point is in the right place.
4. Look which way you rounded. In a sum, both up means the estimate is too high. Both down means it is too low.
5. When you take away, a larger second number makes the estimate too low.
6. When you want to be sure that your money is enough, round every price up.

If you are stuck, round to whole numbers and forget the rest until the end.

## Common Misconceptions
- You think that an estimate is a wrong answer. It is a fast answer to "about how much?" and a guard for the exact one.
- You round after the exact sum, and then it guards nothing. Round first.
- You think the estimate must be equal to the answer. Near is enough.
- You believe any answer with the right digits. 14553 can be 1.4553, 14.553 or 145.53, and only the size tells which.
- You round prices to the nearest dollar when the money must be enough. $3.20, $5.40, $6.30 and $4.40 look like 18 dollars, but they are $19.30. Round every price up.

## Questions

```yaml
- question: "A student computes 6.93 × 2.1 and gets 145.53. They estimate 7 × 2 = 14. What should they conclude?"
  type: multiple-choice
  options:
    - "145.53 is probably correct — rounding introduced enough error to explain the large difference"
    - "Something went wrong — the exact answer should be near 14, not near 145"
    - "Estimation cannot be used to check multiplication, only addition"
    - "They should have rounded to the nearest tenth for a more reliable estimate"
  answer: 1
  explanation: "The estimate says that the answer is about 14. 145.53 is about ten times as large, so the decimal point has probably slipped by one place. Rounding changes an answer only a little, never ten times. An estimate does not give the exact answer, but it shows whether the size can be right."

- question: "Lin estimates 3.47 + 8.62 and rounds both numbers up: 4 + 9 = 13. How does 13 compare with the exact sum?"
  type: multiple-choice
  options:
    - "It is too low, because rounding loses something"
    - "It is too high, because both numbers got larger"
    - "It is exactly right, because both went the same way"
    - "You cannot know without working it out"
  answer: 1
  explanation: "3.47 became 0.53 larger and 8.62 became 0.38 larger, so the estimate is too high. The exact sum is 12.09. Rounding 3.47 to the nearest whole number gives 3, and 3 + 9 = 12 is nearer."

- question: "Estimation with decimals is most useful for catching major errors like misplaced decimal points, not for producing exact answers."
  type: true-false
  answer: true
  explanation: "An estimate tells about how large the answer must be. 79.2 is far from 8, so the point has slipped. For the exact answer you still have to work it out."

- question: "You want to be sure that your money is enough for four things. Then it is a good plan to round every price up."
  type: true-false
  answer: true
  explanation: "If the rounded-up prices fit, the real ones fit too, since they are lower. For the question of about how much, rounding to the nearest dollar comes closer."

- question: "Why is the estimate of a sum often nearer when one number is rounded up and the other down?"
  type: short-answer
  answer: "What is added on one side is partly lost on the other."
  explanation: "In 4.78 + 3.14, rounding to 5 and 3 adds 0.22 on one side and takes away 0.14 on the other, so 8 is only 0.08 too high. The exact sum is 7.92. Rounding both up gives 9, which is 1.08 too high, a little more than 1."
```

## Explainer

You can round decimals already. Estimating means you round first and then work.

With plus: 4.78 + 3.14 is about 5 + 3 = 8. The exact sum is 7.92.

With times: 6.93 × 2.1 is about 7 × 2 = 14. The exact answer is 14.553.

With divided by: 24.4 ÷ 4 is about 24 ÷ 4 = 6. Choose numbers close by that divide well. The exact answer is 6.1.

An estimate guards your answer. If you get 79.2 for 4.78 + 3.14, the point has slipped, because the answer must be near 8.

Which way is the estimate off? In a sum, if both numbers went up, it is too high. If both went down, it is too low. If one went up and one went down, the larger change decides.

Taking away is different. 9.3 − 3.8 is about 9 − 4 = 5. The first number got smaller, and you took away more. So 5 is too low. The exact answer is 5.5.

How you round depends on what you need it for. To be sure in a shop, round up. To know about how much, round to the nearest.
