---
id: set-membership-and-notation
title: Set Membership and Notation
domain: formal-sciences-and-logic
course: set-theory
prerequisites:
- id: set-notation-basics
  type: hard
- id: venn-diagrams-logic
  type: soft
builds-toward:
- subset-proper-subset-relations
- set-equality-and-extensionality
- cartesian-product-and-ordered-pairs
tags:
- notation
- foundational
- membership
stage: formal-systems
status: validated
---

# Set Membership and Notation

## Core Idea
Sets are collections of distinct objects where membership (∈) denotes an element belongs and non-membership (∉) denotes it does not. You can write a set as a list, {a, b, c} (roster form), or by a rule, {x | P(x)} (set-builder form), read “all x such that P(x) holds”. Order and repetition in the list make no difference. A set may itself be an element of another set. So keep two questions apart: is x listed in A (x ∈ A), or are all elements of x in A (x ⊆ A)?

## How It's Best Learned
Write {2, 4, 6, 8} as a rule, and write {x | x is an integer and x² < 10} as a list. Test the border numbers of each rule.

Then take A = {1, {2, 3}} and count its elements. There are two. For each of 1, 2, {2, 3} and {1}, decide whether it is in A (∈), is a subset of A (⊆), both or neither. You should find that 1 ∈ A, that 2 is neither, that {2, 3} ∈ A and that {1} ⊆ A.

Note that braces hold the elements themselves. {vowels} is a set with one element, a word. For the vowels write {a, e, i, o, u} or {x | x is a vowel}.

If you are stuck, use envelopes for sets. An empty envelope is ∅, the set with no elements.

## Common Misconceptions
- “{3, 5} and (3, 5) are the same.” {3, 5} is a set. (3, 5) is an ordered pair or an open interval, and the text must tell which.
- “{1, 1, 2} differs from {1, 2}.” They have the same elements, so they are the same set. Order does not count either.
- “2 ⊆ {1, 2} and 2 ∈ {1, 2} say the same.” 2 is an element. The subset is {2}.
- “∅ and {∅} are the same.” ∅ has no element, and {∅} has one.
- “ℕ starts at 1”, or “ℕ starts at 0”. Books differ, so look at the definition.

## Questions

```yaml
- question: "Which of the following sets is equal to {3, 1, 2, 1}?"
  type: multiple-choice
  options:
    - "{1, 2, 3}"
    - "{1, {2}, 3}"
    - "{(3, 1), (2, 1)}"
    - "None: a set may not repeat an element"
  answer: 0
  explanation: "The list {3, 1, 2, 1} names the elements 1, 2 and 3; naming 1 twice changes nothing. {1, {2}, 3} has the set {2} as an element in place of the number 2. {(3, 1), (2, 1)} has two ordered pairs as elements. A repeated entry is allowed in writing; it simply does not count twice."

- question: "The notation (3, 5) and the notation {3, 5} represent the same mathematical object."
  type: true-false
  answer: false
  explanation: "(3,5) is an ordered pair (or an open interval on the real line), where position matters. {3,5} is a set, where order does not matter and {3,5} = {5,3}. These are distinct mathematical objects with different definitions and uses."

- question: "Write the set {2, 4, 6, 8, 10} in set-builder notation in two different ways."
  type: short-answer
  answer: "For example {x ∈ ℤ | x is even and 1 ≤ x ≤ 10} and {2n | n ∈ ℤ and 1 ≤ n ≤ 5}."
  explanation: "Any rule with exactly these five elements is right. Check the borders: 0 must stay out and 10 must be in. Without x ∈ ℤ, the reader has to guess where x comes from."

- question: "Let A = {1, {1, 2}, 3}. Which statement is true?"
  type: multiple-choice
  options:
    - "2 ∈ A"
    - "{1, 2} ⊆ A"
    - "{1, 2} ∈ A"
    - "A has four elements"
  answer: 2
  explanation: "The items of A are 1, {1, 2} and 3, so A has three elements and {1, 2} is one of them. The number 2 is not an item of A; it is an element of an element. For {1, 2} ⊆ A the number 2 would have to be an item."

- question: "For every set A, ∅ ∈ A."
  type: true-false
  answer: false
  explanation: "∅ is a subset of every set, but an element only of those that list it. {1, 2} has the elements 1 and 2 and nothing else, so ∅ is not an element of it. {∅, 1} is a set for which ∅ ∈ A holds."
```

## Explainer

A set is simply a collection of distinct objects — called its elements or members — treated as a single mathematical entity. The symbol ∈ encodes membership: writing 3 ∈ {1, 2, 3} asserts that 3 is an element of the set, while 5 ∉ {1, 2, 3} asserts it is not. The empty set ∅ = {} is the unique set with no elements at all; it is a legitimate set, not nothing.

Two features distinguish sets from lists or sequences. First, repetition is ignored: {1, 1, 2} and {1, 2} are the same set because a set either contains an element or it does not — there is no notion of multiplicity. Second, order is ignored: {1, 2, 3} and {3, 1, 2} are the same set. These two rules follow from the axiom of extensionality: two sets are equal if and only if they have exactly the same members, regardless of how they are written.

Sets can be described in two main ways. Roster form lists the elements explicitly: {2, 4, 6, 8}. Set-builder notation describes them by a property: {x | x is a positive even integer less than 10}. The vertical bar reads as "such that." Set-builder notation is indispensable when a set is too large to list (e.g., {x | x is a prime number}) or is defined by a condition rather than an enumeration.

Watch the brackets. {3, 5} is a set, and {3, 5} = {5, 3}. (3, 5) can be an ordered pair, and then (3, 5) ≠ (5, 3). The same (3, 5) can also mean an open interval, all real numbers between 3 and 5. Only the text around it tells you which.

**A worked example.** Let A = {1, {2, 3}, ∅}. Go through the items between the outer braces: 1, then {2, 3}, then ∅. So A has three elements. Is 2 ∈ A? No: 2 is an element of an element. Is {2, 3} ∈ A? Yes, it is the second item. Is {2, 3} ⊆ A? For that, 2 and 3 themselves would have to be items of A. They are not, so no. Is {1} ⊆ A? Yes, because 1 is an item. Is ∅ ∈ A? Yes, it is listed. Is ∅ ⊆ A? Yes, and this holds for every set, because ∅ has no element that could be missing.

In formal set theory, numbers, ordered pairs and functions are all built from sets and the relation ∈. That is one way to found mathematics; there are others, such as type theory. **Where to be careful:** symbols are customs. Some books let ℕ begin with 0, others with 1. Some write a colon in place of the bar. And a rule needs a stock to draw from: {x | x² = 2} has two elements among the real numbers and none among the fractions, so write {x ∈ ℝ | x² = 2}.
