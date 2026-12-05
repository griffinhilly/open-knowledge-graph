---
id: finite-axiomatization-and-completeness
title: Finite Axiomatizability and Complete Theories
domain: formal-sciences-and-logic
course: model-theory
prerequisites:
- id: complete-first-order-theories
  type: hard
- id: compactness-theorem-model-theory
  type: soft
builds-toward:
- undecidability-and-godel
- quantifier-elimination-decidability
tags:
- axiomatization
- completeness
- finiteness
stage: expert
status: validated
---

# Finite Axiomatizability and Complete Theories

## Core Idea
Many natural theories are not finitely axiomatizable: Peano arithmetic, the theory of algebraically closed fields, and ZFC all require infinitely many axioms as first-order theories. A complete theory with a finite (or just computable) list of axioms is decidable; the converse fails, since ACF₀ is complete and decidable but not finitely axiomatizable. The compactness theorem shows finite axiomatizability implies uniformity of model structure.

## How It's Best Learned
Use compactness to reduce the question to one list of axioms: if T is finitely axiomatizable, then a finite subset of any given axiom list for T already axiomatizes it. For ACF₀, take any finite set of its axioms and find a model that is not of characteristic 0, such as the algebraic closure of the field with p elements for a large enough prime p.

## Common Misconceptions
- A theory presented by infinitely many axioms cannot be finitely axiomatizable. (What matters is whether some finite set has the same consequences. The set of all theorems of group theory is infinite, yet the group axioms axiomatize it.)
- A finitely axiomatizable theory is complete. (Group theory is finitely axiomatizable but leaves "the group is abelian" undecided.)
- Since each sentence "there are at least n elements" is a single finite sentence, the theory of infinite sets is finitely axiomatizable. (No finite set of these sentences forces infinity, since any finite subset holds in a large enough finite set. By the compactness test, the theory has no finite axiomatization.)

## Questions

```yaml
- question: "A logician claims that Peano arithmetic (PA) can be replaced by a finite set of equivalent axioms. What refutes this claim?"
  type: multiple-choice
  options:
    - "The compactness theorem says PA is incomplete, so it cannot be finitely axiomatized"
    - "By compactness, any finite equivalent could be drawn from PA's own axioms; but PA proves the consistency of each finite subset of its axioms, so that subset would prove its own consistency, which Gödel's second incompleteness theorem forbids"
    - "The compactness theorem applies only to uncountable languages, and PA is countable"
    - "Compactness implies PA is categorical, meaning all its models are isomorphic to the standard natural numbers"
  answer: 1
  explanation: "Suppose PA were equivalent to a finite set F. Each sentence of F is a theorem of PA, and proofs use only finitely many axioms, so some finite subset F₀ of PA's axioms proves F, and with it everything PA proves. PA proves the consistency of each finite subset of its axioms (the reflection principle), so F₀ would prove its own consistency. Gödel's second incompleteness theorem rules this out for a consistent theory of this strength. A tempting alternative fails: adding a constant c with c > 0, c > 1, c > 2, ... and applying compactness gives a model with a non-standard element, but PA itself has such models, so the induction scheme does not exclude them."

- question: "A theory T is complete and finitely axiomatizable. What follows from these two properties together?"
  type: multiple-choice
  options:
    - "T has only finitely many models up to isomorphism"
    - "T is decidable — there is an algorithm to determine, for any sentence φ, whether T ⊢ φ"
    - "T is categorical — all models of T are isomorphic to each other"
    - "T has no infinite models"
  answer: 1
  explanation: "A complete theory with a finite (or just computable) list of axioms is decidable: enumerate all proofs from the axioms. Since T is complete, for any sentence φ, either a proof of φ or a proof of ¬φ will eventually appear — giving a decision procedure. The converse fails: ACF₀ is complete and decidable but not finitely axiomatizable. Categoricity (all models isomorphic) and finiteness of models are separate, stronger conditions that don't follow. Many complete, finitely axiomatizable theories have infinitely many non-isomorphic models."

- question: "The theory of algebraically closed fields of characteristic 0 (ACF₀) is complete but requires infinitely many axioms because each degree n requires its own axiom asserting that every degree-n polynomial has a root."
  type: true-false
  answer: true
  explanation: "ACF₀ is indeed complete (proved by Tarski via quantifier elimination) but not finitely axiomatizable. It requires: (1) the field axioms (finitely many); (2) for each n ≥ 1, the axiom 'every monic polynomial of degree n has a root' (infinitely many); (3) for each prime p, the axiom 'the characteristic is not p' (infinitely many). The infinite axiom schemes are not redundant — they jointly pin down model structure precisely enough to make the theory complete."

- question: "A finitely axiomatizable theory cannot have any infinite models, since finitely many axioms can only describe structures of bounded size."
  type: true-false
  answer: false
  explanation: "This is a common misconception. Finitely many axioms can — and typically do — have infinite models. The group axioms (three sentences) have infinite models. The field axioms have infinite models like ℝ and ℂ. The compactness theorem actually shows the opposite: if a finite theory has arbitrarily large finite models, it must have an infinite model. What finite axiomatizability constrains is the logical structure of the theory, not the size of its models."

- question: "Explain why Peano arithmetic cannot be finitely axiomatized, and why the simple compactness argument with non-standard models does not by itself prove it."
  type: short-answer
  answer: "By compactness, if PA were finitely axiomatizable, some finite subset F of its own axioms would already prove every theorem of PA. PA proves the consistency of each finite subset of its axioms (the reflection principle), so F would prove its own consistency. Gödel's second incompleteness theorem forbids this for a consistent theory that contains enough arithmetic, so no such F exists. The simple argument adds a constant c with c > 0, c > 1, c > 2, ... and uses compactness to get a model of F with a non-standard element. That proves nothing here, because PA itself has such non-standard models. Induction on 'x < c' gives no contradiction, since in a non-standard model every standard number is below c."
  explanation: "Compactness does real work in the correct proof: it reduces any finite axiomatization to a finite subset of PA's own axioms. What it cannot do alone is show that such a subset is weaker than PA, that is, that some model of the subset fails an axiom of PA. The consistency argument above shows this indirectly. The infinite induction scheme does genuine logical work that no finite part of it can do."
```

