---
id: simple-interest
title: Simple Interest
domain: mathematics
course: prealgebra
prerequisites:
- id: percent-of-a-number
  type: hard
- id: percent-increase-decrease
  type: soft
builds-toward: []
tags:
- interest
- percent
- finance
- applications
stage: abstract-reasoning
status: validated
---
# Simple Interest

## Core Idea
Interest is a price for using money for some time. Simple interest is taken only from the start amount, called the principal.

Interest is principal × yearly rate × years, or I = P × r × t. For 500 dollars at 4% for 3 years, it is 500 × 0.04 × 3 = 60. So each year adds 20, up to 560.

## How It's Best Learned
1. In the question, mark the start amount P, the yearly rate r and the time t.
2. Write the rate as a decimal: 4% is 0.04.
3. Write the time in years: 6 months are 0.5, and 9 months are 0.75.
4. Find one year first: 500 × 0.04 = 20.
5. Multiply by the years: 20 × 3 = 60.
6. Read the question again. Is the interest asked, or the total? That is 60 or 560.
7. Cover one number and find it from the others.

If you are stuck, work out one single year.

## Common Misconceptions
- “4% means r = 4.” The rate r is 0.04. With 4 the answer is 100 times too large.
- “6 months means t = 6.” The letter t counts years, so it is 0.5.
- “The second year brings more than the first.” With simple interest each year brings the same. Growing amounts belong to compound interest, which is interest on interest.
- “Interest and total are the same.” The total is the start plus the interest.
- “5% for 3 years is 5% in all.” It is 5% for each year.

## Questions

```yaml
- question: "1,000 dollars earn 5% simple interest a year for 3 years. How much interest is that?"
  type: multiple-choice
  options:
    - "157.63 dollars"
    - "50 dollars"
    - "150 dollars"
    - "1,150 dollars"
  answer: 2
  explanation: "5% of 1,000 is 50 each year, and 3 × 50 = 150. The amount 157.63 would be compound interest, 50 is one year only, and 1,150 is the total."

- question: "Somebody works out 200 dollars at 3% for 2 years as 200 × 3 × 2 = 1,200. What went wrong?"
  type: multiple-choice
  options:
    - "The three numbers must be added."
    - "3% must be written as 0.03."
    - "2 years must be written as 24."
    - "The 200 dollars must be added."
  answer: 1
  explanation: "200 × 0.03 × 2 = 12. With 3 the answer is 100 times too large. The time stays in years."

- question: "With simple interest, twice the time brings twice the interest."
  type: true-false
  answer: true
  explanation: "Every year brings the same amount, so twice the years give twice the amount."

- question: "With simple interest, year 3 brings more than year 1."
  type: true-false
  answer: false
  explanation: "Each year takes the rate from the same start amount. Growing yearly amounts belong to compound interest."

- question: "600 dollars earn 5% simple interest a year. What is the total after 4 years? How do you see that the growth is even?"
  type: short-answer
  answer: "720 dollars. A year brings 30, four years bring 120, and 600 + 120 = 720. The total goes up by 30 each year."
  explanation: "The rate is always taken from the 600 dollars, so all steps are equal. On a graph the dots lie on a straight line."
```

## Explainer

Sometimes a person or a bank uses money that belongs to somebody else for a time, and pays for it. That price is interest. A bank pays it on savings, and a borrower pays it on a loan.

Three things decide how much. The principal P is the amount of money. The rate r is the percent for one year. The time t counts years.

Here is one example from start to end. You have a made-up account with 500 dollars, at 4% a year, for 3 years. First write the rate as a decimal: 4% = 0.04. One year brings 500 × 0.04 = 20 dollars. Three years bring 3 × 20 = 60 dollars. The total is 500 + 60 = 560 dollars.

In one line this is I = P × r × t.

Why is it called simple? The interest is always taken from the first 500 dollars, never from the interest already added. So the totals are 500, 520, 540 and 560. The steps are equal, and on a graph the points lie on a straight line.

The other kind is compound interest. It is taken from everything that is there. At 4% the totals are 520, then 540.80, then about 562.43. The yearly amount grows. Most savings accounts work like this.

For months, use a part of a year. Six months of this example bring 500 × 0.04 × 0.5 = 10 dollars. You can also go back. Say 1,000 dollars brought 90 dollars in 3 years. That is 30 a year, and 30 ÷ 1,000 = 0.03, so 3%.

Check your answer. With a rate under 10% and a few years, the interest is well under the start amount.
