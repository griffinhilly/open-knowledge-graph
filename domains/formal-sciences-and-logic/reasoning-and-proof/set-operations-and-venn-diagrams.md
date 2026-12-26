---
id: set-operations-and-venn-diagrams
title: Set Operations and Venn Diagrams (Formal)
domain: formal-sciences-and-logic
course: reasoning-and-proof
prerequisites:
  - id: union-and-intersection-intro
    type: hard
  - id: complement-of-a-set-intro
    type: hard
  - id: subsets-and-supersets-intro
    type: hard
  - id: venn-diagrams-logic
    type: soft
builds-toward:
  - set-operations-union-intersection-complement
  - boolean-algebras-of-sets
  - power-set-and-boolean-operations
tags: [set-operations, venn-diagrams, formal-sets, de-morgans-laws]
stage: abstract-reasoning
status: validated
---

# Set Operations and Venn Diagrams (Formal)

## Core Idea
Two circles in a frame cut it into four regions: only A, only B, both, and neither. Every thing in the frame lies in just one of them. With ∪ (or), ∩ (and) and ' (not) you can name regions. Two expressions are always equal if they pick the same regions. So a drawing can show you a law.

## How It's Best Learned
1. Draw a frame for U with two circles that overlap. Write 1 to 12 into it. Let A be the even numbers and B the multiples of 3.
2. Check: 6 and 12 lie in the overlap. The numbers 1, 5, 7 and 11 lie outside both circles.
3. Shade (A ∪ B)': everything outside both circles.
4. In a second drawing, shade A' with lines one way. Shade B' with lines the other way.
5. Where the lines cross is A' ∩ B'. It is the same region, so (A ∪ B)' = A' ∩ B'.
6. Now draw three circles and find all eight regions.

Stuck? Take one thing and ask three times: in A? In B? In C?

## Common Misconceptions
- “If nothing is in both, I draw the circles apart.” Do that only when you know nothing can be in both. An empty overlap does no harm.
- “What lies outside the circles does not count.” It is a region too, called A' ∩ B'.
- “(A ∪ B)' is A' ∪ B'.” When “not” goes into the parentheses, “or” turns into “and.”
- “It worked for my sets, so it is a law.” One example is not enough. All the regions must agree.

## Questions

```yaml
- question: "Two circles A and B overlap in a frame U. How many regions are there?"
  type: multiple-choice
  options:
    - "2"
    - "3"
    - "4"
    - "5"
  answer: 2
  explanation: "There are only A, only B, both, and neither. People often forget the last one. It lies in the frame, outside both circles."

- question: "For all sets, (A ∪ B)' = A' ∪ B'."
  type: true-false
  answer: false
  explanation: "Take a thing that is only in A. It is in A ∪ B, so the left side does not hold it. But it is in B', so the right side does. The true law is (A ∪ B)' = A' ∩ B'."

- question: "Show that A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C), without a picture."
  type: short-answer
  answer: "Let x be in the left side. Then x is in A, and x is in B or in C. So x is in A and B, or x is in A and C. That is the right side. Now let x be in the right side. Then x is in A and B, or in A and C. Both times x is in A, and it is in B or C. That is the left side."
  explanation: "You need two ways. The first shows that the left side lies inside the right one. The second shows the reverse. Only both together show that they are equal."
```

## Explainer

A school asks 30 pupils about pets and music. Of them, 18 have a pet, 12 play an instrument and 7 do both. How many do neither?

Draw a frame for the 30 pupils. Inside it, draw two circles that overlap. One is for pets and one is for instruments.

Begin in the middle. Write 7 in the overlap. Now find the rest:

- Only a pet: 18 - 7 = 11.
- Only an instrument: 12 - 7 = 5.
- Inside the circles: 11 + 7 + 5 = 23.
- Outside both: 30 - 23 = 7.

Check: 11 + 7 + 5 + 7 = 30.

Someone who adds 18 + 12 = 30 counts the seven in the middle twice. That person thinks nobody is left.

The four regions have names in signs. Let A be the pet circle and B the music circle. The sign ∩ means “and.” The mark ' means “not.” The regions are A ∩ B', A' ∩ B, A ∩ B and A' ∩ B'.

You can write “neither” in two ways: (A ∪ B)' or A' ∩ B'. Here ∪ means “or.” These two are always equal. That is one of De Morgan's laws, named after Augustus De Morgan, a mathematician of the 1800s.

The other law is (A ∩ B)' = A' ∪ B'. “Not both” is “not the one or not the other.”

The same laws hold for sentences with “and,” “or” and “not.” So logic and sets help each other.

Add a third circle and there are 8 regions. Each thing is in or out of each of the three circles, and 2 × 2 × 2 = 8.

A drawing with all the regions is as good as a check of every case. A drawing that misses a region can mislead you.
