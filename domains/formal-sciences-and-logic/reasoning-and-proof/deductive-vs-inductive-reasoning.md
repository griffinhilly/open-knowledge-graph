---
id: deductive-vs-inductive-reasoning
title: Deductive vs. Inductive Reasoning
domain: formal-sciences-and-logic
course: reasoning-and-proof
prerequisites:
  - id: what-is-an-argument
    type: hard
  - id: valid-vs-invalid-arguments
    type: hard
builds-toward:
  - conjectures-and-testing
  - direct-proof-introduction
  - mathematical-induction-introduction
  - deductive-reasoning-and-formal-proofs
tags: [deduction, induction, reasoning-types, logic]
stage: abstract-reasoning
status: validated
---

# Deductive vs. Inductive Reasoning

## Core Idea
Some arguments are tight: if the reasons are true, the conclusion must be true. These are called **deductive**. Others make the conclusion likely, and something new can still upset it. These are called **inductive**. “All tickets in the box are blue, so mine will be blue” is tight. “The last forty were blue, so mine will be blue” is only likely. We need both, one to find things out and one to settle them.

## How It's Best Learned
1. Write an argument in two lines: the reasons, then the conclusion.
2. Suppose that the reasons are true, even if you doubt them.
3. Try to tell a story where the conclusion is false all the same.
4. If no story is possible, it is deductive. If a story is possible, it is at best inductive.
5. If it is inductive, ask how strong it is. How many cases, how different, and who chose them?
6. Write one piece of news that would make it stronger and one that would make it weaker.

If you are stuck, use the box of tickets, once with “all” and once with “the last forty.”

## Common Misconceptions
- “Deductive means from the general to the particular.” Often it is so, but not always. The test is whether the conclusion must be true.
- “Inductive arguments are bad.” We could not take one step without them. They can be strong or weak.
- “Deductive arguments always end in a truth.” From false reasons something false can follow, quite tightly.
- “Many cases make it certain.” They make it likely. Certain is something else.
- “Mathematical induction is inductive.” In spite of its name it is a way to prove, and it is tight.

## Questions

```yaml
- question: "Which argument is deductive?"
  type: multiple-choice
  options:
    - "The last fifty swans were white, so the next one will be white."
    - "Kim is taller than Leo, and Leo is taller than Mia, so Kim is taller than Mia."
    - "My last three cakes rose in this oven, so the one that I am baking now will rise."
    - "Nearly all buses are late in snow, it snows, so this one will be late."
  answer: 1
  explanation: "If the two reasons about Kim, Leo and Mia are true, the conclusion must be true. In the others the reasons can be true and the conclusion false."

- question: "Inductive reasoning can provide absolute certainty that a conclusion is true."
  type: true-false
  answer: false
  explanation: "Inductive reasons make a conclusion likely. There could still be an exception that you have not seen. In a deductive argument the conclusion must be true if the reasons are true."

- question: "A student notices that 3 + 5 = 8, 7 + 11 = 18, 13 + 17 = 30, and 19 + 23 = 42. She conjectures: 'The sum of any two odd primes is even.' Is her reasoning inductive or deductive? How could she turn it into a deductive argument?"
  type: short-answer
  answer: "Her reasoning is inductive — she is generalizing from specific examples. To make it deductive, she could argue: every odd prime is odd; the sum of two odd numbers is always even (because odd + odd = even); therefore the sum of two odd primes is even."
  explanation: "The student's pattern-spotting is inductive reasoning at work: observing cases and forming a conjecture. The deductive version replaces the examples with a general rule (odd + odd = even) that covers all cases at once. The inductive approach discovers the pattern; the deductive approach proves it."
```

## Explainer

There is a box of tickets. Case one: you are told that all are blue. You draw one. What color is it? Blue, and it cannot be otherwise. Case two: nobody tells you anything, but the last forty were blue. What color now? Probably blue.

Between “must” and “probably” runs the border between **deductive** and **inductive** arguments. A deductive one has a conclusion that must be true if the reasons are. An inductive one has a conclusion that is only likely.

You may have learned that deductive goes from the general to the particular, and inductive the other way. The Internet Encyclopedia of Philosophy calls this too crude. Take “Lima is in Peru, Lina lives in Lima, so Lina lives in Peru.” Nothing in it is general, yet it is as tight as can be.

Here is how the two work together.

1. You add odd numbers: 3 + 5 = 8, 7 + 11 = 18 and 13 + 9 = 22. Always even.
2. Your guess: odd plus odd is always even. So far you reason inductively, from three small cases.
3. You try 101 + 57 = 158. The guess is stronger, but not certain.
4. Now a drawing. Every odd number is a row of pairs with one dot left over. Put two such numbers together. The two leftover dots make a pair, and nothing is left over.
5. That works for every two odd numbers, also for ones nobody will ever write down. Now it is deductive.

An inductive argument can be made stronger with more cases, different ones, chosen by lot. One new fact can also pull it down. Perhaps the forty tickets had all been lying on top.

A deductive argument cannot be pulled down by new facts, unless one of its reasons turns out to be false.

Judges, doctors and detectives mostly work with “likely.” Mathematicians want “must” at the end.
