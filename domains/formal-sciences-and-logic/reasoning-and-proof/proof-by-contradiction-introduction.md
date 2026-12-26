---
id: proof-by-contradiction-introduction
title: Introduction to Proof by Contradiction
domain: formal-sciences-and-logic
course: reasoning-and-proof
prerequisites:
  - id: direct-proof-introduction
    type: hard
  - id: converse-inverse-contrapositive-intro
    type: hard
  - id: counterexamples-in-reasoning
    type: soft
builds-toward:
  - when-is-something-proven
  - proof-by-contradiction
  - proving-by-contradiction
tags: [proof, contradiction, indirect-proof, reasoning]
stage: abstract-reasoning
status: validated
---

# Introduction to Proof by Contradiction

## Core Idea
To prove a claim, you can first assume that it is false. Then you go on in sound steps until something impossible stands there. So the assumption was wrong, and the claim is true. This is called a proof by contradiction. It helps when you want to show that something does not exist.

## How It's Best Learned
1. Take the claim “There is no largest whole number.”
2. Write the opposite: “There is a largest one. Call it N.”
3. What do you know about N + 1? It is a whole number, and it is larger.
4. Mark the two lines that cannot both be true: “N is the largest” and “N + 1 is larger.”
5. Write the end: “That cannot be. So there is no largest whole number.”
6. Do the same for “There is no smallest fraction above 0.” Hint: take half of it.
7. Then try the claim that √2, the square root of 2, is not a fraction.

Stuck? Check your opposite first. “All” becomes “at least one does not.” “There is none” becomes “there is one.”

## Common Misconceptions
- “The contradiction shows that my claim is false.” It shows that the assumption is false, and that was the opposite of your claim.
- “That is odd, so it is a contradiction.” Odd is not impossible. Two lines must say opposite things.
- “It is the same as the contrapositive.” That one goes from “not Q” to “not P,” and nothing clashes. A contradiction starts from P and “not Q” together.
- “The opposite of ‘all are’ is ‘none is.’” One exception is enough: at least one is not.
- “This is the strongest way, so I always take it.” Try the direct way first. It often shows better why something is true.

## Questions

```yaml
- question: "You want to prove by contradiction: there is no largest even number. What do you assume?"
  type: multiple-choice
  options:
    - "There is no largest even number."
    - "There is a largest even number."
    - "Every even number has a larger one."
    - "The largest even number is 100."
  answer: 1
  explanation: "You assume the exact opposite of the claim. Call the largest even number N. Then N + 2 is even and larger. That cannot be."

- question: "You assume the opposite of your claim and arrive at something impossible. So your claim is false."
  type: true-false
  answer: false
  explanation: "The assumption is false, and the assumption was the opposite of your claim. So your claim is true."

- question: "Prove by contradiction: a fraction plus √2 is never a fraction. (You know that √2 is not a fraction.)"
  type: short-answer
  answer: "Suppose a is a fraction and a + √2 = c is a fraction too. Then √2 = c - a. A fraction minus a fraction is a fraction. So √2 would be a fraction. That goes against what we know. So a + √2 is not a fraction."
  explanation: "There are three steps: assume the opposite, go on until something clashes, then turn back. Here the clash is with a known result."
```

## Explainer

Is there a smallest fraction above 0? The fraction 1/10 is small, and 1/1000 is smaller. Can you show for good that there is no smallest one?

Assume that there is one, and call it s. Now you have something to work with. Take half of it. The number s ÷ 2 is a fraction. It is above 0, and it is smaller than s.

But s was to be the smallest. Both cannot be true. So the assumption was false, and there is no smallest fraction above 0.

This is a proof by contradiction. It has three steps:

1. Assume the opposite of your claim.
2. Go on until something impossible stands there.
3. Conclude that your claim is true.

Here is a famous one. The claim is that √2, the square root of 2, is not a fraction.

Assume that √2 = p/q, where p and q are whole numbers. Shorten the fraction so that p and q are not both even.

Then p × p = 2 × q × q. So p × p is even. That means p is even, because odd times odd is odd. Write p = 2k.

Now 4 × k × k = 2 × q × q, so q × q = 2 × k × k. So q is even too.

Both are even, and that goes against the start. So there is no such fraction.

Do not mix this up with the contrapositive. To prove “if P, then Q” that way, you show “if not Q, then not P” by a straight route.

What counts as impossible? A thing and its opposite do. So does something against a known fact, such as 1 = 0. Something that is merely strange does not.

If the direct way is easy, take it.
