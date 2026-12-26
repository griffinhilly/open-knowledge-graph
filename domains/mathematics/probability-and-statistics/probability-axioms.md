---
id: probability-axioms
title: Probability Axioms
domain: mathematics
course: probability-and-statistics
prerequisites:
- id: simple-probability
  type: soft
builds-toward:
- conditional-probability
- random-variables-intro
tags:
- probability
- foundations
- axioms
stage: formal-systems
status: validated
---

# Probability Axioms

## Core Idea
The three axioms of probability establish a consistent mathematical framework: (1) probabilities are non-negative real numbers; (2) the probability of the sample space is 1; (3) for disjoint events, which cannot both happen, P(A ∪ B) = P(A) + P(B). When the sample space is infinite, the third axiom is also required for an endless list of events of which no two overlap. The axioms tell you which assignments of probabilities fit together. They do not tell you which one describes a real coin.

## How It's Best Learned
1. Take the sample space S = {1, 2, 3, 4, 5, 6}, the set of all outcomes, and invent an unfair die: six values, none below 0, with sum 1.
2. Work out P(even) and P(more than 4) by adding the values of the outcomes.
3. Add the two results. The sum is not P(even or more than 4), because 6 was counted twice. Here “or” includes both.
4. On paper, derive P(∅) = 0 and P(Aᶜ) = 1 − P(A), where Aᶜ means “not A”. Name one axiom beside each line.

If you are stuck, draw S as a box and cut it into parts that do not overlap. Every proof here starts that way.

## Common Misconceptions
- “Disjoint is the same as independent.” Disjoint events cannot both happen, so P(A and B) = 0. Independent events satisfy P(A and B) = P(A) · P(B). If both have positive probability, they cannot be disjoint and independent at once.
- “P(A or B) is always P(A) + P(B).” Only for disjoint events. Otherwise the shared part is counted twice.
- “If the values add up to 1, the model is fine.” 1.2 and −0.2 add up to 1, but Axiom 1 forbids −0.2.
- “The axioms say that outcomes are equally likely.” They do not. P(heads) = 0.9 is allowed.

## Questions

```yaml
- question: "If P(A) = 0.3 and P(B) = 0.5 and events A and B are disjoint (mutually exclusive), what is P(A ∪ B)?"
  type: multiple-choice
  options: ["0.15", "0.2", "0.8", "1.0"]
  answer: 2
  explanation: "By the third axiom, for disjoint events P(A ∪ B) = P(A) + P(B) = 0.3 + 0.5 = 0.8. The answer 0.15 would be P(A) × P(B), which applies to independent events under a different rule, not disjoint events under the addition axiom."

- question: "It is possible for a valid probability assignment to give P(A) = -0.1 for some event A."
  type: true-false
  answer: false
  explanation: "The first axiom of probability requires that P(A) ≥ 0 for every event A. A negative probability has no meaningful interpretation — you cannot have less than no chance of something occurring. Any assignment that violates this axiom is not a valid probability measure."

- question: "Why must the probability of the sample space equal exactly 1?"
  type: short-answer
  answer: "The sample space contains all possible outcomes of the experiment, so some outcome must always occur. An event that is certain to happen has probability 1, and since exactly one outcome in the sample space must occur, P(S) = 1."
  explanation: "The second axiom encodes the idea of certainty. When you run an experiment, something happens — one of the outcomes in S occurs. The probability of 'something happens' must be 1 (certainty). Setting P(S) = 1 ensures the entire probability 'budget' is distributed across outcomes, so in a finite sample space the probabilities of the single outcomes add up to 1, and no event can have more than 1. That certainty is called 1, and not 100, is an agreement."

- question: "A model has P(A) = 0.6, P(B) = 0.5 and P(A or B) = 0.8. What is P(A and B)?"
  type: multiple-choice
  options:
    - "0"
    - "0.3"
    - "0.2"
    - "1.1"
  answer: 1
  explanation: "P(A or B) = P(A) + P(B) − P(A and B), so 0.8 = 1.1 − x and x = 0.3. The answer 0 would need disjoint events, and then the union would have 1.1, which is impossible. 1.1 is the sum before the shared part is taken away."

- question: "A and B both have positive probability and cannot happen together. What follows?"
  type: multiple-choice
  options:
    - "They are independent, because neither affects the other"
    - "They are not independent, because P(A and B) is 0"
    - "Their probabilities add up to 1"
    - "Each has probability of at most 0.5"
  answer: 1
  explanation: "P(A and B) = 0, but P(A) · P(B) is above 0, so the product rule for independent events fails. Knowing that A happened even tells you that B did not. The two values need not reach 1, because S may hold other outcomes, and 0.9 with 0.05 is allowed."
```

## Explainer

People calculated with probabilities for dice, cards and insurance long before anyone agreed on a foundation. In 1933 Andrey Kolmogorov wrote down a short list of axioms from which the usual rules can be proved. They are usually told as three.

The setup begins with a *sample space* S — the set of all possible outcomes of some experiment. Rolling a die: S = {1, 2, 3, 4, 5, 6}. Flipping two coins: S = {HH, HT, TH, TT}. An *event* is a set of outcomes, a subset of S — for instance, "rolling an even number" is the event {2, 4, 6}. Probability is then a function P that assigns a real number to each event. The three axioms constrain which functions P are valid probability assignments.

**Axiom 1** (Non-negativity): P(A) ≥ 0 for any event A. Probabilities cannot be negative — there is no such thing as "less than no chance." **Axiom 2** (Normalization): P(S) = 1. Something must happen; the probability that we land somewhere in the sample space is 1. **Axiom 3** (Additivity): If A and B are disjoint events (they share no outcomes), then P(A ∪ B) = P(A) + P(B). If two outcomes cannot both occur, the chance of one or the other is the sum of their individual chances.

Much follows from these three axioms alone: that P(∅) = 0, that P(Aᶜ) = 1 − P(A), that P(A ∪ B) = P(A) + P(B) − P(A ∩ B) for non-disjoint events, and that probabilities of all outcomes in a finite sample space must sum to 1. None of these are additional assumptions — they follow from the three axioms by pure logic.

**A worked example.** A loaded die shows 6 with probability 0.4, and the other five faces are equally likely. What is P(even or more than 4)? First, the five faces share 1 − 0.4 = 0.6, so each has 0.12. Second, P(even) = P(2) + P(4) + P(6) = 0.12 + 0.12 + 0.4 = 0.64. Third, P(more than 4) = P(5) + P(6) = 0.12 + 0.4 = 0.52. Fourth, the two events share the outcome 6, so 0.64 + 0.52 = 1.16 counts it twice. Take P(6) away once: 1.16 − 0.4 = 0.76. Check it from the outcomes 2, 4, 5 and 6: 0.12 + 0.12 + 0.12 + 0.4 = 0.76.

**Where the axioms stop.** They tell you whether numbers fit together. They do not tell you whether 0.4 is right for the die on your table; for that you need data. When S is infinite, Axiom 3 is stated for endless lists of disjoint events. Events then have to be chosen with care, because sometimes not every subset can be given a probability.
