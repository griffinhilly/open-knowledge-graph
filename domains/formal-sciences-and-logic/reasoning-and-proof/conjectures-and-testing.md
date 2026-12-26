---
id: conjectures-and-testing
title: Conjectures and Testing
domain: formal-sciences-and-logic
course: reasoning-and-proof
prerequisites:
  - id: deductive-vs-inductive-reasoning
    type: hard
  - id: counterexamples-in-reasoning
    type: hard
  - id: number-patterns-logic
    type: soft
builds-toward:
  - direct-proof-introduction
  - when-is-something-proven
tags: [conjectures, testing, hypothesis, mathematical-reasoning]
stage: abstract-reasoning
status: validated
---

# Conjectures and Testing

## Core Idea
You notice that 1 = 1, 1 + 3 = 4 and 1 + 3 + 5 = 9. Is it always a square? A guess with reasons, like this one, is called a **conjecture**. Now you test it, best where it could go wrong. One case that does not fit breaks it. Cases that fit give support but no proof while more remain. For a proof you need a reason that covers them all.

## How It's Best Learned
1. Collect four or five cases and write them in a table.
2. Say what you see in one sentence that begins with “every” or “always.”
3. Before you look, write what it says about the next case.
4. Look for cases that could break it: 0, 1, large ones and strange ones.
5. If it breaks, mend it and test again.
6. If it survives, look for a reason why it always holds.

If you are stuck, draw the numbers as dots. You can work alone or with a partner.

## Common Misconceptions
- “It worked a hundred times, so it is proved.” A formula can go well forty times and break at the next.
- “A guess that turns out to be wrong was a waste.” It has shown you where the border is.
- “Examples never prove anything.” If there are only twelve cases and you check all twelve, that is a proof.
- “It has not been proved, so it is false.” It is open. It may be true.
- “Any guess is a conjecture.” A conjecture has cases behind it and can be tested.

## Questions

```yaml
- question: "A student computes 1² = 1, 11² = 121, 111² = 12321, and 1111² = 1234321. What conjecture might the student form?"
  type: multiple-choice
  options:
    - "Every square number reads the same backward"
    - "The square of 11111 counts up to 5 and down again"
    - "Every number that reads the same backward is a square"
    - "A square always has more digits than the number"
  answer: 1
  explanation: "1, 121, 12321, 1234321: each counts up to the number of ones and down again. So for five ones one expects 123454321, and that is right. 4 x 4 = 16 does not read the same backward. 22 does, and it is no square. 2 x 2 = 4 has no more digits than 2."

- question: "A conjecture speaks about all whole numbers. If 100 tested cases fit it, it is proved."
  type: true-false
  answer: false
  explanation: "There are endlessly many whole numbers, so 100 cases leave most of them untested. Take “n x n + n + 41 is always prime.” It holds for every n from 1 to 39. At n = 40 it gives 1681, which is 41 x 41. Only a reason that covers every number is a proof."

- question: "Describe the conjecture-test-refine cycle using an example of a conjecture that needs refinement."
  type: short-answer
  answer: "Start with the conjecture 'the sum of two prime numbers is always even.' Test: 2 + 3 = 5, which is odd — counterexample found. Refine: 'the sum of two primes is even if both are odd or both are 2.' Test: 3 + 5 = 8 (even), 7 + 11 = 18 (even), 13 + 19 = 32 (even). No counterexample found. The refined conjecture is ready for a proof attempt."
  explanation: "The cycle shows how counterexamples drive progress. The original conjecture was too broad — it forgot about 2, the only even prime. The counterexample pointed directly at the problem (one prime was 2 and the other was odd), which led to the fix (both odd, or both 2). The refined conjecture can then be proved: odd + odd is even, and 2 + 2 = 4."
```

## Explainer

Take n x n + n + 41. For n = 0 you get 41. For n = 1 you get 43, then 47, then 53. All are **prime**: each can be divided only by 1 and itself. Is it always so?

You test on: 61, 71, 83, 97 and so on. It holds for every n from 0 to 39, forty times in a row. At n = 40 you get 1,681, which is 41 x 41. It is broken.

So forty cases that fit are not a proof. One that does not fit is enough.

Here is an example with a happier end.

1. Cases: 1 + 3 = 4, 1 + 3 + 5 = 9 and 1 + 3 + 5 + 7 = 16.
2. A **conjecture**, a guess with reasons: “If you add the odd numbers from 1 on, you always get a square.” A **square** is a number times itself.
3. What does it say about the next one? 16 + 9 = 25, which is 5 x 5. Right.
4. A harder test: the first ten odd numbers make 100, which is 10 x 10. Right.
5. Now a reason. Draw 1 dot. Lay 3 dots round it like an L, and you have a square of 2 by 2. Lay 5 round that, and you have 3 by 3. Each odd number is just long enough for the next L.
6. This never stops working, so now it is proved.

A conjecture can stand in three ways: **proved**, **disproved** (shown false) or **open**. Open ones can be very old. In 1742 Christian Goldbach wrote to Leonhard Euler. From their letters comes this one: every even number above 2 is the sum of two primes. For example, 10 = 3 + 7 and 28 = 5 + 23. Computers have checked it up to 4 followed by 18 zeros. Nobody has proved it or broken it.

A good test is one that can go wrong. Ask yourself: if my conjecture were false, where would it break?
