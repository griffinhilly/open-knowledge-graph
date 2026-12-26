---
id: exponential-growth-and-decay
title: Exponential Growth and Decay
domain: mathematics
course: algebra-2
prerequisites:
  - id: exponential-functions-and-graphs
    type: hard
  - id: percent-increase-decrease
    type: soft
builds-toward:
  - solving-exponential-equations
  - natural-logarithm-and-e
tags: [exponential, growth, decay, applications, half-life, doubling-time]
stage: formal-systems
status: validated
---

# Exponential Growth and Decay

## Core Idea
A quantity grows or shrinks exponentially when equal times always bring the same factor. You write A(t) = A₀ · (1 + r)ᵗ, where A₀ is the starting amount and r is the change per unit of time as a decimal. Growth of 6 % means r = 0.06 and the factor 1.06. A loss of 6 % means r = −0.06 and the factor 0.94. The doubling time or half-life, the time in which the amount doubles or halves, is the same at every amount. For growth without steps one writes A(t) = A₀ · e^(kt), where e is about 2.718 and k is the continuous rate, not the growth per year.

## How It's Best Learned
1. Make two tables that start at 100: one with + 10 each step and one with + 10 % each step. Compare the differences and the ratios from step to step.
2. Write each change as a factor: + 3 % is 1.03, − 15 % is 0.85, + 200 % is 3.
3. Work with half-lives by halving before you use a formula.
4. Check every formula by putting in one step. Does it give the amount after one step?

If you are stuck, write out the first three amounts by hand. When the ratios of neighboring amounts are equal, the model is exponential.

## Common Misconceptions
- “10 % a year for three years makes 30 %.” Each year works on the new amount: 1.1 · 1.1 · 1.1 = 1.331, so 33.1 %.
- “After two half-lives nothing is left.” Half of the rest goes each time, so a quarter is left.
- “6 % growth means multiplying by 0.06, or by 1.6.” The factor is 1 + 0.06 = 1.06.
- “Down 20 % undoes up 20 %.” 1.2 · 0.8 = 0.96, so 4 % is missing.

## Questions

```yaml
- question: "A population of bacteria doubles every 3 hours. It starts with 500. Which expression gives the population after t hours?"
  type: multiple-choice
  options:
    - "500 + 2t"
    - "500 · 2^t"
    - "500 · 2^(t/3)"
    - "500 · 2^(3t)"
  answer: 2
  explanation: "In t hours there are t/3 doublings. Test it: after 3 hours the expression has to give 1,000, and 500 · 2^(3/3) = 1,000. The sum adds the same number each hour. 2^t doubles every hour, and 2^(3t) doubles three times an hour."

- question: "After two half-lives have passed, a radioactive substance has completely decayed to zero."
  type: true-false
  answer: false
  explanation: "After each half-life, half of the *remaining* substance decays — not half of the original. After one half-life: 50% remains. After two: 25% remains. After three: 12.5%. The quantity follows A(t) = A_0 · (1/2)^(t/h) and approaches zero asymptotically but never reaches it."

- question: "A savings account earns 6% annual interest compounded annually. Explain the difference between the growth rate and the growth factor in this context, and identify each."
  type: short-answer
  answer: "The growth rate is 6% (or 0.06 as a decimal) — the percentage increase per period. The growth factor is 1.06 — the number you multiply by each year to get the new balance. Growth factor = 1 + growth rate."
  explanation: "Confusing rate and factor is a persistent error. The rate describes how much is added; the factor describes the multiplier. In A(t) = A_0 · (1 + r)^t, the r is the rate (0.06) and (1 + r) = 1.06 is the factor. Using r = 6 instead of 0.06 is a classic mistake that produces wildly wrong answers."

- question: "A car loses 20 % of its value each year. After how many full years is it worth less than half of its price for the first time?"
  type: multiple-choice
  options:
    - "2"
    - "3"
    - "4"
    - "5"
  answer: 2
  explanation: "The factors are 0.8, 0.64, 0.512 and 0.4096. After three years 51.2 % is left, after four 40.96 %. Taking 20 % of the first price each time would give three years."

- question: "A sample shrinks from 96 g to 12 g in 30 days. How much is left after 10 more days?"
  type: multiple-choice
  options:
    - "0 g"
    - "6 g"
    - "8 g"
    - "4 g"
  answer: 1
  explanation: "96, 48, 24, 12: three halvings in 30 days, so the half-life is 10 days. Ten more days halve 12 g to 6 g. A steady loss of 2.8 g a day would have ended before then, but in decay the loss gets smaller."
```

## Explainer

Exponential growth and decay arise whenever a quantity changes by a *constant proportion* per unit time rather than a constant amount. The distinction is subtle but important: a population that grows by 100 individuals per year is growing linearly; a population that grows by 10% per year is growing exponentially. The percentage rule means the absolute number of new individuals keeps increasing as the population gets larger, which is why exponential growth accelerates so dramatically over time.

The standard model is A(t) = A₀ · (1 + r)^t, where A₀ is the initial amount, r is the growth rate per period (as a decimal), and t is the number of periods. For decay, r is negative. Many books write A(t) = A₀ · (1 − r)^t instead and let r > 0 be the fraction lost each period; look which form your book uses. The base (1 + r) is called the growth factor: it is the multiplier applied each period. A growth factor greater than 1 means growth; less than 1 means decay. Notice that the growth factor and the growth rate carry different information — 6% annual interest means rate = 0.06 and factor = 1.06.

Half-life and doubling time are the most intuitive measures of how fast a quantity changes. The doubling time is the period required for a quantity to double; the half-life is the period required for it to halve. Both are constant for a given exponential model, which is what makes them so useful: a radioactive isotope with a 5-hour half-life will always lose half its remaining mass every 5 hours, regardless of how much is left. This constancy is what distinguishes exponential decay from linear decay (where a constant *amount* is lost each period until the quantity reaches zero).

A common misconception is that after two half-lives, a substance reaches zero. It does not. After one half-life, half the original amount remains. After the second, half of *that* remains — one quarter of the original. The quantity follows A(t) = A₀ · (1/2)^(t/h), where h is the half-life.

**A worked example.** 80 mg of a substance has a half-life of 6 hours. How much is left after 15 hours? Step 1: count the half-lives: 15/6 = 2.5. Step 2: put them in: A = 80 · (1/2)^2.5. Step 3: calculate: (1/2)^2.5 is about 0.177, so A is about 14.1 mg. Step 4: check by halving. After 12 hours (two half-lives) 20 mg are left, after 18 hours (three) 10 mg. 14.1 lies between them. It is not 15, the middle, because the loss slows down.

For problems involving continuous processes — continuously compounded interest, continuous population growth — the natural base e arises: A(t) = A₀ · e^(kt). Here k is the continuous growth rate. It is not the growth per year: with k = 0.06 the yearly factor is e^0.06, about 1.0618, so the amount grows by about 6.18 % in a year.

**Where the model stops.** Growth at a constant percent cannot go on for ever. A gram of bacteria that doubled every hour would outweigh the Earth in less than four days. Food, space or money run out first, and the curve bends. In decay, the formula never reaches zero, but a real sample is made of a finite number of atoms. For the last few of them, “half” is only an average.
