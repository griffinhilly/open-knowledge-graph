---
id: logic-gates-fundamentals
title: Logic Gates Fundamentals
domain: computer-science
course: computer-architecture
prerequisites:
- id: boolean-algebra-and-laws
  type: soft
- id: boolean-algebra
  type: soft
builds-toward:
- boolean-function-implementation
- combinational-circuit-design
tags:
- gates
- digital-logic
- fundamentals
stage: abstract-reasoning
status: validated
---

# Logic Gates Fundamentals

## Core Idea
A logic gate takes bits in and gives one bit out by a fixed rule. AND gives 1 only if all inputs are 1. OR gives 1 if at least one is 1, also if both are. NOT turns 0 into 1 and 1 into 0. A truth table lists every possible input and its output. These three gates can build all the circuits of a computer.

## How It's Best Learned
You can do this alone with paper and a pencil. A partner is welcome but not needed.

1. Write the tables of AND, OR and NOT from memory, then check them.
2. Draw two switches in one line to a lamp. Both must be closed, which is AND. Draw them on two side roads, where one is enough, which is OR. It is a drawing only.
3. Find a daily rule for each gate and test it with both, one and none.
4. Build XOR on paper: (A OR B) AND NOT (A AND B). Fill in all four rows.
5. Compare two circuits by putting their outputs side by side. One different row is enough to tell them apart.
6. Build NOT, AND and OR out of NAND alone.

If you are stuck, write the value on every line of the drawing, from left to right.

## Common Misconceptions
- “OR means one or the other, not both.” OR is 1 for both too. One but not both is XOR.
- “A three-input AND gives 1 when most inputs are 1.” All of them must be 1.
- “NOT (A AND B) is the same as NOT A AND NOT B.” Try A = 1 and B = 0. The first gives 1, the second 0.
- “I tried two rows and they agree, so the circuits are equal.” Every row has to agree.
- “NAND is only a side product.” NAND alone can build every other gate.

## Questions

```yaml
- question: "Which single gate can build NOT, AND and OR on its own, if you use enough copies of it?"
  type: multiple-choice
  options:
    - "a NAND gate"
    - "an AND gate"
    - "an OR gate"
    - "an XOR gate"
  answer: 0
  explanation: "NAND with the same input twice is NOT, and from there AND and OR follow. AND and OR alone can never turn all ones into 0. XOR alone cannot build AND."

- question: "You add two bits. Which gate gives the right-hand digit of the sum?"
  type: multiple-choice
  options:
    - "AND"
    - "OR"
    - "XOR"
    - "NOR"
  answer: 2
  explanation: "The sums are 0, 1, 1 and 10. The right-hand digit is 0, 1, 1, 0: that is XOR. AND gives the carry. OR fails for 1 + 1."

- question: "A truth table for three inputs has eight rows."
  type: true-false
  answer: true
  explanation: "Each input has two values, so there are 2 × 2 × 2 = 8 cases. One more input doubles the rows again."

- question: "NOT (A AND B) gives the same output as NOT A AND NOT B in every row."
  type: true-false
  answer: false
  explanation: "Take A = 1 and B = 0. A AND B is 0, so the first gives 1. NOT A is 0, so the second gives 0. One row is enough."

- question: "How do you show that two circuits always do the same, and how do you show that they do not?"
  type: short-answer
  answer: "To show that they are the same, compare every row of their truth tables. To show that they are not, one row with different outputs is enough."
  explanation: "Two inputs need four checks, ten inputs need 1,024. For large circuits people use rules or programs in place of tables."
```

## Explainer

A logic gate is a rule with bits going in and one bit coming out. In a chip, tiny switches do the job. By the usual custom, a low voltage stands for 0 and a high voltage for 1.

Three gates come first. AND gives 1 only if all inputs are 1. OR gives 1 if at least one input is 1. NOT turns 0 into 1 and 1 into 0.

Picture two switches in one line to a lamp: both must be closed, which is AND. Picture two switches on side roads: one is enough, which is OR.

A truth table lists every input with its output.

| A B | AND | OR | XOR | NAND | NOR |
|---|---|---|---|---|---|
| 0 0 | 0 | 0 | 0 | 1 | 1 |
| 0 1 | 0 | 1 | 1 | 1 | 0 |
| 1 0 | 0 | 1 | 1 | 1 | 0 |
| 1 1 | 1 | 1 | 0 | 0 | 0 |

XOR gives 1 if the two inputs differ. NAND is the opposite of AND, and NOR is the opposite of OR.

Now follow one circuit from start to end. A lamp in a corridor should be on if it is dark and somebody is there. D means dark. S and T are two sensors. The rule is:

```
D AND (S OR T)
```

Three inputs make eight rows. Take D = 1, S = 0 and T = 1. First work out the parentheses: S OR T is 1. Then 1 AND 1 is 1, so the lamp is on.

With D = 0, the result is 0 in all four such rows. In all, three rows of the eight give 1.

Gates can also add. For two bits, XOR gives the digit and AND gives the carry.

NAND alone can build all the other gates. For example, NOT is a NAND with the same input twice.

To compare two circuits, check every row. If all rows agree, they do the same job. One row that differs is enough to show that they do not.
