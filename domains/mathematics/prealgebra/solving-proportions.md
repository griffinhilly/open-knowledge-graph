---
id: solving-proportions
title: Solving Proportions
domain: mathematics
course: prealgebra
prerequisites:
- id: proportions
  type: hard
- id: one-step-equations
  type: soft
builds-toward:
- percent-of-a-number
- similar-triangles-aa
- direct-and-inverse-variation
tags:
- proportions
- cross-multiplication
- solving
stage: abstract-reasoning
status: validated
---
# Solving Proportions

## Core Idea
Solving a **proportion** means finding the missing number that makes two ratios equal, as in 3/5 = x/20.
One way uses the scale factor: 20 is 4 times 5, so x is 4 times 3.
The other uses **cross products**: 3 · 20 = 5 · x, so 60 = 5 · x and x = 12. This always works.
Both sides must compare the same things in the same order.

## How It's Best Learned
1. Solve 2/3 = x/12 by looking. 12 is 4 times 3, so x = 8.
2. Solve it again with cross products: 3 · x = 24, so x = 8.
3. Try one without an easy factor. For 5/6 = x/15, you get 6 · x = 75, so x = 12.5.
4. Look at two triangles of the same shape but another size. Their sides have the same ratio. If 4 matches 10, then 6 matches 15.
5. Take a story. Write the words first, such as miles over gallons on both sides. Then add the numbers.
6. Before you solve, say if x is larger or smaller than its partner.
7. Put x back and check that the two cross products are equal.

If you are stuck, find the amount for one first.

## Common Misconceptions
- “240 miles on 8 gallons, so 240/8 = x/360.” Keep miles on top on both sides: 240/8 = 360/x.
- “5 · x = 60, so the answer is 60.” One step is left: divide by 5.
- “3 · x = 36, so x = 33.” It means 3 times x, so divide. Do not subtract.
- “From 5 to 20 is 15 more, so add 15 to 3.” Multiply, since 20 is 4 times 5.
- “Cross products multiply top with top.” Go across: the top of one with the bottom of the other.
- “The answer must be a whole number.” 2/3 = x/7 gives x = 14/3.

## Questions

```yaml
- question: "A car goes 240 miles on 8 gallons. Which proportion gives the gallons x for 360 miles?"
  type: multiple-choice
  options:
    - "240/8 = x/360"
    - "240/8 = 360/x"
    - "8/240 = 360/x"
    - "240/360 = x/8"
  answer: 1
  explanation: "Miles stand over gallons on both sides. 240 · x = 2,880, so x = 12. In the wrong ones, miles and gallons change places on one side."

- question: "Ana gets 3 · x = 36 from 3/4 = 9/x. Then she writes x = 33. What went wrong?"
  type: multiple-choice
  options:
    - "She used the wrong pairs for the cross products."
    - "She may not have x in the bottom of a fraction."
    - "She subtracted 3 instead of dividing by 3."
    - "She should have multiplied 36 by 3."
  answer: 2
  explanation: "3 · x means 3 times x, so undo it by dividing: x = 12. The cross products 3 · x and 4 · 9 were right."

- question: "From a/b = c/d follows a · d = b · c."
  type: true-false
  answer: true
  explanation: "Multiply both sides by b and by d. Then b cancels on the left and d on the right. Neither b nor d is zero."

- question: "6 eggs are enough for 4 pancakes. For the eggs x in 10 pancakes, 6/4 = x/10 and 4/6 = 10/x give the same x."
  type: true-false
  answer: true
  explanation: "The first has eggs on top on both sides, and the second has pancakes on top on both sides. Both give x = 15. Only a mix of the two orders is wrong."

- question: "On a map 1 inch stands for 50 miles. Two towns are 3 inches apart. Tom writes 1/50 = x/3. What is wrong, and what is right?"
  type: short-answer
  answer: "On the left inches stand over miles, but on the right miles stand over inches. Right is 1/50 = 3/x, so x = 150 miles."
  explanation: "His setup gives x = 3/50 of a mile. 3 inches must stand for more than 50 miles, so the size already shows the slip."
```

## Explainer

A **proportion** says that two ratios are equal. When one number is missing, you have a gap to fill. You have two ways to fill it.

The first way uses the scale factor. In 3/5 = x/20, the bottom 5 was multiplied by 4 to get 20. So multiply the top 3 by 4 too: x = 12. This is quick when one number is a simple multiple of its partner.

The second way uses cross products, and it works for awkward numbers as well.

Here is a worked example. 8 cups of tea need 6 spoons of leaves. How many spoons do 15 cups need?

Write the words first: cups over spoons on both sides.
8/6 = 15/x
Guess: 15 cups is less than twice 8, so x is a bit less than 12.
Multiply across:
8 · x = 6 · 15 = 90
Divide both sides by 8:
x = 11.25
Put it back to check: 8 · 11.25 = 90.

Why do cross products work? Multiply both sides by both bottoms. On each side one bottom cancels. What is left is each top times the other bottom.

The setup needs the most care. The same thing belongs on top on both sides. If 1 inch is 50 miles and you have 3.5 inches, then 1/50 = 3.5/x keeps inches over miles. Turn one side around and you get a small wrong number that looks tidy.

Shapes use proportions too. In two figures of the same shape but another size, matching sides have the same ratio. So sides 4 and 6 can become 10 and 15.

Guess, set up with words, solve, and put your answer back.

The answer need not be whole. From 2/3 = x/7 you get 3 · x = 14, so x = 14/3, a bit under 5.

Some stories are not proportions at all. If one worker needs 6 hours, two workers need less time, not more.
