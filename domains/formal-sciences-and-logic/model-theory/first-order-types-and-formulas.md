---
id: first-order-types-and-formulas
title: First-Order Types and Partial Descriptions
domain: formal-sciences-and-logic
course: model-theory
prerequisites:
- id: complete-first-order-theories
  type: hard
- id: set-membership-and-notation
  type: soft
builds-toward:
- type-spaces-and-stone-topology
- type-realization-and-omission
tags:
- type
- partial type
- n-type
- consistency
- formula set
stage: advanced
status: validated
---

# First-Order Types and Partial Descriptions

## Core Idea
An n-type p(x₁,...,xₙ) over a theory T is a set of formulas in n free variables consistent with T. Types formalize 'partial descriptions' of elements: they capture which formulas are satisfied by those elements. Realized types correspond to actual n-tuples in models; omitted types correspond to 'gaps' where the described n-tuple does not exist.

## How It's Best Learned
Compute types by hand in dense orders. Over the parameter set {0} in (ℚ, <), there are exactly three complete 1-types, given by x < 0, x = 0 and x > 0, and each is isolated by that formula. Then write the set of formulas q < x and x < r for all rationals q < √2 < r: ℝ realizes it with √2, while ℚ omits it.

## Common Misconceptions
- Every consistent type is realized in every model of T. (When T is complete, isolated types are, but others can be omitted. The cut at √2, described by q < x and x < r for rationals q < √2 < r, is consistent with the theory of (ℚ, <) with rational parameters, yet no rational satisfies all of it.)
- Elements with the same complete type must be equal. (In (ℚ, <), every element has the same complete 1-type over the empty set.)
- A type is consistent when each of its formulas is consistent with T. (Every finite subset must be consistent with T at once. In DLO, x < y and y < x are each consistent, but not together.)

## Questions

```yaml
- question: "Theory T, in a countable language, is complete. A set of formulas p(x) = {φ₁(x), φ₂(x), φ₃(x), ...} with infinitely many formulas is consistent with T, but some countable model M of T has no element satisfying all formulas in p simultaneously. What can we conclude?"
  type: multiple-choice
  options:
    - "p(x) is inconsistent with T, since no model realizes it"
    - "p(x) is a complete type, since T is complete and decides every formula"
    - "p(x) is a consistent partial type that M omits — when such omission is possible is characterized by the Omitting Types Theorem"
    - "p(x) cannot exist for a complete theory, since every model of a complete theory realizes all consistent types"
  answer: 2
  explanation: "Consistency with T means every finite subset of p(x) is satisfiable in some model of T — but this doesn't imply simultaneous satisfaction by a single element of every model. A model with no element satisfying all of p *omits* p. Some model always realizes a consistent type (add a new constant c and take a countable model of T together with p(c)), so no consistent type is omitted in every countable model. The Omitting Types Theorem characterizes exactly when this is possible: a consistent type p(x) can be omitted in a countable model if and only if p is not 'isolated' (not implied by any single formula consistent with T). This shows that non-isomorphic countable models of the same complete theory can exist — they differ in which types they realize."

- question: "In which sense does a complete 1-type over T give a 'finer' description of an element than any single formula φ(x) consistent with T?"
  type: multiple-choice
  options:
    - "A complete type is a single formula that uniquely identifies an element, while φ(x) may be satisfied by many elements"
    - "A complete type is a maximal consistent set of formulas — for every formula ψ(x), either ψ or ¬ψ is in the type — so it decides every first-order question about the element"
    - "A complete type includes second-order formulas that describe the element's role in all possible models, not just in T"
    - "A complete type assigns a probability to each formula being satisfied, unlike a single formula which is all-or-nothing"
  answer: 1
  explanation: "A complete 1-type is a maximal consistent set of first-order formulas: for every formula φ(x) in the language of T, either φ or ¬φ is in the type. This means the type settles every first-order question about the element — no formula in the language is left undecided. A single formula φ(x) may be satisfied by many structurally different elements; the complete type pins down the element as precisely as the first-order language allows. Two elements have the same complete type if and only if the theory T cannot distinguish them using any first-order formula."

- question: "If two elements a and b in models of the same complete theory T have the same complete 1-type, then T cannot distinguish them using any first-order formula."
  type: true-false
  answer: true
  explanation: "This is the definition of having the same complete type. A complete 1-type is the collection of all formulas (in the language of T) satisfied by an element. If a and b have identical complete types, then for every formula φ(x), φ(a) is true iff φ(b) is true — T's language has no formula that holds for a but not b, or vice versa. Note this does not mean a and b are the same element, or even in the same model — it means that within the descriptive reach of T's first-order language, they are indistinguishable."

- question: "A complete type over a theory T is just a single formula φ(x) such that T ⊢ ∀x(φ(x) → ψ(x)) for every other formula ψ(x) consistent with T."
  type: true-false
  answer: false
  explanation: "A complete type is not a single formula but a maximal consistent *set* of formulas — typically infinite. The description 'T ⊢ ∀x(φ(x) → ψ(x)) for all consistent ψ' would describe an *isolated* type (one implied by a single formula), which is a special case. Most complete types are not isolated — they cannot be generated by any single formula. The Omitting Types Theorem turns on exactly this distinction: in a countable language, non-isolated types can be omitted in countable models, while, when T is complete, isolated types are realized in every model of T. Confusing a type with a single formula misses the fundamentally infinitary character of type theory."

- question: "What is the difference between a realized and an omitted type, and why does this distinction show that two models of the same complete theory need not be isomorphic?"
  type: short-answer
  answer: "A type p(x) is realized in model M if some element a ∈ M satisfies every formula in p simultaneously. It is omitted if no such element exists in M. Since a complete theory T can have consistent types that are not realized in every model — the Omitting Types Theorem characterizes when this is possible — two models of T can differ in which types they realize. If model M₁ realizes type p but model M₂ omits it, then M₁ has an element with a specific 'description' that M₂ lacks entirely, so M₁ and M₂ cannot be isomorphic: an isomorphism would have to map the element realizing p in M₁ to something in M₂, but no element of M₂ satisfies p."
  explanation: "This is one of the core reasons that first-order theories can have non-isomorphic models (beyond the trivial reason of different cardinalities). Even among countable models of the same complete theory, type realization and omission creates structural diversity. Classifying which types are realized in which models — and constructing models that realize all types (saturated models) or omit specific ones — is a central technique in model theory."
```

