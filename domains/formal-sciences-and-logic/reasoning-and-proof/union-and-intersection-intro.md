---
id: union-and-intersection-intro
title: Union and Intersection
domain: formal-sciences-and-logic
course: reasoning-and-proof
prerequisites:
  - id: set-notation-basics
    type: hard
  - id: subsets-and-supersets-intro
    type: hard
  - id: venn-diagrams-logic
    type: soft
builds-toward:
  - complement-of-a-set-intro
  - set-operations-and-venn-diagrams
  - set-operations-union-intersection-complement
tags: [union, intersection, set-operations, logic]
stage: abstract-reasoning
status: validated
---

# Union and Intersection

## Core Idea
Two groups can overlap: some children sing, some dance and some do both. The **union** A ∪ B holds everybody who is in A, in B or in both. The **intersection** A ∩ B holds only those who are in both. If two sets share nothing, the intersection is empty, and the sets are called **disjoint**.

## How It's Best Learned
1. Write A = {1, 2, 3, 4} and B = {3, 4, 5, 6}. A set is a collection of things.
2. Underline what is in both. That is the intersection, A ∩ B = {3, 4}.
3. Write everything down once. That is the union, A ∪ B = {1, 2, 3, 4, 5, 6}.
4. Draw two circles that overlap and write the numbers in, the shared ones first.
5. Count. 4 and 4 is 8, but the union has 6. Which two were counted twice?
6. Do the same with words: months with an r and months with 30 days.

If you are stuck, go through one item at a time and ask, “In A? In B?”

## Common Misconceptions
- “The union is as large as A and B together.” Only if they share nothing. Otherwise the shared ones have been counted twice.
- “In the union a shared element stands twice.” A set lists each thing once.
- “A or B means: not both.” For the union, both is welcome.
- “∪ and ∩ mean the same, only turned over.” ∪ collects, ∩ keeps what is shared. Union begins with U.
- “An empty intersection means that both sets are empty.” {1, 2} and {3, 4} only have nothing in common.

## Questions

```yaml
- question: "A = {1, 2, 3} and B = {2, 3, 4, 5}. What is A ∩ B?"
  type: multiple-choice
  options:
    - "{1, 2, 3, 4, 5}"
    - "{2, 3}"
    - "{1, 4, 5}"
    - "{1}"
  answer: 1
  explanation: "2 and 3 are in both. All five numbers make the union. {1, 4, 5} are those in only one of the two, and 1 is only in A."

- question: "If A and B have no member in common, then A ∪ B is empty."
  type: true-false
  answer: false
  explanation: "It is A ∩ B that is empty then. A = {1, 2} and B = {3, 4} have no member in common, and A ∪ B = {1, 2, 3, 4}. The union is empty only if A and B are both empty."

- question: "A class has 30 students. 18 play basketball, 14 play soccer, and 7 play both. How many play at least one sport? Explain using union and intersection."
  type: short-answer
  answer: "Let B = basketball players, S = soccer players. In the union are 18 + 14 - 7 = 25, since the 7 in the intersection were counted twice. So 25 students play at least one sport."
  explanation: "The union B ∪ S represents students who play basketball OR soccer (or both). Simply adding 18 + 14 = 32 overcounts the 7 students who play both, because they are counted once with basketball and once with soccer. Take the 7 away once, and each player counts once."
```

## Explainer

In a club, 18 play basketball and 14 play soccer. How many people is that? 32? Wait: 7 play both.

A **set** is a collection of things. Here there are two sets and three questions. Who is in at least one? Who is in both? Who is in only one?

The **union**, written ∪, collects all who are in at least one: basketball, soccer or both. The **intersection**, written ∩, keeps only those who are in both.

Work through the count.

1. Draw two circles that overlap.
2. Write the 7 in the middle first.
3. Basketball only: 18 - 7 = 11.
4. Soccer only: 14 - 7 = 7.
5. Add the three regions: 11 + 7 + 7 = 25.
6. Check the short way. 18 + 14 = 32, but the 7 in the middle were counted twice. Take 7 away, and you get 25.

As a rule, count A and add B. Then take away the number in the intersection. That gives the number in the union.

Now try it with lists. A = {1, 2, 3} and B = {3, 4, 5}. Then A ∪ B = {1, 2, 3, 4, 5}, and the 3 stands there only once. A ∩ B = {3}.

The little words matter. ∪ goes with “or,” and ∩ goes with “and.” The “or” here lets in both. When a waiter asks “soup or salad?” only one is meant. So if you write a rule for others, write “at least one” or “exactly one.”

Two cases are special. If the sets have nothing in common, the intersection is the **empty set**, written ∅, and the sets are called disjoint. If one set lies inside the other, the union is the larger one and the intersection is the smaller one.
