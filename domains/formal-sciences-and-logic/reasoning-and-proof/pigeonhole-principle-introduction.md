---
id: pigeonhole-principle-introduction
title: Introduction to the Pigeonhole Principle
domain: formal-sciences-and-logic
course: reasoning-and-proof
prerequisites:
  - id: what-is-an-argument
    type: hard
  - id: proof-by-contradiction-introduction
    type: soft
  - id: systematic-listing
    type: soft
builds-toward:
  - pigeonhole-principle
  - pigeonhole-principle-discrete
tags: [pigeonhole, combinatorics, proof, existence]
stage: abstract-reasoning
status: validated
---

# Introduction to the Pigeonhole Principle

## Core Idea
If there are more things than boxes, some box holds at least two things.
For example, among 13 people and 12 months, two share a birth month.
The principle does not say which month.
It does not say that every month has somebody.
To use it, find out what the things are and what the boxes are.

## How It's Best Learned
1. Try to put 5 beans into 4 cups with at most one in each. It fails.
2. Say why: 4 cups take only 4 beans.
3. Picture socks in the dark, two colors. How many make a pair certain? Think of the worst case: one of each. Then one more gives 3.
4. Now you want three equal ones. First two of each, then one more: 5.
5. Take whole numbers divided by 4. The boxes are the remainders 0, 1, 2 and 3. So 5 numbers are enough for two alike.
6. Always write “things = ...” and “boxes = ...” before you answer.

If you are stuck, play the unluckiest person in the world.

## Common Misconceptions
- “Two people in 13 share January.” Some month is shared, but you do not know which.
- “With 10 pigeons and 9 holes, every hole has one.” All of them can sit in one hole.
- “There are 4 colors, so 4 socks are enough.” Four can all differ, so you need 5.
- “With 10 black and 10 white, I need 11 for a pair.” Only the number of colors counts: 3.
- “Among 60 people two must share a birthday.” It is very likely, not certain. For certain you need 367.

## Questions

```yaml
- question: "A drawer holds many black and many white socks. You take socks without looking. What is the smallest number that makes it certain that two have the same color?"
  type: multiple-choice
  options: ["2", "3", "4", "10"]
  answer: 1
  explanation: "The boxes are the 2 colors. Two socks can be one black and one white, so 2 is not enough. The third sock must match one of them. The number 4 works too, but it is not the smallest. How many socks lie in the drawer does not matter."

- question: "Among 13 people, the pigeonhole principle shows that two have their birthday in January."
  type: true-false
  answer: false
  explanation: "It shows only that two share some month. Which month can differ from group to group. No number of people makes a January pair certain."

- question: "How many people make it certain that three of them have their birthday in the same month?"
  type: short-answer
  answer: "25"
  explanation: "With bad luck every month has two, which makes 24 people. The next one makes three in some month."
```

## Explainer

Put 13 people in a room. There are only 12 months. So at least two of those people have their birthday in the same month.

This is the **pigeonhole principle**: if there are more things than boxes, some box holds at least two things. Here the things are people and the boxes are months.

Why must it be so? Suppose each box held at most one thing. Then there could be no more things than boxes. But there are more.

To find how many things make something certain, think of the worst case.

Here is a worked example. Socks lie in a dark drawer, in 3 colors, many of each. How many must you take to be certain of three of one color?

The boxes are the 3 colors. In the worst case, you draw two of each color first:
2 + 2 + 2 = 6
Still no color has three. The next sock must be one of those 3 colors, so it makes three:
6 + 1 = 7
Check that 6 is not enough. With two of each, you have 6 socks and no three alike. So the answer is 7.

You can write this as a rule. You have n boxes and want k + 1 things in one of them. You need k × n + 1 things. In the example, k is 2 and n is 3, so 2 × 3 + 1 = 7.

Notice what the principle does not say. It does not tell you which box is full. It does not say that every box is used.

Often the clever part is choosing the boxes. Take any 5 whole numbers. Two of them leave the same remainder when divided by 4. The boxes are the four remainders 0, 1, 2 and 3. Five numbers cannot each have their own.

The same idea works for hairs, names and remainders. Ask what is sorted, and what it is sorted into. Then count both.
