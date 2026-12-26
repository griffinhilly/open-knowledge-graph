---
id: conditional-statements-formal
title: Conditional Statements (If-Then Formal)
domain: formal-sciences-and-logic
course: reasoning-and-proof
prerequisites:
  - id: variables-in-logic
    type: hard
  - id: if-then-statements
    type: hard
builds-toward:
  - converse-inverse-contrapositive-intro
  - biconditional-statements-intro
  - truth-tables-introduction
  - conditional-implication-statements
tags: [conditional, if-then, hypothesis, conclusion, implication]
stage: abstract-reasoning
status: validated
---

# Conditional Statements (If-Then Formal)

## Core Idea
“If the lamp is on, the door is locked.” The if-part is called the **hypothesis**, and the then-part the **conclusion**. In logic you write P → Q, which means “if P, then Q.” It is false in one case only: the lamp is on and the door is not locked. If the lamp is off, nothing can break it, so logic counts it as true. In daily talk we often mean more by “if,” but logic does not.

## How It's Best Learned
1. Write a rule with “if” and “then.” Underline the if-part and circle the then-part.
2. Write four cases: yes and yes, yes and no, no and yes, no and no.
3. In each case ask: can somebody say, “That breaks the rule”?
4. Say the rule in other words: “never the first without the second.”
5. Write what a listener would add in daily talk, such as “only if.” Cross it out for logic.
6. Test a rule on numbers: “If a number ends in 0, it is divisible by 5.”

If you are stuck, think of a promise. When has it been broken?

## Common Misconceptions
- “If you mow, you get five dollars, so whoever does not mow gets nothing.” That is what one expects. The sentence does not say it.
- “The if-part is false, so the sentence is false.” Then nothing has broken it. Logic counts it as true.
- “‘If’ means ‘because.’” “If it is Tuesday, the museum is closed.” Tuesday does not lock the door.
- “‘If P, then Q’ is the same as ‘if Q, then P.’” “If it is a dog, it is an animal” is true. Turned round it is false.
- “Whoever says ‘if’ says that it happens.” “If” leaves that open.

## Questions

```yaml
- question: "In the conditional statement 'If a triangle has three equal sides, then it is equilateral,' what is the hypothesis?"
  type: multiple-choice
  options:
    - "It is equilateral"
    - "A triangle has three equal sides"
    - "All triangles are equilateral"
    - "A triangle has three equal angles"
  answer: 1
  explanation: "The hypothesis is the if-part, P. Here it is “a triangle has three equal sides.” The then-part, Q, is the conclusion: “it is equilateral.” Equal angles are not mentioned in the sentence."

- question: "In logic, “If 5 is larger than 10, then the moon is made of cheese” is counted as false."
  type: true-false
  answer: false
  explanation: "The if-part is false, so nothing can break the sentence, and logic counts it as true. In daily talk one would hardly say such a sentence, and that is another matter."

- question: "Explain in your own words why a conditional statement is considered true when its hypothesis is false, using a real-world analogy."
  type: short-answer
  answer: "Think of a promise: 'If it snows, I will bake.' On a sunny day, the promise has not been broken, for it was not called upon. It is broken only when it snows and I do not bake. Similarly, P → Q is only false when P is true and Q is false; when P is false, nothing has been broken."
  explanation: "The sentence only says what happens when the if-part is true. If the if-part is false, nothing can break it. Only a case with P true and Q false does that."
```

## Explainer

Ada says, “If it snows on Saturday, I will bake.” On Sunday you look back. When may you complain?

The sentence has two parts. The **if-part**, “it snows on Saturday,” is called the **hypothesis**. The **then-part**, “I will bake,” is called the **conclusion**. With letters it is P → Q, read “if P, then Q.”

Here are all four cases.

1. It snows and Ada bakes. The promise is kept.
2. It snows and Ada does not bake. The promise is broken.
3. No snow, and Ada bakes all the same. Nobody complains.
4. No snow and no baking. Nobody complains.

Logic makes a rule of this. P → Q is false in case 2 and true in the other three. For cases 3 and 4 there is the term **vacuously true**: true because there was nothing that could break it.

Why not say “neither true nor false”? Take “If a number is divisible by 4, it is even.” This is meant to hold for every number. For 7 the if-part is false. If the sentence were false there, the whole rule would fall because of 7. That would be absurd.

So “if” in logic is a lean word. It says only: never the first without the second. It does not say that the first happens. It does not say that the first is the cause, or that the second needs the first.

In daily talk “if” often carries more. At “If you mow the lawn, you get five dollars,” everybody hears “and only then.” That comes from what we expect of one another. Philosophers still argue how well the lean word fits the everyday one.

How do you check a rule? Look at the cases where the first part is true, and those where the second is false. Nothing else can break it. In a well-known test by Peter Wason in 1966, fewer than one in ten people found this.
