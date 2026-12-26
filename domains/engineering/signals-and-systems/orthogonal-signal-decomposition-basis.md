---
id: orthogonal-signal-decomposition-basis
title: Orthogonal Signal Decomposition and Basis Functions
domain: engineering
course: signals-and-systems
prerequisites:
- id: inner-product-spaces
  type: soft
- id: orthogonal-vectors-orthonormal-bases
  type: soft
builds-toward:
- fourier-series-representation
- fourier-transform-definition-properties
tags:
- signals
- orthogonal
- decomposition
- basis
stage: abstract-reasoning
status: validated
---

# Orthogonal Signal Decomposition and Basis Functions

## Core Idea
A signal can be a list of numbers, such as the loudness at each moment. You can build it from fixed patterns, each taken so many times. To find the overlap of two lists, multiply place by place, then add. Patterns with overlap 0 are called orthogonal, and then each amount can be found by itself. With sines in place of lists this becomes the Fourier series, which comes later.

## How It's Best Learned
You can do this alone with paper and a pencil. A partner is welcome but not needed.

1. Take the patterns 1, 1 and 1, −1. Their overlap is 1 − 1 = 0.
2. Take the signal 8, 2. Its overlap with the first pattern is 10. Divided by 2, that is 5.
3. The overlap with the second is 8 − 2 = 6. Divided by 2, that is 3.
4. Build it back: 5 + 3 = 8 and 5 − 3 = 2.
5. Go on with lists of four numbers and four patterns.
6. Try two patterns that overlap, 1, 1 and 1, 0. See that dividing no longer gives the right amounts.

If you are stuck, write each product in its own box, with its sign.

## Common Misconceptions
- “Orthogonal means that they look different.” Only the sum of the products counts. It must be 0.
- “One set of patterns is best for all signals.” A steady tone and a short click need different ones.
- “Patterns that overlap cannot build a signal.” They can, but the amounts must then be found together.
- “Orthogonal patterns can always build everything.” Only if there are enough: four for a list of four numbers.
- “Leaving out small amounts changes nothing.” It changes a little. You give up some exactness for a shorter list.

## Questions

```yaml
- question: "The pattern 1, 1, −1, −1 has overlap 4 with itself. Its overlap with a signal is 12. How many times is it in the signal?"
  type: multiple-choice
  options:
    - "12"
    - "8"
    - "3"
    - "48"
  answer: 2
  explanation: "One whole pattern gives 4, so 12 stands for 12 ÷ 4 = 3 patterns."

- question: "Two patterns overlap (their overlap is not 0). What does that mean for finding the amounts?"
  type: multiple-choice
  options:
    - "They must be found together"
    - "There are no amounts"
    - "Both amounts are equal"
    - "Each can be found all by itself"
  answer: 0
  explanation: "What the patterns share could be given to either of them. So one has to look at both at once. A signal can still be built from them."

- question: "With patterns of overlap 0, you can work out the amount of one pattern without knowing the others."
  type: true-false
  answer: true
  explanation: "The other patterns add nothing to its overlap with the signal. (In real signals large amounts may still tend to come together; that is a matter of the signal.)"

- question: "Every set of patterns that can build all signals has overlap 0 between its patterns."
  type: true-false
  answer: false
  explanation: "1, 1 and 1, 0 can build every list of two numbers, and their overlap is 1. Enough and orthogonal are two different things."

- question: "What is so handy about patterns whose overlap is 0?"
  type: short-answer
  answer: "Each amount can be found by itself: one overlap, one division. If you change or leave out one pattern, the other amounts stay as they are."
  explanation: "With patterns that overlap, a change in one makes you work out the others again."
```

## Explainer

A recipe says how much of each ingredient goes into a dish. Here the ingredients are patterns, and the dish is a signal. The picture stops at one point: a pattern can be taken a negative number of times.

A signal can be a list of numbers, such as the loudness at each moment. Here are two patterns of four steps, drawn as stairs.

```
P:  ▔▔▔▔        1,  1,  1,  1
Q:  ▔▔▁▁        1,  1, −1, −1
```

The overlap of two lists is found like this: multiply place by place, then add. For P and Q that gives 1 + 1 − 1 − 1 = 0. Patterns with overlap 0 are called orthogonal.

Now follow one signal from start to end:

```
5, 5, 1, 1
```

Its overlap with P is 5 + 5 + 1 + 1 = 12. P has overlap 4 with itself, so divide: 12 ÷ 4 = 3.

Its overlap with Q is 5 + 5 − 1 − 1 = 8. Divide by 4 again: 2.

So the signal holds P 3 times and Q 2 times. Build it back. The first two places get 3 + 2 = 5. The last two get 3 − 2 = 1. That is 5, 5, 1, 1 again.

Notice that you found the 3 without knowing the 2. That is why overlap 0 is handy.

Patterns that overlap, such as 1, 1 and 1, 0, behave differently. The signal 3, 2 is 2 times the first plus 1 time the second. But the overlaps alone, 5 and 3, do not show those amounts. You have to find them together.

What is this good for? You can leave out small amounts, which makes a file smaller and a little less exact. You can also make one tone softer.

Later, lists get more and more steps. Sines and cosines become the patterns, and an integral takes the place of the sum. That is the Fourier series, and it belongs to later mathematics.

Try it on paper with two numbers first. Write each product in its own box, with its sign. Then build the signal back and check it.
