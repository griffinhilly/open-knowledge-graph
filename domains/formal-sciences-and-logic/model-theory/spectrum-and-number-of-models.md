---
id: spectrum-and-number-of-models
title: Spectrum of a Theory and Vaught's Conjecture
domain: formal-sciences-and-logic
course: model-theory
prerequisites:
- id: complete-first-order-theories
  type: hard
- id: lowenheim-skolem-theorems-overview
  type: hard
- id: indiscernibles-and-morley-theorem
  type: soft
builds-toward:
- morleys-uncountable-categoricity
- finite-axiomatization-and-completeness
tags:
- spectrum
- model-count
- vaught-conjecture
stage: expert
status: validated
---

# Spectrum of a Theory and Vaught's Conjecture

## Core Idea
The spectrum I(κ, T) of a theory T counts the number of non-isomorphic models of T of cardinality κ. Vaught's conjecture (still open in general) states that a complete theory in a countable language has either countably many or exactly 2^ℵ₀ countable models up to isomorphism; Morley proved the count is countable, ℵ₁ or 2^ℵ₀. The spectrum determines much about the theory: an unstable countable theory has the maximum 2^κ models in every uncountable κ, and by Shelah's main gap only certain superstable theories have fewer.

## How It's Best Learned
Compute spectrum for simple theories: the theory of dense linear orders has I(ℵ₀, T) = 1. Study how spectrum changes under theory extensions.

## Common Misconceptions
- A complete countable theory can have exactly two countable models. (Vaught proved this never happens. A theory can have exactly one, and for each n ≥ 3 there are theories with exactly n countable models.)
- A theory with one countable model has one model of every size. (Countable and uncountable counts can differ. DLO has one countable model up to isomorphism but many non-isomorphic models of size 2^ℵ₀.)
- I(κ, T) counts all models of size κ. (It counts isomorphism classes. Every structure has a proper class of isomorphic copies, so a raw count would not be a cardinal.)

## Questions

```yaml
- question: "A complete countable theory T has infinitely many non-isomorphic countable models. What does Vaught's conjecture assert about I(ℵ₀, T)?"
  type: multiple-choice
  options:
    - "I(ℵ₀, T) must equal ℵ₁, the first uncountable cardinal"
    - "I(ℵ₀, T) must be either at most ℵ₀ or exactly 2^ℵ₀, which rules out ℵ₁ whenever ℵ₁ < 2^ℵ₀"
    - "I(ℵ₀, T) can be any cardinal between ℵ₀ and 2^ℵ₀"
    - "I(ℵ₀, T) must equal ℵ₀, since an infinite number of countable models is always countable"
  answer: 1
  explanation: "Vaught's conjecture (1961, still open) asserts that for a complete countable theory, the number of countable models up to isomorphism is either countable (≤ ℵ₀) or maximal (2^ℵ₀). Morley proved that the only other possible value is exactly ℵ₁, so the conjecture rules out ℵ₁ when ℵ₁ < 2^ℵ₀. Option D is false because many theories, such as the theory of (ℤ, <), have 2^ℵ₀ countable models. The conjecture is striking precisely because ℵ₁ is the 'obvious' intermediate value between ℵ₀ and 2^ℵ₀, and it is this natural candidate that is claimed to be forbidden."

- question: "For uncountable cardinals κ, which values can I(κ, T) take for a complete first-order theory T?"
  type: multiple-choice
  options:
    - "Values other than 0, 1 and 2^κ occur; for example, an equivalence relation with exactly two classes, both infinite, has exactly 2 models of size ℵ₁"
    - "Only 0, 1, or 2^κ — no intermediate values are possible"
    - "Only ℵ₀ or 2^κ, since uncountable models are either few or many"
    - "Any infinite cardinal ≤ 2^κ, but never 0"
  answer: 0
  explanation: "Intermediate values do occur. If E is an equivalence relation with exactly two classes, both infinite, a model of size ℵ₁ has class sizes ℵ₀ and ℵ₁ or ℵ₁ and ℵ₁, so I(ℵ₁, T) = 2. That rules out options B, C and D. What is restricted is which theories can have few models: Shelah proved that an unstable theory has the maximum 2^κ models in every uncountable κ larger than its language."

- question: "Morley's theorem implies that if a complete countable theory is categorical in some uncountable cardinal, it is categorical in all uncountable cardinals."
  type: true-false
  answer: true
  explanation: "Morley's theorem (1965) is one of the landmark results in model theory and states exactly this. Uncountable categoricity is a robust global property: it cannot hold at some uncountable cardinals and fail at others. This is the 'all or nothing' behavior at uncountable cardinals — a stark contrast to the countable case, where the spectrum can vary in complex ways."

- question: "A stable theory can have spectrum I(κ, T) = 2^κ at many uncountable cardinals, just like an unstable theory."
  type: true-false
  answer: true
  explanation: "True. Stability alone does not keep the count small. Shelah proved that a stable theory that is not superstable has 2^κ models in every uncountable κ larger than its language. An example is the theory of equivalence relations E₀ ⊇ E₁ ⊇ E₂ ⊇ …, where each E_{n+1} splits every E_n-class into infinitely many classes. Only theories on the good side of Shelah's main gap have fewer models."

- question: "Why is ℵ₁ considered the 'obvious' intermediate value that Vaught's conjecture claims is forbidden, and why would its existence be surprising from the perspective of model theory?"
  type: short-answer
  answer: "ℵ₁ is the first uncountable cardinal and sits immediately between ℵ₀ and 2^ℵ₀ (assuming the continuum hypothesis fails, 2^ℵ₀ > ℵ₁). A theory with exactly ℵ₁ countable models would be neither 'tame' (finitely many or countably many models) nor 'wild' (as many as possible). Vaught's conjecture asserts this intermediate complexity is forbidden — there is no 'medium' regime for countable model counts. Its existence would suggest a kind of combinatorial structure in the models that doesn't fit either the controlled behavior of ω-stable theories or the maximal complexity of unstable ones."
  explanation: "The conjecture has deep connections to the descriptive set-theoretic complexity of the isomorphism relation on countable models. If I(ℵ₀, T) = ℵ₁ < 2^ℵ₀, the isomorphism relation on countable models of T would be analytic but not Borel, since by Silver's theorem a Borel equivalence relation has either countably many classes or 2^ℵ₀ of them. This is why the conjecture remains open after 60+ years — it requires combining model theory with descriptive set theory in ways that are not yet fully understood."
```

