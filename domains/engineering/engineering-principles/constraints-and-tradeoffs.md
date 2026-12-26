---
id: constraints-and-tradeoffs
title: Constraints and Tradeoffs in Engineering
domain: engineering
course: engineering-principles
prerequisites:
- id: formal-engineering-design-cycle
  type: hard
- id: ratios
  type: soft
builds-toward:
- specifications-and-requirements
- factor-of-safety
- materials-selection-design
tags:
- constraints
- tradeoffs
- design-decisions
- optimization
stage: abstract-reasoning
status: validated
---
# Constraints and Tradeoffs in Engineering

## Core Idea
A constraint is a limit that your solution must keep. It can come from nature, from money and time, from a rule, or from the people who use it. Often one good thing costs another: lighter may mean weaker or dearer. Giving up some of one good thing to get more of another is a tradeoff. First drop what breaks a firm limit, then compare the rest, and say what you gave up and who pays.

## How It's Best Learned
1. Take a small decision, such as a way to carry 40 books.
2. Write the firm limits. Ask of each one: who or what sets it?
3. Find three different ways to do the job.
4. Cross out each way that breaks a limit.
5. Cross out any way that is worse in everything than another.
6. Say the price of your choice in numbers: for example, 15 dollars more for 1 kilogram less.
7. Change one limit and look again. Does your choice change?

You can do this alone or talk it through with a partner. If you are stuck, ask which limit stops you first. Work on that one.

## Common Misconceptions
- “A good engineer needs no tradeoffs.” Nearly every real design gives something up; good ones say what.
- “The option with the best single number wins.” If it breaks a firm limit, it is out.
- “Dear means good.” A plain cheap part may last longer.
- “A limit is only a nuisance.” It can also lead to a new idea, though not by itself.
- “It is always about money.” Weight, noise, time and repair can clash as well.

## Questions

```yaml
- question: "A lamp may cost at most 20 dollars and must shine for 6 hours. Which one do you take?"
  type: multiple-choice
  options:
    - "18 dollars, 5 hours"
    - "24 dollars, 9 hours"
    - "19 dollars, 6 hours"
    - "20 dollars, 4 hours"
  answer: 2
  explanation: "Only this one keeps both limits. 9 hours do not make up for 24 dollars."

- question: "If a design seems to have no drawback, it is worth asking what was given up."
  type: true-false
  answer: true
  explanation: "Weight, price, time, repair or noise: one of them has usually paid."

- question: "A light tent costs 55 dollars and weighs 2 kilograms. A heavier one costs 40 dollars and weighs 3 kilograms. What is the tradeoff, and who should take which?"
  type: short-answer
  answer: "You pay 15 dollars more for 1 kilogram less. Someone who carries it for days may want the light one. Someone who drives to the camp can save the money."
  explanation: "The numbers show the price of the gain. What it is worth depends on the use."
```

## Explainer
A backpack should be light, strong, waterproof, roomy and cheap. You cannot have all of that at once.

A **constraint** is a limit that your solution has to keep. Limits have four sources. Some come from nature: a paper bridge cannot hold a car. Some come from money and time: you have 12 dollars and one afternoon. Some come from a rule: a school may ban open flames. Some come from the people who use the thing: a child must be able to lift it.

A **tradeoff** means giving up some of one good thing to get more of another. A thicker strap is comfortable, but it adds weight.

Here is one choice from start to end. Your limits are at most 12 dollars, at most 1,000 grams and at least 7 liters. Bag A costs 12 dollars, weighs 900 grams and holds 8 liters. Bag B costs 9 dollars, weighs 1,100 grams and holds 10 liters. Bag C costs 15 dollars, weighs 800 grams and holds 6 liters. B is out by weight. C is out by price and by size. A stays. Compared with B, you give up 2 liters and pay 3 dollars more.

Two shortcuts help. First, if one option is no better in anything and worse in something, drop it. Second, find the limit that stops you first. Say you have flour for 60 cookies, tins for 45 and time to bake 80. The tins stop you first.

Then say the price of a gain in numbers, such as 15 dollars for one kilogram less. Numbers let others judge your choice.

Ask of each limit whether it is firm or only a habit. Safety limits are not for bargaining. Ask too who gains and who pays, since they may be different people.

Limits can also lead you to ideas. With no glue, you may find folds that lock. A limit does not do that by itself. It gives you a reason to look.
