---
id: direct-proof-introduction
title: Introduction to Direct Proof
domain: formal-sciences-and-logic
course: reasoning-and-proof
prerequisites:
  - id: deductive-vs-inductive-reasoning
    type: hard
  - id: conditional-statements-formal
    type: hard
  - id: valid-vs-invalid-arguments
    type: hard
builds-toward:
  - proof-by-contradiction-introduction
  - when-is-something-proven
  - direct-proof
  - proof-structure-and-terminology
tags: [proof, direct-proof, deduction, reasoning]
stage: abstract-reasoning
status: validated
---

# Introduction to Direct Proof

## Core Idea
Odd plus odd is even: try it as often as you like, and it works. But how do you know that it works for all odd numbers? A direct proof starts from what is given. It goes on in steps that each have a reason, and it ends at the claim. With letters, it speaks about all numbers at once.

## How It's Best Learned
1. Choose a claim: the sum of two odd numbers is even.

2. Try three examples, and write “not a proof” beside them.

3. Lay two odd numbers out in dots, in pairs. What is left over? What happens to the leftovers?

4. Write it with letters: a = 2j + 1 and b = 2k + 1. Here j and k are whole numbers.

5. Add them: a + b = 2j + 2k + 2 = 2(j + k + 1).

6. Ask at each line: why may I write this?

7. Cover it up and write it again from memory.

If you get stuck, write the form you need at the end, such as 2 × (…). Then work toward it.

## Common Misconceptions
- “A thousand examples are a proof.” They leave all other numbers open. A proof covers them all.
- “I may start from what I want to show.” Then you have assumed it. Start from the “if” part.
- “For two even numbers I write 2k and 2k.” Then both are equal. Take 2j and 2k.
- “A proof is long and hard.” Some take one line: 6k = 3 × 2k.
- “It is obvious.” That is no reason. Say what makes it so.

## Questions

```yaml
- question: "You want to prove: if n is odd, then n × n is odd. What do you start from?"
  type: multiple-choice
  options:
    - "n × n is odd"
    - "n is odd"
    - "n × n is even"
    - "n is even"
  answer: 1
  explanation: "You start from the “if” part and work toward the “then” part. If you start from “n × n is odd,” you have assumed what you wanted to show."

- question: "If a claim has been checked for the first 100 even numbers, it is proved for all even numbers."
  type: true-false
  answer: false
  explanation: "Number 101 and all that follow are still open. With n = 2k you speak about every even number at once."

- question: "Prove: the product of two odd numbers is odd."
  type: short-answer
  answer: "Let a = 2j + 1 and b = 2k + 1, with j and k whole numbers. Then a × b = 4jk + 2j + 2k + 1 = 2(2jk + j + k) + 1. This is twice a whole number and one more, so it is odd."
  explanation: "Check your own proof: two different letters? all four parts when multiplying out? the form 2 × (...) + 1 at the end? A test with numbers: j = 1 and k = 2 give 3 × 5 = 15, and 2 × (4 + 1 + 2) + 1 = 15."
```

## Explainer

Look at these: 3 + 5 = 8, 7 + 7 = 14 and 21 + 9 = 30. Odd plus odd seems to be even. Is it always? You cannot try them all, since there are endlessly many. So you need a reason that fits every odd number.

First use dots. Lay out an odd number in pairs. One dot is left over, or else the number would be even. Do the same with a second odd number. Again one dot is left over.

Now push them together. The two leftover dots make a pair, and nothing is left. It does not matter how many pairs there were. That is a proof.

Now use letters. What does “odd” mean? An odd number is twice a whole number and one more.

Here is one example from start to end. The claim: if a and b are odd, then a + b is even.

First, what is given: a = 2j + 1 and b = 2k + 1. Here j and k are whole numbers.

Second, add: a + b = 2j + 1 + 2k + 1.

Third, put the parts together: 2j + 2k + 2.

Fourth, put the 2 in front: 2(j + k + 1).

Fifth, j + k + 1 is a whole number. So a + b is twice a whole number: it is even.

This is called a direct proof. You start from what is given and go straight on to the claim, and each step has a reason.

Why j and k, and not k twice? With k twice, a and b would be the same number, and 3 + 5 would not be covered.

Three things look like proofs and are none. One is many examples. Another is reasoning that starts with “a + b is even”, because this was still to be shown. The third has a step that does not hold: (2k + 1)(2k + 1) = 4k × k + 1. The middle part, 4k, is missing there.

Examples are still worth it. They show you what to believe, and they find mistakes. Put j = 1 and k = 2 into each line of your proof. If a value jumps, look there.