## Explainer

You know from the Löwenheim-Skolem theorems that a complete first-order theory with an infinite model has models of every infinite cardinality. This raises a finer question: how many non-isomorphic models does the theory have of each cardinality? The answer, encoded in the **spectrum** I(κ, T), turns out to be a remarkably sensitive invariant of the theory — a kind of fingerprint that reflects its logical complexity.

The spectrum function I(κ, T) counts non-isomorphic models of T of cardinality κ. For a given uncountable cardinal κ, I(κ, T) can be 0 (no model of that size), 1 (exactly one up to isomorphism — **categoricity**), 2^κ (the maximum), or a value in between: an equivalence relation with exactly two classes, both infinite, has exactly 2 models of size ℵ₁. Morley's theorem (a landmark result in model theory) shows that if T is categorical in some uncountable cardinal, it is categorical in all uncountable cardinals. This "all or nothing" behavior at uncountable cardinals has no analogue at ℵ₀.

The countable case is far richer and more mysterious. I(ℵ₀, T) — the number of countable models up to isomorphism — can be 1, any finite n ≥ 3 (never exactly 2, by a theorem of Vaught), ℵ₀, or 2^ℵ₀. **Vaught's conjecture** (1961, still open) asserts it cannot be exactly ℵ₁ — the number of countable models of a complete countable theory is either at most ℵ₀ or exactly 2^ℵ₀. The conjecture has been verified for many special classes of theories (ω-stable theories, certain expansions of linear orders), but the general case remains one of the deepest open problems in mathematical logic. The conjecture is striking because ℵ₁ is the "obvious" intermediate value between ℵ₀ and 2^ℵ₀, and the conjecture says this obvious value is forbidden.

The spectrum connects to **stability theory**: a theory is **stable** if, roughly, its models do not have too many types. For a countable theory, **unstable** theories always have the maximum, I(κ, T) = 2^κ, at every uncountable κ. Stability alone does not keep the count small either: a stable theory that is not superstable also has 2^κ models at every uncountable κ, and Shelah's main gap theorem picks out the superstable theories that have fewer. Stability is not just a counting statement — it reflects deep combinatorial properties of the models (order properties, definability of types, existence of prime models). The spectrum is thus the observable output of a much richer theory about how models of a theory can differ from one another.
