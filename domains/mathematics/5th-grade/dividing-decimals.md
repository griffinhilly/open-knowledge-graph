---
id: dividing-decimals
title: Dividing Decimals
domain: mathematics
course: 5th-grade
prerequisites:
- id: intro-to-long-division
  type: hard
- id: multiplying-decimals
  type: soft
- id: decimal-place-value
  type: hard
- id: multiplying-dividing-by-powers-of-ten
  type: soft
- id: fractions-as-division
  type: soft
builds-toward: []
tags:
- decimals
- division
- arithmetic
stage: concrete-operations
status: validated
---
# Dividing Decimals

## Core Idea
Dividing asks how many times the second number fits into the first, or how large each share is. When you divide by a whole number, the point stays above its place: 8.4 ÷ 4 = 2.1. When you divide by a decimal, make both numbers 10 or 100 times as large, so 7.2 ÷ 0.3 is the same as 72 ÷ 3 = 24. A small piece fits often, so the answer can be larger than the first number.

## How It's Best Learned
1. Begin with sharing. 8.4 m of rope for 4 people is 2.1 m each.
2. Then ask how often something fits. Lay or draw pieces of 0.3 m on a strip of 1.2 m. There are 4.
3. Write the same in centimeters: 120 ÷ 30 = 4. Both numbers changed, and the answer stayed.
4. So for 7.2 ÷ 0.3, make both ten times as large: 72 ÷ 3 = 24.
5. To divide by a number with two places, such as 0.25, make both 100 times as large.
6. Guess first. 0.3 fits a little more than 3 times into 1, so more than 21 times into 7.
7. Check: the answer times the second number gives the first. 24 × 0.3 = 7.2.

If you are stuck, say it as a question: how many times does it fit?

## Common Misconceptions
- You move only one point. 72 ÷ 0.3 is 240, which is ten times too much. Change both numbers alike.
- You leave the points out. 8.4 ÷ 4 is not 21, since 4 people cannot each get 21 m from 8.4 m.
- You think dividing always makes a number smaller. 6 ÷ 0.5 is 12, because a half fits 12 times into 6.
- You divide the wrong way round. Ask what is cut or shared. That number goes first.
- You change both numbers though you divide by a whole number. There is no need: 9.6 ÷ 3 is 3.2.

## Questions

```yaml
- question: "For 7.2 ÷ 0.3, Sam works out 72 ÷ 0.3 and gets 240. What went wrong?"
  type: multiple-choice
  options:
    - "Nothing; 240 is the right answer"
    - "Sam made only one of the two numbers ten times larger"
    - "Sam should have made 7.2 ten times smaller, not larger"
    - "A number with a point can never be divided"
  answer: 1
  explanation: "7.2 became 72, so 0.3 must become 3, and 72 ÷ 3 is 24. With only one number changed, the answer is ten times too large."

- question: "Why does the answer stay the same when both numbers get ten times as large?"
  type: multiple-choice
  options:
    - "The zeros at the end never count in any number"
    - "The whole and the piece grew alike, so it fits as often"
    - "It does not stay; at the end you must divide the answer by ten"
    - "It works only with 10, and not with 100 or 1,000"
  answer: 1
  explanation: "A strip of 1.2 m holds 4 pieces of 0.3 m. A strip of 12 m holds 4 pieces of 3 m. The same is true for 100 and 1,000."

- question: "When dividing 8.4 by 4 (a whole-number divisor), you should multiply 8.4 by 10 to clear the decimal before dividing."
  type: true-false
  answer: false
  explanation: "When the divisor is already a whole number, no transformation is needed. You simply divide as you would with whole numbers and bring the decimal point straight up into the quotient at the same position it appears in the dividend. 8.4 ÷ 4: divide 84 ÷ 4 = 21, then place the decimal directly above its position in 8.4 to get 2.1. The 'clear the decimal' strategy is only necessary when the divisor is itself a decimal."

- question: "Estimating 7.2 ÷ 0.3 as approximately 20 before calculating helps verify that your answer is in the right range."
  type: true-false
  answer: true
  explanation: "7 ÷ 0.3 ≈ 7 ÷ (1/3) = 21, so the answer should be in the low-to-mid twenties. The correct answer of 24 is consistent with this estimate. If a calculation produced 2.4 or 240, the estimate immediately signals a decimal placement error — off by a factor of 10. Estimation doesn't tell you the exact answer, but it's a powerful check that catches the most dangerous mistake in decimal division: placing the decimal point in the wrong position."

- question: "Explain in your own words why multiplying both the dividend and divisor by 10 gives the same answer as the original decimal division problem."
  type: short-answer
  answer: "Division is equivalent to a fraction — 7.2 ÷ 0.3 is the same as 7.2/0.3. When you multiply both the numerator and denominator of a fraction by the same number, you're multiplying by a form of 1 (for example, 10/10 = 1), which doesn't change the value. So 7.2/0.3 × (10/10) = 72/3, which equals 24 — the same as 7.2 ÷ 0.3. The critical requirement is that both numbers must be multiplied by the same power of 10. Multiplying only the dividend would be like multiplying only the numerator of a fraction, which changes its value."
  explanation: "If the second number has one place after the point, take both numbers ten times. With two places, take both a hundred times. 1.5 ÷ 0.25 is 150 ÷ 25 = 6."
```

## Explainer

Dividing can ask two questions. How large is each share? Or how many times does something fit?

Try 8.4 ÷ 4, dividing by a whole number. Share the 8 ones among 4, and each gets 2. Share the 4 tenths, and each gets 1 tenth. That makes 2.1. The point stays above its place.

Now divide by a decimal. 7.2 ÷ 0.3 asks how many times 0.3 fits into 7.2.

Picture a strip of 1.2 m and pieces of 0.3 m. There are 4 pieces. In centimeters, the strip is 120 and each piece is 30, and there are 4 pieces again. Both numbers got 100 times as large, so the piece fits as often.

That is why you may write 72 ÷ 3 for 7.2 ÷ 0.3. The answer is 24.

If you change only one number, the answer changes. 72 ÷ 0.3 is 240, ten times as much. 7.2 ÷ 3 is 2.4, a tenth as much.

With two places after the point, as in 1.5 ÷ 0.25, take 100 times both: 150 ÷ 25 = 6.

Dividing by a number smaller than 1 gives more than you began with.

Check by multiplying: 24 × 0.3 = 7.2.
