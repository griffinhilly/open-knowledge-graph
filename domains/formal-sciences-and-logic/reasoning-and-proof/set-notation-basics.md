---
id: set-notation-basics
title: Set Notation Basics
domain: formal-sciences-and-logic
course: reasoning-and-proof
prerequisites:
  - id: sorting-by-attributes-logic
    type: soft
  - id: all-some-none
    type: soft
  - id: variables-in-logic
    type: soft
builds-toward:
  - subsets-and-supersets-intro
  - union-and-intersection-intro
  - complement-of-a-set-intro
  - set-membership-and-notation
  - set-fundamentals
tags: [sets, notation, membership, roster, set-builder]
stage: abstract-reasoning
status: validated
---

# Set Notation Basics

## Core Idea
A set is a collection, and what counts is only what is in it. You write it in braces: {1, 2, 3}. “3 ∈ {1, 2, 3}” says that 3 is in it, and “5 ∉ {1, 2, 3}” says that 5 is not. Order and repeats change nothing: {3, 1, 2} and {1, 1, 2, 3} are both {1, 2, 3}. You can also give a rule: {x | x is an even number and 0 < x < 10} is {2, 4, 6, 8}, where the bar means “such that”.

## How It's Best Learned
You can work alone or with any partner.

1. Write a set with 3 members. Write it again in another order. It is still the same set.
2. Read aloud “3 ∈ {1, 2, 3}” as “3 is in the set”.
3. Turn a rule into a list. Test the end numbers first: < keeps the end out, and ≤ lets it in.
4. Turn a list into a rule. Then look for a number that gets in and should not.
5. Write three descriptions that give the empty set, the set with no members.

If you are stuck, think of a guest list at a door. For each name the answer is in or out. A name twice on the list is still one guest.

## Common Misconceptions
- {a, b} and (a, b) are the same. No. In round brackets the order counts, and in braces it does not.
- {1, 1, 2} has three members. No, two. A repeat adds nothing.
- The empty set is nothing. No. It is a set with no members, like an empty box.
- {0} is empty. No. It has one member, the number 0.
- 2 and {2} are the same. No. One is a number, the other a set with one member.
- Every member fits my rule, so the rule is right. No. It must also keep everything else out.

## Questions

```yaml
- question: "Which is the set of all whole numbers x with 0 < x ≤ 5?"
  type: multiple-choice
  options:
    - "{0, 1, 2, 3, 4, 5}"
    - "{1, 2, 3, 4}"
    - "(1, 2, 3, 4, 5)"
    - "{1, 2, 3, 4, 5}"
  answer: 3
  explanation: "The sign < keeps the 0 out, and ≤ lets the 5 in. The version in round brackets is an ordered row, not a set."

- question: "{a, b, b, c} and {c, a, b} are the same set."
  type: true-false
  answer: true
  explanation: "Order and repeats do not count. Both have the members a, b and c and no others."

- question: "Somebody describes {3, 6, 9, 12} by the rule: x is a multiple of 3. What is wrong, and how do you mend it?"
  type: short-answer
  answer: "15 fits the rule too and is not in the set, and so do endlessly many others. Mended: x is a multiple of 3 and 0 < x < 15."
  explanation: "A rule must let in every member and nothing else. Other good repairs are x ≤ 12 with x > 0, or x = 3n for n = 1, 2, 3, 4."
```

## Explainer

A guest list hangs at the door. For each person there is one question: on the list or not? The order of the names does not matter. A name written twice still lets in one person.

A set works like that. The things in it are its members, also called elements. Braces show a set: {2, 3, 5, 7}.

The sign ∈ means “is in”: 5 ∈ {2, 3, 5, 7}. The sign ∉ means “is not in”: 4 ∉ {2, 3, 5, 7}.

So {7, 2, 5, 3} is the same set, and {2, 2, 3} is {2, 3}.

Long or endless sets need a rule: {x | x is an even number and x > 0}. Read it as “all x such that x is even and larger than 0”.

Here is one to work through. Write this set as a list:
{x | x is a multiple of 4 and 4 < x ≤ 20}

The multiples of 4 are 4, 8, 12, 16, 20, 24 and so on. Now test the ends. “4 < 4” is false, so 4 stays out. “20 ≤ 20” is true, so 20 is in. The set is {8, 12, 16, 20}.

Now go back the other way. Somebody describes the same set as “x is an even number and 7 < x < 21”. Every member fits. But 10 fits too, so the rule is too wide.

Test a rule in two ways. Does every member get in? Does anything else get in?

The empty set, {} or ∅, has no members. One example is the whole numbers between 4 and 5. {0} is not empty, since it holds the number 0.

A set needs a clear rule. “Large numbers” is not clear. “Numbers above 1,000” is clear.
