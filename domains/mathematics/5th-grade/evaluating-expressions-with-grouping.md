---
id: evaluating-expressions-with-grouping
title: Evaluating Expressions with Grouping Symbols
domain: mathematics
course: 5th-grade
prerequisites:
  - id: order-of-operations
    type: hard
  - id: writing-numerical-expressions
    type: soft
builds-toward: []
tags: [expressions, algebra-readiness, grouping, parentheses]
stage: concrete-operations
status: validated
---

# Evaluating Expressions with Grouping Symbols

## Core Idea
Grouping symbols -- parentheses ( ), brackets [ ], and braces { } -- override the default order of operations by indicating which operations to perform first. In nested grouping, work from the innermost group outward: {2 x [3 + (4 - 1)]} = {2 x [3 + 3]} = {2 x 6} = 12. Students at this level evaluate expressions with up to two or three levels of nesting. Understanding grouping symbols is essential for writing unambiguous mathematical expressions and is the direct precursor to algebraic expressions with nested operations.

## How It's Best Learned
You need paper and three colored pencils.

1. Write 20 − [2 × (3 + 4)].
2. Color each opening sign and its closing partner in one color.
3. Find the innermost pair, the one with no other pair inside. Here it is (3 + 4).
4. Work it out and write the whole line again: 20 − [2 × 7].
5. Go one pair outward and write the line again: 20 − 14. That makes 6.
6. Now take the pairs away and work it out: 20 − 2 × 3 + 4 = 18. The pairs matter here.
7. Try (2 × 3) + 4 and 2 × 3 + 4. Both are 10, so this pair changes nothing.
8. Solve a puzzle. Put one pair into 2 + 3 × 4 − 1 so that it makes 19. The answer is (2 + 3) × 4 − 1.

If you are stuck, cover all but the innermost pair with your hands.

## Common Misconceptions
- You may work from left to right, past the signs. Find the innermost pair first.
- You may start with the outside pair. Something inside it is not known yet, so go to the pair inside.
- You may lose a closing sign or let pairs cross. Color the partners.
- You may think that ( ), [ ] and { } mean different work. Here all three mean the same, and the shapes help your eyes.
- You may think that every pair changes the value. Try it without the pair and compare.

## Questions

```yaml
- question: "What is the value of (2 + 3) × 4?"
  type: multiple-choice
  options:
    - "20"
    - "14"
    - "24"
    - "10"
  answer: 0
  explanation: "The parentheses force addition to happen before multiplication. (2 + 3) = 5, then 5 × 4 = 20. Option B (14) is what you get without the parentheses, following default order of operations: 2 + (3 × 4) = 2 + 12 = 14. This is precisely why parentheses exist — to override the default order when you need a different result."

- question: "What is the value of {3 × [2 + (8 − 6)]}?"
  type: multiple-choice
  options:
    - "12"
    - "24"
    - "18"
    - "6"
  answer: 0
  explanation: "Work from the innermost group outward. Step 1: (8 − 6) = 2. Rewrite: {3 × [2 + 2]}. Step 2: [2 + 2] = 4. Rewrite: {3 × 4} = 12. A common mistake is to evaluate left to right — 3 × 2 = 6, then 6 + 8 = 14, then 14 − 6 = 8 — which ignores the grouping hierarchy entirely."

- question: "Parentheses, brackets, and braces all carry the same mathematical instruction: evaluate the contents first, before applying outer operations."
  type: true-false
  answer: true
  explanation: "All three types of grouping symbols mean 'evaluate me first.' The three different shapes exist purely for visual clarity when symbols are nested — using distinct shapes makes it easier to match each opening symbol with its correct closing symbol in complex expressions like {3 × [2 + (8 − 6)]}."

- question: "When evaluating a nested expression like {2 × [5 + (3 − 1)]}, you should evaluate the outermost group first and work your way inward."
  type: true-false
  answer: false
  explanation: "The rule is the opposite: evaluate the innermost group first and work outward. The innermost group is the one with no further grouping inside it. In {2 × [5 + (3 − 1)]}, start with (3 − 1) = 2, then [5 + 2] = 7, then {2 × 7} = 14. Starting from the outside would leave you with an unresolved inner expression."

- question: "Why are three different types of grouping symbols — parentheses ( ), brackets [ ], and braces { } — used in mathematics if they all mean the same thing?"
  type: short-answer
  answer: "Different shapes help you match each opening symbol with its correct closing symbol when grouping symbols are nested inside each other. Using three visually distinct shapes makes it easier to read complex nested expressions and verify that every opener is paired with the right closer."
  explanation: "In an expression like {2 × [3 + (4 − 1)]}, the three shapes let your eye immediately find that the innermost ( ) pair encloses 4 − 1, the [ ] pair encloses the addition, and the { } pair encloses the whole multiplication. If all three levels used the same shape, nested expressions would be much harder to parse correctly."
```

## Explainer

You know the usual order: multiply and divide before you add and subtract. Sometimes you want another part to come first. Then you put a pair of signs around it. The pair says: find out first what is inside. 2 × 3 + 4 is 10, but 2 × (3 + 4) is 14.

There are three kinds of signs: **parentheses** ( ), **brackets** [ ] and **braces** { }. They mean the same here. The different shapes show you which ones belong together. Each opening sign needs its partner, and pairs never cross.

When there are pairs inside pairs, start with the innermost one. Write the line again after each step and go outward. Look at this example:

- {2 × [3 + (4 − 1)]}: the innermost pair is (4 − 1), and that is 3.
- {2 × [3 + 3]}: next is 3 + 3, and that is 6.
- {2 × 6}: the answer is 12.

Inside a pair the usual order holds. In [8 + 2 × 5] you multiply first, so it is 8 + 10 = 18.

A pair may also change nothing. (2 × 3) + 4 is 10 with the pair and 10 without it, because you would multiply first anyway. After a minus sign, look closely. 20 − (5 + 2) is 13, but 20 − 5 + 2 is 17.

You can write words with pairs too. Take this: add 3 and 4, then double it. The adding comes first, so you write 2 × (3 + 4). Now take this: double 3, then add 4. Here you need no pair, and you write 2 × 3 + 4.
