---
id: truth-tables-introduction
title: Introduction to Truth Tables
domain: formal-sciences-and-logic
course: reasoning-and-proof
prerequisites:
  - id: conditional-statements-formal
    type: hard
  - id: variables-in-logic
    type: hard
  - id: true-and-false-statements
    type: soft
builds-toward:
  - logical-equivalence-intro
  - truth-tables
  - formula-evaluation-and-truth-tables
tags: [truth-tables, logic, connectives, evaluation]
stage: abstract-reasoning
status: validated
---

# Introduction to Truth Tables

## Core Idea
P and Q stand for sentences that are true or false. A **truth table** lists every combination, so for two letters there are four rows. In each row you work out whether the whole expression is true or false. So you see at a glance when it holds, in all cases and not just a few examples.

## How It's Best Learned
1. Write the four rows for P and Q: TT, TF, FT, FF. T means true and F means false.
2. “Not”: ¬P turns the value over.
3. “And”: P ∧ Q is true only in the first row.
4. “Or”: P ∨ Q is false only in the last row.
5. “If, then”: P → Q is false only in the second row.
6. Now try something longer, P ∧ ¬Q. Make a column for ¬Q first, then one for the whole. It comes out as F T F F.

If you are stuck, put in two sentences you can picture, such as “Ada comes” and “Ben comes.” You can work alone or with a partner.

## Common Misconceptions
- “Three rows are enough: both, the first, the second.” The case with neither one counts too.
- “P ∨ Q is false if both are true.” In logic, ∨, which means “or,” allows both.
- “¬(P ∧ Q) is the same as ¬P ∧ ¬Q.” Their columns are F T T T and F F F T. “Not both” is not “neither.”
- A table does not make P → Q, “if P then Q,” false whenever P is false. It is false only when P is true and Q is false.
- “Three letters, six rows.” Each new letter doubles the number: 2, 4, 8, 16.

## Questions

```yaml
- question: "How many rows does a truth table for an expression with three variables (P, Q, R) have?"
  type: multiple-choice
  options: ["3", "6", "8", "9"]
  answer: 2
  explanation: "Each letter can be true or false. So every new letter doubles the rows: one letter needs 2, two need 4, three need 8 and four need 16."

- question: "In a truth table for P → Q, the result is FALSE when P is true and Q is false."
  type: true-false
  answer: true
  explanation: "P → Q is false only in the single case where P is true and Q is false. In all other combinations (P true and Q true, P false and Q true, P false and Q false), P → Q is true. The if-part has to be true and the then-part false. Nothing else breaks it."

- question: "Build the truth table for P AND (NOT Q) and identify in which row(s) the expression is true."
  type: short-answer
  answer: "P=T, Q=T → NOT Q=F → P AND F = F. P=T, Q=F → NOT Q=T → P AND T = T. P=F, Q=T → NOT Q=F → F AND F = F. P=F, Q=F → NOT Q=T → F AND T = F. The expression is true only when P is true and Q is false (row 2)."
  explanation: "Building the table step by step: first compute NOT Q for each row, then compute P AND (NOT Q). The expression P ∧ ¬Q is true exactly when P is true and Q is false. Interestingly, this is exactly the condition that makes P → Q false — so P ∧ ¬Q is the negation of P → Q."
```

## Explainer

“Not both of them came.” “Neither of them came.” Are these the same? Your ear may hesitate. A table does not.

Let P be “Ada came” and Q be “Ben came.” Each sentence is true (T) or false (F). There are only four cases: both came, only Ada, only Ben, neither. So a **truth table**, a list of every case, has four rows: TT, TF, FT, FF.

Four signs join sentences.

- ¬ means “not.” It turns the value over.
- ∧ means “and.” It is true only if both parts are true.
- ∨ means “or.” It is false only if both parts are false.
- → means “if ... then.” It is false only if the first part is true and the second is false.

Now work out the question.

1. “Not both” is written ¬(P ∧ Q).
2. Do the parentheses first. P ∧ Q gives T F F F.
3. Turn it over: F T T T.
4. “Neither” is written ¬P ∧ ¬Q.
5. ¬P gives F F T T, and ¬Q gives F T F T.
6. Join them with “and”: F F F T.
7. Compare F T T T with F F F T. They are not the same. “Not both” also holds when only one of them came.

Two expressions with the same last column say the same in every case. They are called **equivalent**. For example, ¬P ∨ ¬Q also gives F T T T. So “not both” means “Ada did not come, or Ben did not come.”

Another pair is worth knowing: P → Q and ¬P ∨ Q both give T F T T.

The rows double with each new letter. One letter has 2 rows, two letters have 4 and three have 8. Ten letters have 1,024, which is work for a computer.

A table leaves no doubt, but it knows only true and false. How you turn an everyday sentence into P and Q is still up to you.
