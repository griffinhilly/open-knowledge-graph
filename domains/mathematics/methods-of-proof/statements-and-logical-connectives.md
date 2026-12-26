---
id: statements-and-logical-connectives
title: Statements and Logical Connectives
domain: mathematics
course: methods-of-proof
prerequisites: []
builds-toward:
- truth-tables
- logical-equivalences
tags:
- logic
- foundations
- statements
stage: formal-systems
status: validated
---

# Statements and Logical Connectives

## Core Idea
A logical statement is a declarative sentence that is either true or false, never both. Logical connectives—AND, OR, NOT, IF-THEN—combine simple statements into compound statements, allowing us to express complex logical relationships precisely. Mastering these connectives is the foundation for all formal reasoning.

## How It's Best Learned
Sort a mixed list of sentences into statements and non-statements, including questions, commands and sentences with an unassigned variable, such as "n is prime." Then write the truth tables for ∧, ∨, ¬ and → and attach an everyday example to each row. Pay close attention to the two rows of P → Q in which P is false. When you are stuck, ask one question: is there a case with P true and Q false? Only that case makes P → Q false.

## Common Misconceptions
- "P or Q" is false when both P and Q are true. (Mathematical "or" is inclusive, so P ∨ Q is true whenever at least one part is true, including when both are.)
- If P is false, then "if P then Q" is false. (A conditional is false only when P is true and Q is false, so with a false hypothesis it is vacuously true.)
- "If P then Q" claims that P causes Q. (The conditional asserts only that the case "P true, Q false" does not occur; "if 2 + 2 = 4, then Paris is in France" is true though neither part causes the other.)

## Questions

```yaml
- question: "What is the truth value of “If the moon is made of cheese, then 2 + 2 = 5”?"
  type: multiple-choice
  options:
    - "True, because both parts are false and they cancel out"
    - "False, because the second part is false"
    - "True, because the first part is false"
    - "It has none, because the two parts have no connection"
  answer: 2
  explanation: "P → Q is false only when P is true and Q is false. Here P is false, so that case does not occur; one says the conditional is vacuously true. Two false parts do not cancel out: “the moon is made of cheese and 2 + 2 = 5” is false. A connection between the parts is not asked for."

- question: "Two students discuss “P or Q” in mathematics. Ana says: exactly one of the two is true. Ben says: at least one of the two is true. Who is right?"
  type: multiple-choice
  options:
    - "Ana: the “or” of mathematics leaves out the case of both"
    - "Ben: the case that both are true is included"
    - "Both: in a proof you may choose the meaning"
    - "Neither: “or” needs one true and one false part"
  answer: 1
  explanation: "The “or” of mathematics is inclusive: P ∨ Q is true when at least one part is true. Ana describes the exclusive or, which has a name of its own (XOR) and is said in full when it is meant. In one and the same proof the meaning cannot change."

- question: "“What is the square root of 9?” is a false statement."
  type: true-false
  answer: false
  explanation: "It is no statement at all, but a question. Only a sentence that claims something can be true or false. “The square root of 9 is 4” is a statement, a false one."

- question: "The conditional statement P → Q is logically equivalent to ¬P ∨ Q."
  type: true-false
  answer: true
  explanation: "This equivalence is fundamental: 'If P then Q' is false only when P is true and Q is false — the same conditions under which ¬P ∨ Q is false (¬P is false and Q is false). Checking all four truth-value combinations confirms they always agree. This equivalence is used to transform implications into disjunctions, which is often easier to reason about."

- question: "Explain why the statement 'If it is raining, then the ground is wet' can be TRUE on a sunny day when it is not raining and the ground is also dry."
  type: short-answer
  answer: "A conditional P → Q is vacuously true whenever P is false, regardless of Q's truth value. The statement makes a promise only about what happens when P (it is raining) holds — if it never rains, the promise is never violated."
  explanation: "Vacuous truth is one of the most counterintuitive features of material implication. The conditional is a guarantee: whenever rain occurs, wetness follows. On a dry, sunny day, the rain condition never activates, so there is no opportunity to violate the guarantee. This is not a trick — it reflects the logical structure of 'if-then' claims, which assert nothing about what happens when the hypothesis is false."

- question: "P: you have a permit. Q: you may fish here. Which formula says “You may fish here only if you have a permit”?"
  type: multiple-choice
  options:
    - "P → Q"
    - "Q → P"
    - "P ∧ Q"
    - "¬P → Q"
  answer: 1
  explanation: "The sentence rules out one case: fishing without a permit, that is Q true and P false. This is the case that breaks Q → P. P → Q would promise that a permit is enough, which the sentence does not say."
```

## Explainer

Mathematics is built on precise claims, and the first tool of precision is identifying what can be true or false. A **statement** (also called a **proposition**) is a declarative sentence with a definite truth value: "17 is prime" is true; "the square root of 4 is 3" is false. By contrast, "is 17 prime?" (a question) and "let x be a number" (a command) are not statements — they have no truth value. The discipline of logic begins by demanding that every sentence we reason about be a statement in this strict sense.

**Logical connectives** combine simple statements into compound ones. The **conjunction** "P AND Q" (written P ∧ Q) is true only when both P and Q are true simultaneously. The **disjunction** "P OR Q" (written P ∨ Q) is true when at least one is true — mathematical "or" is inclusive, unlike the everyday "either/or" which excludes the both-true case. The **negation** "NOT P" (written ¬P) flips the truth value: if P is “7 is prime,” then ¬P is “7 is not prime.” For a number x, the opposite of x > 5 is x ≤ 5, not x < 5. Each connective has a precise definition that a truth table captures exhaustively — listing every combination of truth values for the component statements and the resulting truth value of the compound.

The most important connective for mathematical reasoning is **implication**: "IF P THEN Q" (written P → Q). It asserts that whenever P is true, Q must also be true. Crucially, P → Q is false only when P is true but Q is false — a true hypothesis leading to a false conclusion is the only way to violate a conditional claim. When P is false, P → Q is **vacuously true** regardless of Q. This surprises newcomers: "If the moon is made of cheese, then 2 + 2 = 5" counts as true, because the hypothesis is false. The implication made a promise only about what happens when P holds — and P never holds.

**A worked example.** A sign says: “If you are under 12 or have a pass, you ride free.” Let P be “you are under 12”, Q “you have a pass”, R “you ride free”. The formula is (P ∨ Q) → R. Kim is 30, has a pass and is asked to pay. Step 1: P is false, Q is true. Step 2: P ∨ Q is true, because one part is enough. Step 3: R is false. Step 4: the first part is true and the second false, so the sign's promise is broken. Leo is 30, has no pass and pays. Here P ∨ Q is false, so the promise is not broken, whatever Leo pays. If Leo had been let in free, the promise would not be broken either: the sign does not say “only”.

**Where this stops.** These connectives cover statements whose truth depends only on the truth of their parts. For “all” and “there is” you need more, the quantifiers. And the arrow is not every “if” of daily speech. “If I had left at eight, I would have caught the train” is not made true just by my leaving at nine.