## Explainer

From your work on complete first-order theories, you know that a theory T is the set of all sentences true in some class of structures, and that a complete theory decides every sentence one way or the other. But sentences only describe *global* truths about a structure — they say nothing about specific elements. A **type** is the local analogue: it captures everything a theory can say about particular elements. An **n-type** p(x₁, ..., xₙ) over a theory T is a set of first-order formulas with n free variables, consistent with T as a whole (every finite subset is satisfiable together in some model of T), that describes what n particular elements of a model might look like from the theory's perspective.

Think of a concrete example: let T be the complete theory of the real number field. The 1-type of a particular real number r is the collection of all formulas φ(x) that r satisfies — things like "x > 0," "x² < 2," "x ≠ 1/3," and infinitely many more. Two real numbers have the same type if and only if the theory cannot distinguish them using any formula. A **complete type** is a maximal consistent set: for every formula φ(x), either φ or ¬φ is in the type. Complete types are the finest possible descriptions — they pin down an element as precisely as the language of T allows. A **partial type** is any consistent subset of a complete type, a description that leaves some questions open.

The distinction between **realized** and **omitted** types is where the theory becomes interesting. A type p(x) is *realized* in a model M if some element a ∈ M satisfies every formula in p simultaneously. It is *omitted* if no such element exists in M, even though p is consistent with T. Some types are consistent with T yet omitted in some countable model — for a complete theory in a countable language, the **Omitting Types Theorem** shows this happens exactly for the non-isolated types. This shows that models of the same complete theory can differ structurally: they realize different types over T, giving rise to non-isomorphic models. Constructing models that omit certain types (or realize all types) is a fundamental model-theoretic technique.

All complete n-types consistent with T are collected into the **type space** Sₙ(T). This space carries a natural topology — the Stone topology — where basic open sets correspond to types containing a given formula. The size and complexity of Sₙ(T) directly measures how many distinct "possible behaviors" n-tuples of elements can exhibit according to T. Counting types turns out to be a deep invariant: if the type spaces are small (at most countable over every countable parameter set), the theory is **ω-stable**, a strong form of **stability**, with strong structural properties. If type spaces can be maximal, the theory is unstable and far more combinatorially complex. Types thus bridge the microscopic (what does this specific element look like?) and the macroscopic (how complex is this theory overall?) — making them the central currency of model-theoretic classification.
