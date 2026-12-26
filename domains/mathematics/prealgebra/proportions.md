---
id: proportions
title: Proportions
domain: mathematics
course: prealgebra
prerequisites:
  - id: ratios
    type: hard
  - id: unit-rates
    type: soft
  - id: multiplying-fractions
    type: hard
builds-toward:
  - solving-proportions
  - percent-concept
  - direct-and-inverse-variation
tags: [proportions, ratios, equivalence]
stage: abstract-reasoning
status: validated
---

# Proportions

## Core Idea
A proportion says that two ratios are equal, such as 2/3 = 6/9.
To get an equal ratio, multiply or divide both numbers by the same number.
For example, 2 apples for 1 dollar is the same price as 6 apples for 3 dollars.
Both sides must compare the same things in the same order.
It helps only when two amounts grow in step, so twice the one means twice the other.

## How It's Best Learned
1. Make a table: 2 cups of flour with 3 cups of oats, then 4 and 6, then 6 and 9.
2. Write two rows as a proportion, with words beside: flour over oats, 2/3 = 6/9.
3. Now leave a gap: 2/3 = x/12. Since 12 is 4 times 3, x is 4 times 2, which is 8.
4. When the step is not a whole number, use cross products. From 2/3 = x/10 you get 3 · x = 20, so x = 20/3.
5. See why that works: multiply both sides by 3 and by 10.
6. Before each story ask, “Does twice the one mean twice the other?”

If you are stuck, find the amount for one first.

## Common Misconceptions
- “From 2 to 6 I added 4, so from 5 I also add 4.” Multiply instead. Since 6 is 3 times 2, take 3 times 5.
- “For flour and oats, 2/3 = 9/x.” Keep flour over oats on both sides: 2/3 = x/9.
- “One shirt dries in 2 hours, so five take 10.” These do not grow in step.
- “A proportion means that the cross products are equal.” It means that the two ratios are equal. The cross products follow.
- “Cross products multiply top with top.” Go across: the top of one with the bottom of the other.

## Questions

```yaml
- question: "A recipe calls for 2 cups of flour for every 3 cups of oats. You want to use 9 cups of oats. Which proportion correctly finds the number of cups of flour needed?"
  type: multiple-choice
  options: ["2/3 = x/9", "2/3 = 9/x", "3/2 = x/9", "x/3 = 9/2"]
  answer: 0
  explanation: "In 2/3 = x/9, flour stands above oats on both sides. Since 9 is 3 times 3, x is 3 times 2, which is 6 cups. In the other options, flour and oats stand in different places on the two sides."

- question: "5 workers need 10 days to build a wall, so 10 equally fast workers need 20 days."
  type: true-false
  answer: false
  explanation: "More workers need less time. Here they need half: 5 days. A proportion would fit only if twice as many workers needed twice the time. Ask first whether both amounts grow in step."

- question: "On a map 1 inch stands for 25 miles. Two cities are 3.5 inches apart. How far apart are they really?"
  type: short-answer
  answer: "87.5 miles"
  explanation: "Put map over real on both sides: 1/25 = 3.5/x. Then x = 25 × 3.5 = 87.5. Check it: 3 inches are 75 miles and 4 inches are 100 miles."
```

## Explainer

A recipe serves 3 people, and 12 are coming. You need more of everything, and everything must grow in step.

A **ratio** compares two numbers. A **proportion** says that two ratios are equal, such as 2/3 = 8/12. To get an equal ratio, multiply the top and the bottom by the same number. Here both were multiplied by 4.

Adding does not work. Add 4 to the top and bottom of 2/3 and you get 6/7. That is another ratio.

Here is a worked example. 2 cups of rice are enough for 5 people. How much do you need for 12?

Write cups over people on both sides:
2/5 = x/12
Now use the cross products. Multiply the top of each side by the bottom of the other:
5 · x = 2 · 12
5 · x = 24
Divide both sides by 5:
x = 24/5 = 4.8
You need 4.8 cups. Check it: 10 people need 4 cups, and 15 need 6. So 4.8 cups for 12 people fits.

Why do cross products work? Start with 2/5 = x/12. Multiply both sides by 5 and by 12. The bottoms cancel, and you are left with 2 · 12 = 5 · x.

Keep the order the same. If cups stand on top on the left, they stand on top on the right.

Sometimes a proportion does not fit. An egg cooks in 8 minutes. Three eggs in one pot also take about 8 minutes, not 24. A taxi with a start price does not grow in step either, because you pay the start only once.

So test first. Does twice the one mean twice the other? If it does, a proportion will help. If it does not, find another way. You might make a table, or find the amount for one first and then build up from there.
