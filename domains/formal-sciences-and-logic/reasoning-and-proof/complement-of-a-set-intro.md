---
id: complement-of-a-set-intro
title: Complement of a Set
domain: formal-sciences-and-logic
course: reasoning-and-proof
prerequisites:
  - id: set-notation-basics
    type: hard
  - id: union-and-intersection-intro
    type: hard
builds-toward:
  - set-operations-and-venn-diagrams
  - set-operations-union-intersection-complement
  - de-morgans-laws
tags: [complement, set-operations, universal-set, logic]
stage: abstract-reasoning
status: validated
---

# Complement of a Set

## Core Idea
The **universal set**, U, holds everything we are talking about. Let A be a part of it. The **complement** of A is the rest: everything in U that is not in A. You write it A' or Aᶜ. If U = {1, 2, 3, 4, 5, 6} and A = {2, 4, 6}, then A' = {1, 3, 5}. If U changes, the complement changes too.

## How It's Best Learned
1. Write U = {1, 2, 3, 4, 5, 6, 7, 8} and A = {1, 2, 3}. U is the set of everything we are talking about.
2. Strike out in U what is in A. What is left is A', the complement.
3. Count. A and A' together must have as many members as U.
4. Now take the complement of A'. What do you get?
5. Make U larger, up to 10. What has changed?
6. Do it with words. U is the days of the week, and A is the days with an n in their name.

If you are stuck, ask of each thing in U, “In A, yes or no?” Then gather the noes.

## Common Misconceptions
- “The complement is everything else in the world.” Only what is in U.
- “The opposite of older than 10 is younger than 10.” What about somebody who is just 10? It is 10 or younger.
- “Not all came means none came.” It means that at least one was missing.
- “A' depends only on A.” With another U it is another set.
- “Not in A or B means not in A or not in B.” Whoever is outside both is not in A and not in B.

## Questions

```yaml
- question: "If U = {a, b, c, d, e} and A = {a, c, e}, what is Aᶜ?"
  type: multiple-choice
  options:
    - "{a, c, e}"
    - "{b, d}"
    - "{a, b, c, d, e}"
    - "{}"
  answer: 1
  explanation: "Aᶜ contains all elements of U that are NOT in A. U has {a, b, c, d, e} and A has {a, c, e}, so the elements not in A are b and d. Therefore Aᶜ = {b, d}. {a, c, e} is A itself, and {a, b, c, d, e} is U. The empty set {} would mean that every member of U is in A."

- question: "A set A and its complement never share a member."
  type: true-false
  answer: true
  explanation: "The complement holds just those members of U that are not in A. Nothing can be in A and not in A at once."

- question: "Explain why the complement of a set depends on the universal set, using an example."
  type: short-answer
  answer: "Let A = {2, 4}. If U = {1, 2, 3, 4, 5}, then Aᶜ = {1, 3, 5}. But if U = {2, 4, 6, 8}, then Aᶜ = {6, 8}. The complement changes because it contains everything in U that is not in A, and U was not the same in the two cases."
  explanation: "The rest of a set depends on what the whole is. So always say first what U is."
```

## Explainer

Ada asks, “Who is not on the list?” Ben says, “My grandmother, the king of Sweden and a whale.” That is true and no help. Ada meant: who of our group is not on the list?

So before you ask for the rest, you must say what the whole is. A **set** is a collection of things. The whole is called the **universal set**, U. The rest of a set A inside U is the **complement** of A. It is written A' or Aᶜ.

Here is an example.

1. U is the whole numbers from 1 to 10.
2. A is the prime numbers in it: {2, 3, 5, 7}. A prime is above 1 and divides only by 1 and itself.
3. Go through U and strike them out.
4. What is left is A' = {1, 4, 6, 8, 9, 10}.
5. Check: 4 + 6 = 10. Nothing is in both, and nothing is missing.
6. Watch one trap: 1 is not prime, so it belongs to A'.

Three things always hold. A and A' share nothing. Together they make U. The complement of the complement is A again.

What is this good for? Sometimes the rest is easier to count. How many numbers from 1 to 100 do not end in 7? Ten do end in 7: 7, 17, 27 and so on up to 97. So the answer is 100 - 10 = 90.

In words, watch the border. The rest of “at least 3” is “2 or fewer.” The rest of “all are here” is “at least one is missing,” not “nobody is here.”

It works with two sets too. Whoever is not in “A or B” is not in A and not in B. Whoever is not in “A and B” is missing from at least one of them. These two rules carry the name of Augustus De Morgan.