## Explainer

You know that a **complete theory** is one that decides every first-order sentence: for every sentence φ, either T ⊢ φ or T ⊢ ¬φ. And you know from compactness that if every finite subset of an infinite set of sentences has a model, then the whole set has a model. These two tools together let us ask a sharp question: when can a theory be captured by finitely many axioms, versus requiring an infinite axiom scheme?

Consider the theory of **groups**: three axioms (associativity, identity, inverses) — finitely axiomatizable. Now consider **Peano arithmetic (PA)**: the axioms include the induction scheme, which is an infinite family of axioms (one for each formula φ(x) — "if φ(0) and ∀x(φ(x) → φ(x+1)) then ∀x φ(x)"). Can we replace all of these with finitely many axioms? The answer is no, but compactness alone does not show it. A tempting argument adds a constant c and the axioms c > 0, c > 1, c > 2, …; each finite subset is satisfiable (by ordinary arithmetic with c set to a large integer), so by compactness the whole set has a model with an element larger than all standard naturals — a **non-standard model**. But PA itself has such non-standard models, so the induction scheme does not rule them out, and the argument proves nothing. The working proof uses compactness only to reduce a finite axiomatization to a finite subset F of PA's own axioms. PA proves the consistency of each such subset, so F would prove its own consistency, which Gödel's second incompleteness theorem forbids.

The classical result runs one way: **a complete theory with a finite (or just computable) list of axioms is decidable**. If T is complete and finitely axiomatized, you can decide any sentence φ by running through all proofs from the finite axioms; since T is complete, eventually either a proof of φ or a proof of ¬φ will appear. The converse fails: ACF₀, discussed below, is complete and decidable but not finitely axiomatizable.

A theory that *is* finitely axiomatizable tends to have uniform models: the finite axioms bound the variation in model structure. Compactness makes this precise — if a finite theory has arbitrarily large finite models, it has an infinite model, so the models form a coherent infinite family. The theory of **algebraically closed fields of characteristic 0** (ACF₀) is complete but not finitely axiomatizable: it requires the axiom scheme "every polynomial of degree n has a root" for each n, plus infinitely many axioms ruling out characteristic p > 0. These infinite axiom schemes are not mere technical overhead — they are what allows the theory to pin down model structure with enough precision to be complete.
