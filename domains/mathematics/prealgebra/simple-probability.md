---
id: simple-probability
title: Simple Probability
domain: mathematics
course: prealgebra
prerequisites:
- id: ratios
  type: hard
- id: multiplying-fractions
  type: hard
builds-toward:
- compound-probability
- probability-axioms
tags:
- probability
- fractions
- ratios
- statistics
stage: abstract-reasoning
status: validated
---
# Simple Probability

## Core Idea
A probability says how likely something is, from 0 (impossible) to 1 (certain).
When all outcomes are equally likely, divide the ones you want by all of them.
If 3 of 8 equal parts of a spinner are green, that is 3/8, 0.375 or 37.5%.
What happens and what does not happen together make 1.

## How It's Best Learned
1. Put 4 red, 3 blue and 3 green bits of paper into a bag. List what you can draw, bit by bit: 10 outcomes.
2. Count the red ones: 4 of 10. That is 4/10 = 2/5 = 0.4 = 40%.
3. Ask for the opposite. Not red is 6/10, and together they make 1.
4. Try it. Draw one, write it down and put it back, 20 times. Compare the share of red with 0.4.
5. Look for a case where counting fails. A thrown paper cup has three ways to land, but they are not equally likely.

If you are stuck, ask two things. What can happen, one by one? Is each just as likely as the others?

## Common Misconceptions
- “A chance of 1/6 means once in six tries.” It says what to expect over very many tries. In six tries it can come 0, 1, 2 or more times.
- “It happens or it does not, so the chance is 1/2.” Only if both are equally likely.
- “Unlikely means impossible.” Only the probability 0 means impossible.
- “Tails five times, so heads is due.” The coin does not remember.
- “With 4 red and 6 blue, red is 4/6.” Divide by all ten: 4/10.

## Questions

```yaml
- question: "A bag has 4 red, 3 blue and 3 green marbles. You take one without looking. What is the probability of red?"
  type: multiple-choice
  options: ["4/6", "3/10", "2/5", "1/3"]
  answer: 2
  explanation: "Red is 4 of 10, and 4/10 = 2/5. The answer 4/6 compares red with the others. The answer 1/3 counts colors, not marbles. The answer 3/10 is for blue."

- question: "A fair coin has shown heads five times in a row. So tails is now more likely than heads."
  type: true-false
  answer: false
  explanation: "The coin has no memory, so each side has 1/2 on every throw. Five heads in a row are rare, but they are already over."

- question: "A fair number cube has the numbers 1 to 6. List all the outcomes. Then find the probability of rolling an even number."
  type: short-answer
  answer: "The outcomes are 1, 2, 3, 4, 5 and 6. Of these, 2, 4 and 6 are even. The probability is 3/6 = 1/2."
  explanation: "First list all the outcomes. This list is called the sample space. All 6 are equally likely, and 3 of them fit. So the probability is 3/6 = 1/2, which is also 0.5 or 50%."
```

## Explainer

A forecast says there is a 30% chance of rain. That number is a **probability**.

A probability runs from 0 to 1. The value 0 means impossible, and 1 means certain. You can write it as a fraction, a decimal or a percent. So 3/10, 0.3 and 30% are the same.

When all outcomes are equally likely, there is a simple rule:
probability = outcomes you want ÷ all outcomes

First list all the outcomes. Toss two coins, and you can get HH, HT, TH or TT, where H is heads and T is tails. That is four outcomes, not three. HT and TH are two different cases.

The rule fails when the outcomes are not equally likely. The parts of a spinner may differ in size. A thrown paper cup can land on its side, base or rim, and these are not equally likely.

Here is a worked example. A class has 24 slips with names in a box. Nine belong to group A and 15 to group B. One slip is drawn.

There are 24 outcomes, each equally likely. For group A:
9/24 = 3/8 = 0.375 = 37.5%
For “not group A”:
15/24 = 5/8 = 62.5%
Check that both together make one:
3/8 + 5/8 = 1

A probability is not a promise. Draw 8 times, and put the slip back each time. Group A need not come exactly 3 times. It could come once or six times. Over thousands of draws, though, its share comes close to 3/8.

So a probability tells you what to expect in the long run. It does not tell you what the next draw will be. The box has no memory of the draws before. A forecast of 30% rain does not say for sure what today brings. It may rain, or it may stay dry.
