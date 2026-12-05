---
id: vaught-theorem-on-models
title: Vaught's Theorem on Number of Countable Models
domain: formal-sciences-and-logic
course: model-theory
prerequisites:
- id: countable-model-existence
  type: hard
- id: spectrum-and-number-of-models
  type: soft
- id: complete-theory-of-structures
  type: hard
builds-toward:
- ryll-nardzewski-categoricity-theorem
tags:
- Vaught
- countable-models
- spectrum
- cardinality-bound
stage: expert
status: validated
---

# Vaught's Theorem on Number of Countable Models

## Core Idea
Vaught's theorem constrains the number of countable models of a complete theory: there is no complete theory with exactly 2 countable models. Other counts do occur: 1 (ℵ₀-categorical), any finite n ≥ 3 (Ehrenfeucht's example has exactly 3), ℵ₀, and 2^ℵ₀. This surprising rigidity reflects the discreteness of first-order logic and is a key result in counting models.

## How It's Best Learned
Work through Ehrenfeucht's example by hand: a dense linear order without endpoints, with constants c₀ < c₁ < c₂ < ⋯. Describe its three countable models (the constants unbounded, the constants with a least upper bound, the constants bounded with no least upper bound). Then decide which one is prime, which is saturated, and which is the prime model over an element above every cₙ.

## Common Misconceptions
- Vaught's theorem says a complete theory has either 1 or infinitely many countable models. (Among finite counts it excludes only 2. Ehrenfeucht's example has exactly 3, and variants give every finite number from 3 up.)
- The theorem holds for any theory, complete or not. (Completeness is needed. The theory of an infinite set with two constants c and d does not decide whether c = d, and it has exactly 2 countable models.)
- Vaught's theorem and Vaught's conjecture say the same thing. (The theorem, which is proved, rules out exactly 2 countable models. The conjecture, still open in general, says the number is at most ℵ₀ or exactly 2^ℵ₀.)

## Questions

```yaml
- question: "A logician claims to have constructed a complete first-order theory with exactly 2 non-isomorphic countable models. According to Vaught's theorem, this claim is:"
  type: multiple-choice
  options:
    - "Impossible — Vaught's theorem rules out exactly 2 non-isomorphic countable models for any complete theory"
    - "Possible — Vaught's theorem only constrains the number of models at uncountable cardinals"
    - "Possible — if the theory is categorical at some uncountable cardinal, the countable count can be 2"
    - "Impossible — complete theories always have exactly 1 countable model"
  answer: 0
  explanation: "Vaught's theorem states that no complete theory has exactly 2 non-isomorphic countable models. (Other finite counts are possible: Ehrenfeucht's example has exactly 3.) The theorem says nothing special about uncountable cardinals here — it is a constraint purely on the countable spectrum. Option D is also wrong: many complete theories have infinitely many non-isomorphic countable models."

- question: "Which of the following counts of non-isomorphic countable models is ruled out by Vaught's theorem for a complete theory?"
  type: multiple-choice
  options:
    - "Exactly 3"
    - "Exactly 7"
    - "Exactly ℵ₀ (countably infinitely many)"
    - "Exactly 2"
  answer: 3
  explanation: "Vaught's theorem rules out exactly one count: 2. The other three all occur. Ehrenfeucht's example — a dense linear order without endpoints with an increasing sequence of constants c₀ < c₁ < c₂ < ⋯ — has exactly 3 countable models (the constants are unbounded, have a least upper bound, or are bounded with no least upper bound), and variants of it give exactly n for every finite n ≥ 3. Exactly ℵ₀ is also possible, as is 2^ℵ₀. Vaught's conjecture (still open) asks whether the count must be either ≤ ℵ₀ or exactly 2^ℵ₀ — but the theorem itself only rules out 2."

- question: "Vaught's theorem implies that if a complete theory has more than 1 non-isomorphic countable model, it must have uncountably many."
  type: true-false
  answer: false
  explanation: "Vaught's theorem rules out exactly 2 countable models — nothing more. A complete theory with more than one countable model can have exactly 3 (Ehrenfeucht's example: a dense linear order with an increasing sequence of constants), any finite number n ≥ 3, or exactly ℵ₀ (countably infinitely many) non-isomorphic countable models — none of them uncountable. Vaught's conjecture conjectures a stronger dichotomy (either ≤ ℵ₀ or 2^ℵ₀), but that conjecture is unproved in general."

- question: "The key reason Vaught's theorem rules out exactly 2 non-isomorphic countable models is that a non-isolated type forces a third model: the prime model over a realization of that type is neither the prime model nor the countable saturated model."
  type: true-false
  answer: true
  explanation: "This is the correct intuition. Suppose a complete theory T has only countably many countable models but is not ℵ₀-categorical. Then some type is non-isolated, and T has a countable prime model (which omits every non-isolated type) and a countable saturated model (which realizes every type) — already two different models. Now realize a non-isolated type by a tuple ā and take the prime model over ā. It realizes a non-isolated type, so it is not the prime model. If it were saturated, every type over ā would be isolated, and T would have only finitely many n-types for each n, making T ℵ₀-categorical — a contradiction. So a third model exists and the count cannot be exactly 2. The argument stops at three: it does not force infinitely many models, and Ehrenfeucht's example has exactly 3."

- question: "Why does Vaught's theorem rule out exactly 2 non-isomorphic countable models? Explain the role of non-isolated types in the argument."
  type: short-answer
  answer: "If a theory has two non-isomorphic countable models, it is not ℵ₀-categorical, so some type is non-isolated — a set of formulas describing element behavior that is not implied by any single formula. With only countably many countable models, the theory has a countable prime model, which omits every non-isolated type (as the Omitting Types Theorem allows), and a countable saturated model, which realizes them all; these are already two different models. Now realize a non-isolated type by a tuple ā and take the prime model over ā. It realizes a non-isolated type, so it is not the prime model; and it cannot be saturated, because then every type over ā would be isolated and the theory would be ℵ₀-categorical. So a third model always exists, making a count of exactly 2 impossible. The argument guarantees a third model, not infinitely many."
  explanation: "The proof connects having more than one countable model to the existence of non-isolated types, then uses the prime and saturated models to produce a third model. The interplay between type isolation and these two special models is the technical core of why 'exactly 2' is forbidden — and why 3 is not: Ehrenfeucht's example has exactly 3 countable models."
```

