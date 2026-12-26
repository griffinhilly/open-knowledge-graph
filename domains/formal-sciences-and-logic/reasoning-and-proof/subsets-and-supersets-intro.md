---
id: subsets-and-supersets-intro
title: Subsets and Supersets
domain: formal-sciences-and-logic
course: reasoning-and-proof
prerequisites:
  - id: set-notation-basics
    type: hard
  - id: all-some-none
    type: soft
builds-toward:
  - union-and-intersection-intro
  - complement-of-a-set-intro
  - set-operations-and-venn-diagrams
  - subset-proper-subset-relations
  - subset-and-proper-subsets
tags: [subsets, supersets, containment, set-theory]
stage: abstract-reasoning
status: validated
---

# Subsets and Supersets

## Core Idea
A is a subset of B, written A ⊆ B, if every element of A is also in B.
For example, {1, 2} ⊆ {1, 2, 3}, and then B is a superset of A: B ⊇ A.
Every set is a subset of itself, and ∅, the empty set, is a subset of every set.
A proper subset leaves out at least one element of B.
Many books write A ⊂ B for it, and some use ⊂ for any subset.

## How It's Best Learned
1. Write A = {1, 2} and B = {1, 2, 3, 4}. Go through A one element at a time. Is each one in B?
2. Change A to {1, 7}. Which element breaks it?
3. Draw one closed curve inside the other.
4. Now use words: squares, rectangles and four-sided figures.
5. Test with ∅. Is there an element in it that is not in B? No, so ∅ ⊆ B.
6. Write all the subsets of {a, b}. There are four.

If you are stuck, say “every ... is also ...” aloud.

## Common Misconceptions
- “3 ⊆ {1, 2, 3}.” Here 3 is an element: 3 ∈ {1, 2, 3}. The set {3} is a subset.
- “∅ is no subset, there is nothing in it.” Then nothing can be missing.
- “A smaller set is a subset.” The set {9} is smaller than {1, 2}, but 9 is not in it.
- “A set is no subset of itself.” No element is missing, so A ⊆ A.
- “They share an element, so one is a subset.” Every element must be there.

## Questions

```yaml
- question: "Which one is true?"
  type: multiple-choice
  options:
    - "{1, 2} ⊆ {1, 3, 5}"
    - "{2, 4} ⊆ {2, 3, 4}"
    - "5 ⊆ {1, 2, 3, 4, 5}"
    - "{1, 2, 3} ⊆ {1, 2}"
  answer: 1
  explanation: "Both 2 and 4 are in the larger set. In {1, 3, 5} the number 2 is missing. The number 5 is an element, so write 5 ∈ or {5} ⊆. The set {1, 2} lacks the 3."

- question: "The empty set is a subset of every set."
  type: true-false
  answer: true
  explanation: "To show the opposite, you would need an element of ∅ that is missing in the other set. The empty set has no elements, so there is none."

- question: "Is {1, 2, 3} a proper subset of {1, 2, 3}? Explain why or why not."
  type: short-answer
  answer: "No. The two sets are equal. Every set is a subset of itself, but a proper subset must leave out at least one element. Here nothing is left out."
  explanation: "A subset may be equal to the set, but a proper subset may not. It is like numbers: 3 ≤ 3 is true, and 3 < 3 is false."
```

## Explainer

Every square is a rectangle. So the set of all squares lies inside the set of all rectangles.

A **set** is a collection of things, called its **elements**. You write them in braces, such as {1, 2, 3}. A set A is a **subset** of B if every element of A is also in B. You write A ⊆ B. To test it, go through A one element at a time.

Two signs are easy to mix up. The sign ∈ says that a thing is an element of a set. The sign ⊆ stands between two sets. So 3 ∈ {1, 2, 3} and {3} ⊆ {1, 2, 3}.

Here is a worked example. Let A = {2, 4, 7} and B = {1, 2, 3, 4, 5, 6}. Is A ⊆ B?

Go through A:
2 is in B
4 is in B
7 is not in B
One missing element is enough. So A is not a subset of B.

Now take the 7 away. Then {2, 4} ⊆ B. It is also a **proper subset**, because B has more elements than these two.

There are two special cases. Every set is a subset of itself, so A ⊆ A. The empty set ∅ is a subset of every set. It is like a test with no questions: no answer can be wrong.

The signs work a bit like ≤ and < with numbers. A subset may be equal to the set, but a proper subset may not. Books differ in how they use ⊂, so check what yours means.

Seen from B, the same link has another name. B is a **superset** of A, written B ⊇ A.

Finally, if A ⊆ B and B ⊆ A, then neither has anything extra. So A = B.
