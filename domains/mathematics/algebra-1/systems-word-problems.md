---
id: systems-word-problems
title: Systems of Equations Word Problems
domain: mathematics
course: algebra-1
prerequisites:
- id: systems-substitution
  type: hard
- id: systems-elimination
  type: hard
- id: writing-linear-equations
  type: hard
- id: systems-graphing
  type: soft
builds-toward:
- linear-programming
tags:
- systems
- word-problems
- modeling
- applications
stage: abstract-reasoning
status: validated
---
# Systems of Equations Word Problems

## Core Idea
Many stories have two unknown numbers and two facts. Say what each letter counts, turn each fact into one equation, solve, and read the question again. Say 17 coins, all nickels and dimes, are worth 130 cents. Then n + d = 17 and 5n + 10d = 130. Check your answer with the story.

## How It's Best Learned
1. Take the coins: 17 coins, nickels and dimes, worth 130 cents.
2. Write that n is the number of nickels and d the number of dimes.
3. One fact counts coins: n + d = 17. The other counts cents: 5n + 10d = 130.
4. Solve by substitution or elimination. You get d = 9 and n = 8.
5. Check in the story: 17 coins, and 40 + 90 = 130 cents.
6. Read the question once more. Which number is asked for?
7. Do the same with a boat on a river and with two prices.

If you get stuck, guess two numbers and check them in the story. What you do to check is your equation.

## Common Misconceptions
- “One equation is enough.” With two unknowns, x + y = 50 has many solutions.
- “x + y = 10 and 2x + 2y = 20 are two facts.” They say the same.
- “n + d = 130.” Here 17 is the number of coins and 130 the cents, so keep the units apart.
- “x = 9, finished.” Read again what is asked.
- You do not have to use two letters. Writing y as 50 − x in one equation works as well.

## Questions

```yaml
- question: "Two numbers add up to 50. The larger is 8 more than twice the smaller. Somebody writes x + y = 50 and stops. What is missing?"
  type: multiple-choice
  options:
    - "a third letter for the difference of the two"
    - "the equation for the other fact, y = 2x + 8"
    - "the equation x − y = 50 for the difference"
    - "nothing, since x + y = 50 has one solution"
  answer: 1
  explanation: "The equation x + y = 50 has many solutions, such as 20 and 30. With y = 2x + 8 they are 14 and 36: 14 + 36 = 50 and 2 · 14 + 8 = 36."

- question: "A maker pays 480 dollars once and 12 dollars for each lamp, and sells a lamp for 20 dollars. When are costs and income equal?"
  type: multiple-choice
  options:
    - "when 480 + 20x = 12x"
    - "when 480 + 12x + 20x = 0"
    - "when 480 + 12x = 20x"
    - "when 12x = 20x + 480"
  answer: 2
  explanation: "Costs are 480 + 12x and income is 20x. So 8x = 480, which gives 60 lamps. Both are 1,200 dollars then."

- question: "The equations x + y = 10 and 2x + 2y = 20 are enough to find x and y."
  type: true-false
  answer: false
  explanation: "The second is the first one doubled. The numbers 1 and 9 fit, and so do 4 and 6. You need a fact that says something new."

- question: "When you have found x and y, the question is always answered."
  type: true-false
  answer: false
  explanation: "It may ask for the difference, the total or a price. The numbers also have to fit the story, and 7.5 bikes cannot be right."

- question: "Why do you write down what each letter stands for before you write an equation?"
  type: short-answer
  answer: "Then each term in an equation has a meaning and one unit. You also know at the end which number is the answer."
  explanation: "For example, let n be the number of nickels, so that 5n is their cents. A letter for just “nickels” could be mixed up with their value."
```

## Explainer

Some stories hide two unknown numbers. To find both, you need two facts that say different things.

There are five steps. Name each letter. Write two equations. Solve them. Answer the question. Check in the story.

Here is a full example. You have 23 coins, all nickels and dimes, worth 1.90 dollars. How many more nickels than dimes do you have?

Let n count the nickels and d the dimes. One equation counts coins and one counts cents:
n + d = 23
5n + 10d = 190

Take 5 times the first equation, 5n + 5d = 115. Subtract it from the second:
5d = 75

So d = 15 and n = 8.

Now answer the question. There are not more nickels. There are 7 more dimes. That is why you read the question once more.

Check: 8 + 15 = 23 coins, and 40 + 150 = 190 cents.

Other stories follow the same plan. On a river, a boat goes b + c with the current and b − c against it. A stall may have costs of 480 + 12x and income of 20x. A mixture gets one equation for the liters and one for what is in them.

Some answers tell you that something went wrong. Examples are 7.5 bikes, a negative number of coins, or a mixture stronger than both its parts.