## Explainer

From your study of countable models, you know that a complete first-order theory always has at least one countable model (by the downward Löwenheim-Skolem theorem). From the spectrum of a theory, you may have studied how many non-isomorphic models a theory can have at a given cardinality. **Vaught's theorem** is a striking constraint on this count at the countable level: the number of non-isomorphic countable models of a complete theory can never equal exactly 2.

The result is counterintuitive. You might expect that by tuning a theory's axioms you could produce exactly 2 distinct countable structures. Vaught's theorem says no: if the count is not 1 (the theory is **ℵ₀-categorical**, all countable models are isomorphic to each other), it is at least 3. It can be exactly 3 (Ehrenfeucht's example), any finite n ≥ 3, ℵ₀, or 2^ℵ₀. The argument proceeds through **types** — maximal consistent sets of formulas in one free variable that describe the possible "behavior" of a single element in a model. Two countable models that realize different collections of types cannot be isomorphic, though models that realize the same types need not be isomorphic either. The key insight is that if a type is not isolated (not implied by a single formula of the theory), then omitting or realizing it generates further non-isomorphic models — and this cannot stop at exactly 2.

To see the intuition more concretely: suppose a complete theory T has more than one but only countably many countable models. Then T is not ℵ₀-categorical, so some type p is non-isolated, and T has both a countable **prime model** (which omits every non-isolated type, including p) and a countable **saturated model** (which realizes every type, including p) — two different models. Now realize p by a tuple ā and take the prime model over ā. It realizes p, so it is not the prime model; and if it were saturated, every type over ā would be isolated, which would make T ℵ₀-categorical. So it is a third model, ruling out a count of exactly 2. The **Omitting Types Theorem** guarantees that any non-isolated type can be omitted in a countable model; conversely, isolated types must be realized. The argument stops at three: Ehrenfeucht's example — a dense linear order with an increasing sequence of constants — has exactly 3 countable models.

Vaught's theorem motivates **Vaught's conjecture**, one of the most important open problems in model theory: must the number of countable models of a complete theory be either at most ℵ₀ or exactly 2^ℵ₀? (Under the continuum hypothesis these are the only options anyway; the question is non-trivial when CH fails.) The conjecture has been proved for special classes of theories (ω-stable theories, o-minimal theories) but remains open in general. Vaught's theorem is thus the opening move in a deep classification project for first-order structures, revealing that the spectrum of countable models obeys unexpectedly rigid constraints.
