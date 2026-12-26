---
id: mathematical-induction-introduction
title: Introduction to Mathematical Induction
domain: formal-sciences-and-logic
course: reasoning-and-proof
prerequisites:
- id: direct-proof-introduction
  type: hard
- id: deductive-vs-inductive-reasoning
  type: hard
- id: conjectures-and-testing
  type: soft
- id: number-patterns-logic
  type: soft
- id: pigeonhole-principle-introduction
  type: soft
builds-toward:
- when-is-something-proven
- mathematical-induction
- mathematical-induction
- weak-induction
tags:
- induction
- proof
- natural-numbers
- recursion
stage: abstract-reasoning
status: validated
---
# Introduction to Mathematical Induction

## Core Idea
How can you prove a claim for all whole numbers without going on forever? Mathematical induction needs two things. The base case shows that the claim holds for the first number. The step shows that if it holds for any number k, it holds for k + 1. Then it passes from 1 to 2, from 2 to 3, and on to every number.

## How It's Best Learned
1. Take the claim “1 + 3 + 5 + ... (n odd numbers) = n × n.” Try n = 1, 2, 3 and 4.
2. Base case: for n = 1 it says 1 = 1.
3. Step: suppose the first k odd numbers add up to k × k.
4. The next odd number is 2k + 1. Add it: k × k + 2k + 1 = (k + 1) × (k + 1).
5. So the claim holds for k + 1 as well.
6. Write the end: it holds for 1 and passes from each number to the next, so for all.
7. Draw it with dots. Each odd number lies like a corner around the square before it.

Stuck in the step? Write the claim for k + 1 at the bottom of the sheet. Work toward it.

## Common Misconceptions
- “Induction means to guess from examples.” The name misleads. Mathematical induction is a strict proof.
- “The base case is so easy that I leave it out.” Then nothing starts. The step for “n + 1 = n” is sound, and yet the claim is false.
- “I suppose what I want to prove.” You suppose it for one number k and show that it then holds for the next. That is something else.
- “The step works for large k, so it works.” It must work each time. After one gap, everything stays unproved.

## Questions

```yaml
- question: "In a proof by induction for all n from 1 on, what does the step show?"
  type: multiple-choice
  options:
    - "The claim holds for the number 1."
    - "The claim holds for all numbers n."
    - "If the claim holds for k, it holds for k + 1."
    - "The claim holds for one certain number k that was tried."
  answer: 2
  explanation: "The step is an “if ..., then ...” sentence. It does not say that the claim holds for k. Only together with the base case does the claim follow for all n."

- question: "If the step from k to k + 1 is sound, the claim is proved, even without a base case."
  type: true-false
  answer: false
  explanation: "Take “every number is larger than 1,000.” If k is larger than 1,000, so is k + 1, so the step is sound. But 1 is not larger than 1,000, and the claim is false."

- question: "Prove by induction: 1 + 3 + 5 + ... + (2n - 1) = n × n for all n from 1 on."
  type: short-answer
  answer: "Base case: for n = 1 left and right are 1. Step: suppose 1 + 3 + ... + (2k - 1) = k × k. The next odd number is 2k + 1. Add it on both sides: k × k + 2k + 1 = (k + 1) × (k + 1). So the claim holds for k + 1 as well. So it holds for all n from 1 on."
  explanation: "Test the step with k = 3: 1 + 3 + 5 = 9, then 9 + 7 = 16 = 4 × 4."
```

## Explainer

Look at this claim: 1 + 2 + 3 + ... + n = n(n + 1) ÷ 2. For n = 4 you get 1 + 2 + 3 + 4 = 10, and 4 × 5 ÷ 2 = 10. It fits as often as you try. But does it always fit?

Think of a row of dominoes. Two things make all of them fall. The first one is pushed. Each one knocks down the next. Mathematical induction works the same way.

The first push is the base case. For n = 1 the left side is 1. The right side is 1 × 2 ÷ 2 = 1. It fits.

Now comes the step. Suppose the claim is right for some number k:

1 + 2 + ... + k = k(k + 1) ÷ 2

Add the next number, k + 1, to both sides. The right side becomes:

k(k + 1) ÷ 2 + 2(k + 1) ÷ 2 = (k + 1)(k + 2) ÷ 2

That is the same formula with k + 1 in place of n. So the claim passes from 1 to 2, from 2 to 3, and on to every number.

Notice that you did not suppose it for all numbers. You supposed it for one k, to see what follows.

Now here is a trap. The claim is “All horses have the same color.” One horse alone: clear. Suppose it holds for every group of k horses. Take k + 1 horses. Without the last one, they have the same color. Without the first one, they do too. The two groups overlap, so all have the same color.

Where is the hole? Try two horses, A and B. One group is just A, and the other is just B. They do not overlap. So the step from 1 to 2 fails. From 2 on the step would work, but the chain breaks right at the start. One gap is enough.

In daily life, “induction” means going from cases to a rule. Mathematical induction is a strict proof, in spite of its name.
