---
id: compound-probability
title: Compound Probability
domain: mathematics
course: prealgebra
prerequisites:
- id: simple-probability
  type: hard
builds-toward:
- independence-and-multiplication-rule
tags:
- probability
- compound-events
- independent
- dependent
stage: abstract-reasoning
status: validated
---
# Compound Probability

## Core Idea
**Compound probability** is the chance that two or more things happen, together or one after the other.
For “first this, then that,” multiply the two chances: heads and then a 6 is 1/2 × 1/6 = 1/12.
Events are **independent** when the first does not change the second, like a coin and a cube.
They are **dependent** when it does, like taking a marble and keeping it. Then use the new count.

## How It's Best Learned
1. List all results of a coin and a number cube: H1, H2, and so on to T6. There are 12, and one is H6. So its chance is 1/12.
2. See the rule. Half of the tries give heads, and a sixth of those give a 6: 1/2 × 1/6.
3. Put 3 slips marked R and 2 marked B in a bag. Draw, put back, draw. Both times the chance of R is 3/5. Two R has 9/25.
4. Now keep the first. The chances are 3/5, then 2/4. Two R has 6/20 = 3/10.
5. Draw a tree with the chances on the branches. Multiply along a path.
6. Try it 40 times and compare. Expect small differences.

If you are stuck, ask what is in the bag right now, and count.

## Common Misconceptions
- “For both, add the chances.” Multiply. A half and a sixth would add up to 2/3, which is more than heads alone.
- “The second draw has the same chance.” Not if you kept the first marble. Count again.
- “After five heads, tails is due.” A coin does not remember. The chance is 1/2.
- “One red and one blue is one result.” They can come in two orders.
- “If I keep the first one, only the number of red changes.” The number of all marbles changes too.

## Questions

```yaml
- question: "A bag has 5 red and 3 blue marbles. You take a red one and keep it. What is the chance that the next one is red?"
  type: multiple-choice
  options:
    - "5/8"
    - "4/7"
    - "5/7"
    - "4/8"
  answer: 1
  explanation: "One red marble is gone, so both counts go down by one. That leaves 4 red among 7."

- question: "Which two events are dependent?"
  type: multiple-choice
  options:
    - "You roll a 4, then flip tails."
    - "You spin a spinner, then roll a cube."
    - "You take two cards and keep both."
    - "You flip one coin twice."
  answer: 2
  explanation: "After the first card, the deck is different. A coin, a cube and a spinner do not change each other."

- question: "A and B are independent. The chance of A is 1/2 and of B is 1/6. Then the chance of both is 1/12."
  type: true-false
  answer: true
  explanation: "Half of the tries give A, and a sixth of those give B too: 1/2 × 1/6."

- question: "To find the chance that A and B both happen, you add the two chances."
  type: true-false
  answer: false
  explanation: "For a coin and a cube that would give 1/2 + 1/6 = 2/3, more likely than heads alone. For independent events, multiply."

- question: "A deck has 52 cards, 13 of them hearts. You take two and keep them. Why does the second draw have another chance, and how likely are two hearts?"
  type: short-answer
  answer: "After one heart, 12 hearts are left among 51 cards. So the chance is 13/52 × 12/51 = 1/17."
  explanation: "The first card changes the deck. With putting back it would be 1/4 × 1/4 = 1/16, a little more."
```

## Explainer

For one event you count the results that fit and divide by all the results. Now there are two events. You want to know how likely it is that both happen.

Picture 60 people who each flip a coin and roll a number cube. About 30 get heads. About 5 of those 30 also roll a 6. So 5 of 60 get both, which is 1/12. That is 1/2 × 1/6. A part of a part is a product. So for **compound probability** with “and,” you multiply.

The coin does not change the cube. Such events are **independent**. Drawing a marble, putting it back and mixing is independent too.

Now keep the marble. The next draw comes from a changed bag, so the events are **dependent**.

Here is a worked example. A bag has 5 red and 3 blue marbles. You take two and keep them. How likely are two reds?

The first chance is 5 red out of 8:
5/8
Now 4 red are left among 7 marbles:
4/7
Multiply:
5/8 × 4/7 = 20/56 = 5/14
With putting back it would be 5/8 × 5/8 = 25/64, a little more.

Next, red and then blue, keeping both. That is 5/8 × 3/7 = 15/56. With putting back it is 15/64. Here keeping makes it more likely, because a red one is gone.

What about one of each, in any order? Red then blue works, and so does blue then red. Each has 15/56. Add them: 15/28.

Check your answer. A chance is never above 1. The chance of both is never larger than the chance of either one alone.

Each time, ask one question. Is the bag for the second draw the same as for the first?
