---
id: set-theory-basics
title: Set Theory Basics
domain: mathematics
course: methods-of-proof
prerequisites: []
builds-toward:
- set-operations
- cartesian-product
tags:
- sets
- foundations
stage: formal-systems
status: validated
---

# Set Theory Basics

## Core Idea
A set is a collection of distinct elements. For everything you can name, it must be settled whether it belongs (∈) or not. Two sets are equal when they have the same elements. A ⊆ B, “A is a subset of B”, means that every element of A is also in B. A set can be finite or infinite, and it can be given by a list or by a rule.

## How It's Best Learned
Write sets in both roster and set-builder form and convert in each direction, for example {x | x is a positive odd integer less than 10} = {1, 3, 5, 7, 9}. Then list every subset of {a, b, c}, including ∅ and the set itself, and check that there are eight. Mark which of them are proper subsets. If a subset is missing, decide for each of a, b and c in turn: in or out?

## Common Misconceptions
- Listing order matters, so {1, 2} and {2, 1} are different sets. (Sets are unordered; both contain exactly the elements 1 and 2, so they are equal.)
- A set is not a subset of itself. (Every set A satisfies A ⊆ A. This page writes ⊂ for a proper subset, which excludes A = B. Many books use ⊂ just like ⊆, so look at their definition; ⊊ always means “proper”.)
- The elements of a set have to be the same kind of object. (A set can mix numbers, letters and other sets, as in {1, a, {2}}.)

## Questions

```yaml
- question: "A = {1, 2, 3} and B = {3, 1, 2}. Which of the following is true?"
  type: multiple-choice
  options:
    - "A ≠ B, because the elements stand in a different order"
    - "A = B, because both sets have the same elements"
    - "A is a proper subset of B, because A comes first"
    - "A ≠ B, because the two lists begin differently"
  answer: 1
  explanation: "Equality of sets depends only on the elements. Both sets contain 1, 2 and 3 and nothing else. Order matters in ordered pairs and lists, not in sets. A proper subset would need an element of B that A lacks."

- question: "The set {1, 2, 2, 3} contains four elements, since the number 2 appears twice."
  type: true-false
  answer: false
  explanation: "By definition, a set contains only distinct elements. Repetitions are ignored — {1, 2, 2, 3} is identical to {1, 2, 3}, a three-element set. This is one of the key differences between sets and multisets (bags), which do allow duplicate elements."

- question: "On this page, what is the difference between A ⊆ B and A ⊂ B, and why should you check this in every book?"
  type: short-answer
  answer: "A ⊆ B means that every element of A is in B; A = B is allowed. A ⊂ B means here that, in addition, B has an element that A lacks. Some books use ⊂ for any subset, so the same line can mean something else there."
  explanation: "On this page ⊆ and ⊂ behave like ≤ and <. Every set satisfies A ⊆ A, and no set is a proper subset of itself. The symbol ⊊ avoids the doubt."

- question: "A has 5 elements and B is a proper subset of A. How many different sets can B be?"
  type: multiple-choice
  options:
    - "10"
    - "25"
    - "31"
    - "32"
  answer: 2
  explanation: "Each of the five elements is in or out, which gives 2 · 2 · 2 · 2 · 2 = 32 subsets. A itself is not proper, so 31 remain. The empty set counts. 10 is the number of two-element subsets, and 25 is 5 · 5."

- question: "Which is a proof that every multiple of 6 is a multiple of 3?"
  type: multiple-choice
  options:
    - "12, 18 and 24 are multiples of both 6 and 3"
    - "Every multiple of 3 is x = 3k, so 6 divides 2x"
    - "If x = 6k, then x = 3 · (2k), and 2k is an integer"
    - "6 is larger than 3, so it has the larger multiples"
  answer: 2
  explanation: "A subset proof starts with any element of the first set. The three examples show three cases only. The line with x = 3k starts from the wrong set. Size says nothing about divisibility: 5 is larger than 3, too."
```

## Explainer

A set is one of the most primitive ideas in mathematics: it is simply a collection of distinct objects, called elements, treated as a single thing. The elements can be anything — numbers, letters, people, other sets. What matters is only whether something is in the collection or not. We write this with curly braces: {2, 4, 6} is the set containing 2, 4, and 6. The symbol ∈ means "is an element of," so 4 ∈ {2, 4, 6} is true, while 5 ∈ {2, 4, 6} is false. Its negation, ∉, means "is not an element of."

Two features of sets are worth internalizing early. First, sets are unordered: {1, 2, 3} and {3, 1, 2} are the same set, because they contain exactly the same elements. Second, sets have no duplicates: if you write {1, 2, 2, 3}, the extra 2 is ignored — the set is just {1, 2, 3}. Both properties follow from the fact that membership is a yes-or-no question: either an element belongs to the set or it does not, and listing it twice does not change that answer.

Sets can be described in two ways. Roster notation lists the elements explicitly: {2, 4, 6, 8}. Set-builder notation describes them by a rule: {x | x is an even positive integer less than 10}, read "the set of all x such that x is an even positive integer less than 10." Set-builder notation is essential for infinite sets, which cannot be listed in full.

Containment between sets is captured by the subset relation. We say A ⊆ B (A is a subset of B) if every element of A also belongs to B. The empty set ∅ — the set with no elements — is a subset of every set, because there are no elements in it that could fail to be in B. A proper subset requires in addition that A ≠ B: B has at least one element that A lacks. This page writes A ⊂ B for it. Other books write ⊊ and use ⊂ for any subset, so check the definition.

**A worked example.** Let A = {x | x is an integer and x² < 5} and B = {−2, −1, 0, 1, 2}. Are they equal? Take the two directions one at a time. A ⊆ B: let x be any element of A. From x² < 5 it follows that x is between −3 and 3, because 3² = 9 is already too large. So x is one of −2, −1, 0, 1, 2, and x is in B. B ⊆ A: the squares are 4, 1, 0, 1, 4, all below 5, so each element of B is in A. Both directions hold, so A = B. If you had listed only 0, 1 and 2, the second direction would have failed at −1.

**Where the idea stops.** “A collection given by a rule” is good enough for daily work, but not every rule gives a set. Try “the set R of all sets that are not elements of themselves”. If R is in R, it must not be; if it is not, it must be. This is Russell's paradox. Modern set theory avoids it by stating exactly which rules may form a set.
