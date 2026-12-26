---
id: logical-equivalence-intro
title: Logical Equivalence
domain: formal-sciences-and-logic
course: reasoning-and-proof
prerequisites:
  - id: truth-tables-introduction
    type: hard
  - id: converse-inverse-contrapositive-intro
    type: hard
  - id: biconditional-statements-intro
    type: soft
builds-toward:
  - logical-equivalence
  - logical-equivalence-propositional
  - logical-equivalences
  - propositional-logic-introduction
tags: [equivalence, logic, truth-tables, tautology]
stage: abstract-reasoning
status: validated
---

# Logical Equivalence

## Core Idea
Some sentences look different and still say the same in every case. Logic calls them “logically equivalent.” To test two sentences, make a table for each and compare the last columns. If every row agrees, one may stand for the other. One different row is enough to say no. For example, “not both” equals “the one is missing, or the other is missing.”

## How It's Best Learned
1. Take these two sentences:
“It is not true that it is cold and wet.”
“It is not cold, or it is not wet.”
2. Let P be “it is cold” and Q be “it is wet.”
3. Write the four cases: TT, TF, FT, FF. T means true, and F means false.
4. The first sentence gives F, T, T, T. The second gives F, T, T, T too. All four agree, so they are equivalent.
5. Now compare “It is not cold, and it is not wet.” It gives F, F, F, T. It differs in the second row: cold and dry.
6. Say that row as a little scene.

Stuck? Ask of each sentence: in which case is it false? Equivalent sentences are false in the same cases.

## Common Misconceptions
- “Equivalent sentences look alike.” “If it rains, we stay in” and “It does not rain, or we stay in” look different and agree in every case.
- “Three rows of four agree, so they are nearly the same.” Nearly does not count. One row can be just the case that matters.
- “‘Not (P and Q)’ is ‘not P and not Q.’” The second is stricter. “Not both” leaves room for one of them.
- “Equivalent means that nothing is different.” In logic only true and false count. Tone and stress can still differ.
- “‘If P, then Q’ means ‘if Q, then P.’” One can be true while the other is false.

## Questions

```yaml
- question: "Which sentence is logically equivalent to “If the alarm rings, the dog barks”?"
  type: multiple-choice
  options:
    - "If the dog barks, the alarm rings."
    - "If the alarm does not ring, the dog does not bark."
    - "The alarm does not ring, or the dog barks."
    - "The alarm rings, and the dog barks."
  answer: 2
  explanation: "Both are false in one case only: the alarm rings and the dog is quiet. In signs: P → Q ≡ ¬P ∨ Q. The other sentences are false in other cases. For example, a dog that barks at a cat breaks “If the dog barks, the alarm rings.”"

- question: "Two sentences agree in three of the four rows of their tables. So they are logically equivalent."
  type: true-false
  answer: false
  explanation: "They have to agree in every row. The one row in which they differ is a case where one is true and the other false."

- question: "Write ¬(P ∨ Q) without parentheses, and check it with a table."
  type: short-answer
  answer: "¬P ∧ ¬Q. The columns for TT, TF, FT, FF: P ∨ Q is T, T, T, F, so ¬(P ∨ Q) is F, F, F, T. And ¬P ∧ ¬Q is F, F, F, T as well."
  explanation: "This is one of De Morgan’s laws. The “not” goes into both parts, and “or” turns into “and.” In words, “not the one or the other” is “neither the one nor the other.”"
```

## Explainer

Two pools have two signs. One says “No running with a drink in your hand.” The other says “If you have a drink in your hand, do not run.” Do they forbid the same thing?

Let P be “you run” and Q be “you have a drink.” The first sign is ¬(P ∧ Q). The signs ¬ and ∧ mean “not” and “and.” The second sign is Q → ¬P, where → means “if ..., then.”

Take the four cases in order:

1. You run with a drink.
2. You run without one.
3. You do not run and have a drink.
4. You do neither.

For the first sign, P ∧ Q is T, F, F, F. So ¬(P ∧ Q) is F, T, T, T.

The second sign is an if-sentence. It is false only when its first part is true and its second is false. That means you have a drink and you run, which is case 1. So it gives F, T, T, T.

The columns agree. The signs are logically equivalent, and whoever keeps one keeps the other. You can write this as ¬(P ∧ Q) ≡ Q → ¬P. The sign ≡ means “is equivalent to.”

Now a third sign says “No running and no drinks.” That is ¬P ∧ ¬Q, with the column F, F, F, T. It forbids more. With a drink in your hand, you may not even walk.

Some pairs come up again and again, and they have names:

- Two times “not”: ¬¬P ≡ P
- Contrapositive: P → Q ≡ ¬Q → ¬P
- De Morgan's laws: ¬(P ∧ Q) ≡ ¬P ∨ ¬Q and ¬(P ∨ Q) ≡ ¬P ∧ ¬Q

In the second law, ∨ means “or.” This helps in proofs. You may replace a sentence with an equivalent one. Sometimes the new form is easier to prove.

If two sentences are equivalent, joining them with “if and only if” gives a sentence that is true in every row.

Everyday “if” often says more than the arrow of logic. Logic looks only at true and false.
