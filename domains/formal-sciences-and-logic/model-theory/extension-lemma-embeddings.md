---
id: extension-lemma-embeddings
title: Extension Lemma for Embeddings
domain: formal-sciences-and-logic
course: model-theory
prerequisites:
- id: existential-closure-homomorphism
  type: hard
- id: diagram-expansion-by-constants
  type: hard
- id: compactness-theorem-model-theory
  type: soft
builds-toward:
- universal-homogeneous-models
- amalgamation-construction-extensions
tags:
- extension
- embedding
- homomorphism-extension
- partial-map
stage: expert
status: validated
---

# Extension Lemma for Embeddings

## Core Idea
The extension lemma states that a partial embedding f: A → M (where A ⊂ M) can be extended to an embedding of a larger set into a sufficiently large structure. This is proved using the compactness theorem applied to the diagram of M with constants for elements of A. Extension lemmas are foundational for all amalgamation constructions.

## How It's Best Learned
Prove the extension lemma from compactness for a specific example: extending an embedding of Q into itself to an embedding of an algebraic extension.

## Common Misconceptions
- Extending f means finding room for m inside N. (N may have no room. The identity map on {0, 1}, from (ℚ, <) into (ℤ, <), cannot be extended to 1/2 inside ℤ, though it can inside the larger order ℚ.)
- The image of the new element is forced. (It must stand in the same atomic relations to the image of A as m does to A, and usually many points qualify. In the example, any point strictly between the images of 0 and 1 will do.)
- The extended map automatically preserves all first-order formulas. (The lemma produces an embedding, which preserves atomic facts. Preserving every formula needs more, such as working with the elementary diagram.)

## Questions

```yaml
- question: "You have a partial embedding f: A → N (where A ⊂ M) and want to extend it to include a new element m ∈ M \\ A. What does the extension lemma guarantee?"
  type: multiple-choice
  options:
    - "That m itself embeds into N directly, without any modification to N"
    - "That there exists an extension N' ⊇ N containing an element that plays the role of m"
    - "That f can always be extended to a full automorphism of M"
    - "That the extension is possible only if A is an algebraically closed substructure"
  answer: 1
  explanation: "The extension lemma does not promise that N already contains a copy of m — N may need to be extended. The conclusion is that some N' ⊇ N exists in which the extended embedding lands. This is the key: you get a larger target structure, not a free embedding into the original one. The compactness argument constructs N' by showing the type of m over A is finitely satisfiable in extensions of N, then invoking compactness to guarantee a model."

- question: "What role does compactness play in the proof of the extension lemma?"
  type: multiple-choice
  options:
    - "It guarantees that the diagram of any infinite structure is equivalent to a finite one"
    - "It allows inferring satisfiability of the full type of m over A from satisfiability of each finite subset"
    - "It ensures that every embedding extends to an automorphism of a sufficiently large structure"
    - "It eliminates the need for constants in the diagram expansion"
  answer: 1
  explanation: "The type of m over A is an infinite set of atomic and negated-atomic conditions. Compactness says: if every finite subset is satisfiable, the whole set is satisfiable. Since each finite fragment of the type can be satisfied in some extension of N (using that f already embeds A correctly), compactness delivers a model satisfying all conditions at once — that model is N'. Without compactness you could only extend finitely many conditions at a time."

- question: "The extension lemma provides a 'local-to-global' principle: small, one-element extensions guaranteed by compactness can be iterated to build a global isomorphism between countable structures."
  type: true-false
  answer: false
  explanation: "Each step of the compactness version may pass to a larger target N′ ⊇ N, so iterating it embeds M into some extension of N; it does not give an isomorphism between two fixed countable structures. The back-and-forth method needs every one-element extension to land inside the given structures, which is an extra property of those structures (for countable dense linear orders without endpoints, density and the lack of endpoints supply it)."

- question: "The extension lemma guarantees that a partial embedding f: A → N can always be extended within the same structure N, without passing to a larger structure."
  type: true-false
  answer: false
  explanation: "This is the key misreading to avoid. The lemma guarantees an extension into some N' that extends N — it does not promise the extension lands inside the original N. In general, N may not contain the necessary element. The construction produces a new structure N' ⊇ N. Requiring the extension to stay in N would be a much stronger (and often false) claim."

- question: "Why does building a global isomorphism via back-and-forth require a one-element extension inside the given structures at every stage, not just once?"
  type: short-answer
  answer: "Each stage of back-and-forth produces a new partial isomorphism that is larger than the previous one, with new elements on both sides. At each stage the current partial map must be extended by one more element, and the new partner must be found inside the given structure itself, not in a larger extension as the compactness version of the extension lemma allows. If the extension failed at any stage — if some element could not be matched — the construction would halt and no total isomorphism would result. The entire argument is a countable iteration, and its validity rests on the extension being possible at each step."
  explanation: "This is why one-element extension properties are foundational for amalgamation and homogeneity results: those constructions are essentially back-and-forth arguments, and the extension step is the engine that makes every local extension work. A single failure would break the transfinite induction."
```

## Explainer

You already know the **diagram** of a structure M: the set of all atomic and negated-atomic sentences true in M when constants are introduced for each element. You also know that an **embedding** f: A → M is an injective map that preserves the truth of atomic formulas — it is a way of copying A faithfully into M. The extension lemma asks: given a partial embedding of a subset A of M into another structure N, can you extend it to embed a *larger* subset of M into some extension of N? The answer is yes, provided you choose N generously enough, and the proof uses compactness in a clean and instructive way.

Here is the argument. Suppose f: A → N is an embedding of A (a subset of M) into N. You want to extend f to include a new element m ∈ M \ A. Introduce a new constant symbol c for m. Consider the **diagram of M expanded by A-constants**: all atomic and negated-atomic sentences about M using names for elements of A. Now form the set T of sentences that includes the existential consequences of this diagram — specifically, the type of m over A, expressing all the atomic relationships between m and the named elements of A. Ask whether T together with the diagram of N (reading each A-constant as its image under f) is satisfiable. By the assumption that f embeds A into N, N already satisfies all the conditions on the A-constants. Each finite subset of the combined set mentions only finitely many conditions on m and is satisfiable in some extension of N. Compactness then guarantees a model of the whole set, giving an extension N' of N that contains an element playing the role of m.

The lemma's power comes from iteration: you can extend one element at a time, and a back-and-forth argument (alternating extensions from each side) builds **isomorphisms** between models. This is the engine behind proving that two countable homogeneous structures that realize the same types are isomorphic — there, each extension must land inside the given structures, which is more than the compactness version of the lemma provides. The result is also the foundation for **amalgamation** constructions: given two structures that each extend a common base A, you can amalgamate them into a single structure containing both, by applying the extension lemma to the pushout diagram.

Think of the extension lemma as the "local-to-global" principle of model theory. Globally building a large embedding or isomorphism is hard to guarantee directly. But locally — one element at a time — compactness ensures you can always take one more step. The art of model-theoretic construction is arranging these local steps into a coherent transfinite or back-and-forth procedure that reaches the globally desired structure.

