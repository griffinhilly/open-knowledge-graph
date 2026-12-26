---
id: counterexamples-in-reasoning
title: Counterexamples in Reasoning
domain: formal-sciences-and-logic
course: reasoning-and-proof
prerequisites:
  - id: valid-vs-invalid-arguments
    type: hard
  - id: all-some-none
    type: soft
builds-toward:
  - conjectures-and-testing
  - proof-by-contradiction-introduction
  - counterexamples-and-disproofs
  - counterexample-and-refutation
tags: [counterexamples, disproof, reasoning, falsification]
stage: abstract-reasoning
status: validated
---

# Counterexamples in Reasoning

## Core Idea
“All prime numbers are odd.” One number is enough to break this claim: 2 is prime, and it is even. Such a case is called a **counterexample**. It must belong to the group the claim speaks of, and the claim must be false for it. One is enough, but finding none is not yet a proof.

## How It's Best Learned
1. Write the claim as “every ... is ...”.
2. Underline the group and circle the feature.
3. Look for a case in the group without the feature.
4. Try the strange ones first: 0, 1, 2, a fraction, a negative number, the largest, the flattest.
5. Check your case with both questions. Is it in the group? Does it lack the feature?
6. If it breaks the claim, mend the claim. If it does not, look for a reason why the claim always holds.

If you are stuck, try to draw or build something that makes the claim look silly.

## Common Misconceptions
- “One exception does not matter.” It does for a claim with all, every or never.
- “9 is odd and not prime, so not all primes are odd.” The claim speaks of primes, and 9 is none.
- “I found ten cases that fit, so it is true.” The eleventh may break it.
- “A counterexample is another opinion.” It is a case that anybody can check.
- “A broken claim is worthless.” It shows where to mend: “All primes above 2 are odd.”

## Questions

```yaml
- question: "Which number breaks the claim “Every multiple of 4 is a multiple of 8”?"
  type: multiple-choice
  options:
    - "16"
    - "9"
    - "12"
    - "40"
  answer: 2
  explanation: "12 is 3 times 4 and is not a multiple of 8. 16 and 40 go well with the claim. 9 is not a multiple of 4, so the claim does not speak about it."

- question: "A conjecture speaks about all whole numbers. You test 100 of them, and none breaks it. So it is proved."
  type: true-false
  answer: false
  explanation: "The next number could be the one that breaks it. Goldbach's conjecture says that every even number above 2 is the sum of two primes. Computers have checked it for a huge number of cases, and it is still not proved. For endlessly many numbers one needs a reason that covers them all."

- question: "A student claims: 'n² > n for all integers n.' Find a counterexample and explain why it works."
  type: short-answer
  answer: "n = 0 is a counterexample: 0² = 0, which is not greater than 0. Also n = 1: 1² = 1, which is not greater than 1. The claim requires n² to be strictly greater than n, but for n = 0 and n = 1, n² equals n."
  explanation: "The claim says 'for all integers,' so any single integer where n² is not strictly greater than n disproves it. Both 0 and 1 work. Negative integers do not work as counterexamples here because for negative n, n² is positive and thus greater than n. The correct statement would need to restrict the domain, for example: 'n² > n for all integers except 0 and 1.'"
```

## Explainer

Ina says, “The square of a number is always larger than the number.” The **square** is the number times itself. 3 squared is 9, 10 squared is 100 and 25 squared is 625. Is Ina right?

She has tried friendly numbers. To break a claim, look for unfriendly ones: 0, 1, fractions and negative numbers.

Work step by step.

1. The **group** is all numbers. The **feature** is that the square is larger.
2. Try -3. The square is 9, which is larger. It fits.
3. Try 1. The square is 1, which is not larger. Found one.
4. Check both questions. Is 1 in the group? Yes. Does it lack the feature? Yes. So 1 is a **counterexample**, a case that breaks the claim.
5. Look further. 0 is one too. So is one half, because its square is one quarter.
6. Mend the claim: “The square of every number above 1 or below 0 is larger than the number.”
7. Now look for a reason. A number above 1 times itself gets larger. The square of a number below 0 is above 0. So this mended claim holds for all.

To break a claim about every case, one case is enough. To show that it holds, no list of cases is enough if there are endlessly many. A reason is needed.

A famous claim shows how large the gap is: every even number above 2 is the sum of two primes. It goes back to letters between Christian Goldbach and Leonhard Euler in 1742. Computers have tried all even numbers up to 4 followed by 18 zeros. There is no counterexample, and still no proof.

Words like “some” and “most” are another matter. One black swan breaks “all swans are white.” One white swan does not break “some swans are black.”
