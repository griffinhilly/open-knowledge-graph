---
id: automorphism-groups-of-models
title: Automorphism Groups and Their Structure
domain: formal-sciences-and-logic
course: model-theory
prerequisites:
- id: model-theory-basics
  type: hard
- id: type-spaces-and-stone-topology
  type: soft
- id: group-definition-examples
  type: soft
- id: group-definition-and-examples
  type: soft
builds-toward:
- homogeneous-models-realization
- strongly-minimal-and-geometry
tags:
- automorphisms
- group-structure
- orbits
stage: expert
status: validated
---

# Automorphism Groups and Their Structure

## Core Idea
The automorphism group Aut(M) of a model M consists of all bijections from M to itself that preserve the structure. The orbits of this group action on n-tuples partition the complete types realized in M. The structure of automorphism groups encodes information about types, definable subgroups, and stability properties of the model.

## How It's Best Learned
Compute Aut(M) for a few orders and compare orbits with types. In (ℤ, <) the automorphisms are the translations x ↦ x + k, so all elements form one orbit. In (ℕ, <) each element is definable (0 is the least element, 1 the next, and so on), so only the identity is left. Then prove that elements in one orbit always share a type.

## Common Misconceptions
- Elements with the same complete type always lie in the same orbit. (That holds in homogeneous models. In the order made of a copy of ℚ followed by a copy of ℝ, every element has the same type, but no automorphism moves a point of the ℚ part into the ℝ part: the first has countably many points below it, the second uncountably many.)
- An automorphism must fix the elements named by constants and nothing else. (It must fix every element definable without parameters. The order on ℕ has no constants, yet its only automorphism is the identity.)
- Elementarily equivalent models have the same automorphism group. (The order ℤ and the order made of two copies of ℤ, one after the other, are elementarily equivalent. The first has automorphism group ℤ; the second has ℤ × ℤ, one translation for each copy.)

## Questions

```yaml
- question: "In a sufficiently homogeneous model M, elements a and b realize the same complete 1-type if and only if:"
  type: multiple-choice
  options:
    - "They satisfy the same atomic formulas that contain no parameters"
    - "There exists an automorphism σ ∈ Aut(M) with σ(a) = b"
    - "They have the same cardinality of definable sets containing them"
    - "Their types are isolated points in the Stone space of complete types"
  answer: 1
  explanation: "The orbit-type correspondence says exactly this: two elements are in the same Aut(M)-orbit if and only if they realize the same complete type (in a homogeneous model). An automorphism preserves all formulas, so if σ(a) = b, then a and b satisfy exactly the same formulas — they are logically indistinguishable. The other options describe related but distinct notions that do not capture the orbit-type equivalence."

- question: "A model M has Aut(M) = {id} — only the identity automorphism exists. What does this imply about the types realized in M?"
  type: multiple-choice
  options:
    - "M is a minimal model with no proper elementary substructure"
    - "If M is also homogeneous, every two distinct elements of M realize different complete 1-types"
    - "M is ω-categorical, with essentially one countable realization up to isomorphism"
    - "The theory of M is complete and ω-stable"
  answer: 1
  explanation: "Such a model is called rigid: every orbit is a single element. In a homogeneous model, elements with the same complete type lie in the same orbit, so in a rigid homogeneous model distinct elements realize different 1-types. Without homogeneity this fails: there are rigid dense linear orders, and in a dense linear order every element has the same 1-type. Rigidity alone implies none of options A, C or D."

- question: "If Aut(M) acts transitively on the elements of M (every element can be mapped to every other), then different elements realize different complete 1-types."
  type: true-false
  answer: false
  explanation: "This is exactly backwards. Transitivity of the action means every pair of elements lies in the same orbit — which by the orbit-type correspondence means they ALL realize the SAME complete 1-type. A transitive action signals maximal indistinguishability among elements, not maximal distinctness. A rich automorphism group corresponds to few distinct types, not many."

- question: "A model in which every individual element is the unique solution to some parameter-free formula can only have the trivial automorphism (the identity)."
  type: true-false
  answer: true
  explanation: "An automorphism must preserve all formulas and their satisfaction. If element a is the unique element satisfying some parameter-free formula φ(x), then any automorphism σ must satisfy: M ⊨ φ(a) iff M ⊨ φ(σ(a)), which forces σ(a) = a. When every element is individually 'named' by a formula, no non-trivial permutation can preserve structure — the group collapses to {id}."

- question: "Why does studying Aut(M) tell you about the complete types realized in M? Explain the key correspondence in your own words."
  type: short-answer
  answer: "An automorphism is a structure-preserving bijection, so if σ(a) = b, then a and b satisfy exactly the same formulas — they are logically indistinguishable from inside the model. Conversely, in a homogeneous model, if a and b have the same complete type (satisfy all the same formulas), you can build an automorphism mapping one to the other. So the orbits of Aut(M) acting on elements partition the elements by their complete types: same orbit ↔ same type. A large automorphism group means many elements share types (high symmetry); a small one means few elements can be swapped (in the extreme, the model is rigid)."
  explanation: "The key insight is that automorphisms are exactly the logical symmetries of M — they cannot distinguish elements that the model's formulas cannot distinguish. This makes the group action a perfect algebraic surrogate for the logical notion of type-equivalence, allowing tools from group theory to be applied to questions about definability and types."
```

## Explainer

You already know from model theory basics that a model is a set equipped with interpretations for the function and relation symbols of a language. An **automorphism** of M is a bijection σ: M → M that preserves all of this structure: for every relation symbol R and every tuple ā, M ⊨ R(ā) if and only if M ⊨ R(σ(ā)). Automorphisms are exactly the symmetries of M — they rearrange elements while leaving all logical properties intact.

The collection of all automorphisms of M forms a group under composition, called **Aut(M)**. Composition is associative, the identity map is always an automorphism, and each automorphism has an inverse. From your optional prerequisite on group definitions, you know these are precisely the group axioms. What is new here is that Aut(M) is not just any abstract group — it is a group acting on M by permutation, and this action has deep logical content.

The key theorem connects automorphisms to types. Two elements a and b in M realize the **same complete type** (the same set of formulas they satisfy) if and only if there exists an automorphism σ ∈ Aut(M) such that σ(a) = b — at least in sufficiently homogeneous models. More generally, the **orbits** of the action of Aut(M) on n-tuples from M correspond exactly to the complete n-types realized in M. Elements in the same orbit are logically indistinguishable from the model's internal perspective; elements in different orbits are distinguished by some formula.

This orbit-type correspondence gives Aut(M) diagnostic power. If Aut(M) acts transitively on all pairs of realizations of a given type (every element can be mapped to every other), the model is called **homogeneous** in a strong sense. A model with a very small automorphism group (e.g., a rigid model with only the identity) has very small orbits, but its elements need not have distinct types unless the model is also homogeneous: a rigid dense linear order has only one 1-type. Conversely, a rich automorphism group signals high symmetry and often stability: in the theory of algebraically closed fields, the automorphism group of the algebraic closure of Q is enormous, corresponding to the large number of types over Q that can be automorphically interchanged. Studying Aut(M) is thus studying the "degree of indistinguishability" baked into the model — a precise, algebraic measure of how much structure the first-order theory can pin down.
