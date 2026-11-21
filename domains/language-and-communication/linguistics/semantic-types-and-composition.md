---
id: semantic-types-and-composition
title: Semantic Types and Compositional Meaning
domain: language-and-communication
course: linguistics
prerequisites:
- id: typed-feature-structures
  type: soft
- id: compositional-semantics
  type: hard
- id: selectional-restrictions
  type: soft
builds-toward:
- formal-semantics-of-tense
- formal-semantics-of-modality
- scope-and-binding-formally
tags:
- semantics
- type-theory
- composition
stage: advanced
status: validated
---
# Semantic Types and Compositional Meaning

## Core Idea
In type theory, linguistic expressions are assigned types (e.g., t for truth values, e for individuals, ⟨e,t⟩ for properties). Meaning is computed by applying typed functions systematically, ensuring only well-typed combinations are possible.

## How It's Best Learned
Assign a type to every word in "Every student runs" and draw the tree with a type at each node. Combine daughters by function application until the root reaches t, writing the lambda term beside each type. Then try a bad combination, such as applying "runs" to another ⟨e,t⟩ predicate, and see exactly where type-checking fails.

## Common Misconceptions
- Type ⟨e,t⟩ belongs to verbs. (It is the type of any one-place predicate: intransitive verbs like "runs", common nouns like "student", and predicative adjectives like "tall".)
- A quantifier phrase such as "every student" has type e because it can be a subject. (It has type ⟨⟨e,t⟩,t⟩, and the determiner "every" on its own has type ⟨⟨e,t⟩,⟨⟨e,t⟩,t⟩⟩.)
- The function is whichever word comes first. (The types decide which daughter is the function: in "Maria runs" the predicate on the right applies to the subject on the left.)
- A type mismatch means the sentence is ungrammatical. (A mismatch in a well-formed sentence, such as a quantifier in object position, signals that an extra step is needed, such as quantifier raising or type shifting.)

## Questions

```yaml
- question: "An intransitive verb like 'runs' denotes a property — a function that takes an individual and returns a truth value. What semantic type does 'runs' have?"
  type: multiple-choice
  options: ["t", "e", "⟨e,t⟩", "⟨t,t⟩"]
  answer: 2
  explanation: "⟨e,t⟩ is the type of a function from individuals (type e) to truth values (type t). 'Runs' takes an entity — say, Maria — and returns true or false depending on whether that entity runs. This is the canonical type for one-place predicates."

- question: "A quantifier phrase like 'nearly every student' has the same semantic type as a simple predicate like 'runs', namely ⟨e,t⟩."
  type: true-false
  answer: false
  explanation: "Quantifiers are higher-order: they take a property (type ⟨e,t⟩) and return a truth value (type t), giving them type ⟨⟨e,t⟩,t⟩. 'Every student runs' composes by applying the quantifier to the predicate, not by applying a predicate to an entity. Treating quantifiers as type ⟨e,t⟩ would collapse the distinction between predicates and determiners."

- question: "What role does the type system play in compositional semantics — why does assigning types to expressions matter for computing sentence meanings?"
  type: short-answer
  answer: "Types constrain which expressions can combine: a function of type ⟨σ,τ⟩ can only apply to an argument of type σ, yielding a value of type τ. This prevents meaningless combinations and specifies exactly how meanings compose step by step, making the derivation of sentence meaning fully explicit and mechanically verifiable."
  explanation: "Without types, we could try to combine any two expressions, but many such combinations would be semantically ill-formed (e.g., applying a truth value to another truth value). Types make compositionality precise: each application step is licensed by a type-matching rule, so the system can compute complex meanings — including quantifier scope — in a principled way."
```

## Explainer

If you have studied compositional semantics, you already know the core principle: the meaning of a complex expression is built from the meanings of its parts plus the rules for combining them. Semantic type theory is the formal scaffolding that makes this precise. Every expression in the language is assigned a type, and types determine what can combine with what — just as type systems in programming languages prevent you from multiplying a string by a boolean.

The basic types are just two: **e** (entities — individuals in the domain of discourse, like people, places, or objects) and **t** (truth values — true or false). Everything else is a function type built from these. A one-place predicate like "runs" has type ⟨e,t⟩: give it an entity and you get a truth value. The sentence "Maria runs" composes by applying the ⟨e,t⟩ function to the entity Maria (type e), returning a truth value — which is exactly what a sentence denotes.

Quantifier phrases reveal why higher-order types are necessary. "Every student" does not denote an individual; it denotes a set of properties (the determiner *every* on its own denotes a relation between sets). Formally, it has type ⟨⟨e,t⟩,t⟩ — a function that takes a property (type ⟨e,t⟩) and returns a truth value. "Every student runs" is parsed as applying the ⟨⟨e,t⟩,t⟩ quantifier to the ⟨e,t⟩ predicate. The type-matching rule licenses this combination and predicts the output type (t), confirming that the result is a truth-evaluable sentence. This is the key insight you would miss if you treated quantifiers as ordinary noun phrases.

Composition proceeds by function application: wherever you have a function of type ⟨σ,τ⟩ adjacent to an argument of type σ, apply the function to the argument and obtain something of type τ. The type system is what lets you track this mechanically across an arbitrarily complex sentence. If a combination fails type-checking — say, you try to apply a truth value to a predicate — that is a formal signal that the expressions do not compose in the intended way, which may indicate a scope ambiguity or a syntactic mismatch.

Building from compositional semantics, the type-theoretic framework extends naturally to tense, modality, and quantifier scope — topics you will encounter next. In each case, the strategy is the same: assign types carefully to new expression classes, specify the composition rules, and let the machinery derive sentence meanings bottom-up from lexical entries. The power of the approach lies in its generativity: a small set of types and rules can produce meanings for an unlimited range of sentences.
