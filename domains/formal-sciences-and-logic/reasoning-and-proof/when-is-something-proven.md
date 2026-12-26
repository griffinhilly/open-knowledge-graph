---
id: when-is-something-proven
title: When Is Something "Proven"?
domain: formal-sciences-and-logic
course: reasoning-and-proof
prerequisites:
  - id: direct-proof-introduction
    type: hard
  - id: proof-by-contradiction-introduction
    type: hard
  - id: proof-by-exhaustion-intro
    type: soft
  - id: mathematical-induction-introduction
    type: soft
  - id: conjectures-and-testing
    type: hard
builds-toward:
  - proof-structure-and-terminology
  - deductive-reasoning-and-formal-proofs
tags: [proof, certainty, mathematical-truth, standards-of-proof]
stage: abstract-reasoning
status: validated
---

# When Is Something "Proven"?

## Core Idea
In daily life “proved” often means “very sure.” In mathematics it means more. A claim is proved when it follows from what is known, step by step, without a gap. Many cases that fit are good evidence, but not a proof for all cases. A court and a science have their own standards, made for other questions.

## How It's Best Learned
1. Take the claim “Every multiple of 4 is even.”
2. Write down evidence: 4, 8, 12 and 16 are even.
3. Write down a proof: n = 4k = 2 × 2k, so n is twice a whole number.
4. Beside each line, write what gives you the right to it: definition, arithmetic, definition.
5. Ask of both: which numbers does it speak about? The evidence speaks of four. The proof speaks of all.
6. Look for a sentence in the news with “proved” or “shown.” What was meant?

Stuck? Point at the line and ask: is it given? Is it a definition? Does it follow, and from what? If none fits, you have found a gap.

## Common Misconceptions
- “A million examples are a proof.” George Pólya’s conjecture, a guess from 1919, holds for a very long time. It first fails at 906,150,257.
- “A proof can be upset by a new discovery.” A sound one cannot. But a mistake can turn up in what was taken for a proof.
- “What is not proved is false.” It is open. Goldbach’s conjecture of 1742 is open to this day.
- “Without a proof one knows nothing.” You see whether it is raining by looking. For questions about the world, you need good evidence.
- “It stands in a book, so it is proved.” Look for the reasons, not at the cover.

## Questions

```yaml
- question: "What proves that all multiples of 4 are even?"
  type: multiple-choice
  options:
    - "The first million multiples of 4 were checked by a computer."
    - "Nearly all of the people who know about numbers say so."
    - "Each one has the form 4k, and 4k is twice 2k."
    - "Nobody has ever found a multiple of 4 that is odd."
  answer: 2
  explanation: "The form 4k speaks about every multiple of 4 at once. A million checked numbers leave all the others open. What people say, or have not found, is no proof either."

- question: "A theorem was soundly proved 200 years ago. A discovery of today can make it false."
  type: true-false
  answer: false
  explanation: "It follows from its starting points, and nothing new changes that. Sometimes somebody finds a mistake in a proof. Alfred Kempe’s proof of 1879 about coloring maps stood for eleven years. Then it turned out that it was never a sound proof."

- question: "Goldbach’s conjecture says: every even number above 2 is the sum of two primes. It has been checked up to 4 × 10^18. Why is it not proved?"
  type: short-answer
  answer: "There are endlessly many even numbers, and only those up to a limit were checked. A larger one could be the exception. A proof would have to give a reason that holds for all of them."
  explanation: "Checking gives good evidence, and it could have found a counterexample. A proof is something else: a chain of reasons without a gap."
```

## Explainer

In 1919 the mathematician George Pólya made a guess. It was about how numbers split into primes. People tested it, and it held and held. The first number for which it fails is 906,150,257. Anyone who had stopped at 900 million would have been sure, and wrong.

So what does it take to be certain about all numbers? You need a reason that speaks of all of them at once.

Here is an example. The claim is that every multiple of 4 is even.

1. Let n be a multiple of 4. This is given.
2. Then n = 4k for some whole number k. That is the definition.
3. 4k = 2 × 2k. That is arithmetic.
4. So n is even. “Even” is defined as twice a whole number.

Each line has its right to stand there, so there is no gap. That is a proof.

A proof has to start somewhere. The starting points that people agree on are called axioms. One example: through two points there is just one straight line.

Other fields ask in other ways. A criminal court wants proof beyond reasonable doubt. A science tests its claims by observation and stays ready to change them. These are good standards for questions about the world, where nothing follows from definitions alone.

Does a proof last forever? A sound one does. But people make mistakes. In 1879 Alfred Kempe published a proof that four colors are enough for any flat map. Only in 1890 did Percy Heawood show that it had a hole. The claim itself was proved in 1976, with the help of a computer.

Some claims are still open. Goldbach’s conjecture has been checked up to 4 × 10^18, and nobody has a proof.

In 1931 Kurt Gödel found a surprising limit. Today it is put like this. Take any system of rules whose proofs a computer could check. Suppose it has no contradiction and can do enough arithmetic. Then some statements about numbers can be neither proved nor disproved by its rules.
