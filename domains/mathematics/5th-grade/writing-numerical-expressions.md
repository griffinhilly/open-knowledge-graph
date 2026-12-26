---
id: writing-numerical-expressions
title: Writing and Interpreting Numerical Expressions
domain: mathematics
course: 5th-grade
prerequisites:
- id: input-output-tables
  type: soft
- id: patterns-and-sequences
  type: soft
- id: order-of-operations-intro-4th-grade
  type: hard
- id: distributive-property-intro
  type: soft
builds-toward:
- evaluating-expressions-with-grouping
tags:
- expressions
- algebra-readiness
- notation
stage: concrete-operations
status: validated
---
# Writing and Interpreting Numerical Expressions

## Core Idea
A line of numbers and signs can say the same as a sentence. "Add 8 and 7, then multiply by 2" is (8 + 7) × 2. "Multiply 8 by 7, then add 2" is 8 × 7 + 2, and it needs no parentheses, because multiplying comes first anyway. You can tell what a line says, and compare two lines, without working them out.

## How It's Best Learned
1. Say an order in words: add 5 and 3, then double it.
2. Underline what is done first, which is add 5 and 3.
3. Write that part. Put parentheses around it if the signs would do it later: (5 + 3) × 2.
4. Let somebody be a robot who does just what the line says. Does the right number come out?
5. Go back. Read 3 × (12 + 8) as "3 times the sum of 12 and 8."
6. Tell a story for a line. 3 bags, each with 5 apples and 4 plums, is 3 × (5 + 4).
7. Compare two lines without working them out. What do the parentheses hold together?

If you are stuck, ask what happens first, and what is done with the result.

## Common Misconceptions
- You write the signs in the order of the words. "Add 8 and 7, then multiply by 2" is not 8 + 7 × 2. That is 22, not 30.
- You put parentheses everywhere. 8 × 7 + 2 is right without them.
- You write "take 5 away from 20" as 5 − 20. Begin with the 20.
- You leave the parentheses out after a minus. 20 − (6 + 3) is 11, but 20 − 6 + 3 is 17.
- You multiply only one part. 3 × (4 + 5) is 3 × 4 + 3 × 5, not 3 × 4 + 5.
- You think lines that look different are never equal. 2 × (8 + 7) and (8 + 7) × 2 are the same.

## Questions

```yaml
- question: "Pat writes 'add 5 and 3, then double the result' as 5 + 3 × 2. What is wrong?"
  type: multiple-choice
  options:
    - "Nothing; the line gives 16, as it should"
    - "Only the 3 gets doubled; it needs (5 + 3) × 2"
    - "The 2 has to stand at the front: 2 × 5 + 3 is right"
    - "Signs and numbers cannot say that; you need words for it"
  answer: 1
  explanation: "Multiplying comes first, so 5 + 3 × 2 is 5 + 6 = 11. With parentheses, 5 and 3 are added first: 8 × 2 = 16."

- question: "Without calculating either expression, which is larger: 5 × (20 + 3) or 5 × 20 + 3?"
  type: multiple-choice
  options:
    - "They are equal — the distributive property makes them equivalent"
    - "5 × (20 + 3) is larger — the 5 multiplies the entire sum of 23"
    - "5 × 20 + 3 is larger — adding 3 at the end increases the result"
    - "You cannot compare them without calculating both"
  answer: 1
  explanation: "In 5 × (20 + 3), the 5 multiplies the full sum 23, giving 115. In 5 × 20 + 3, only 20 is multiplied by 5 (= 100), then 3 is added, giving 103. Recognizing structure — what is inside the parentheses versus outside — lets you compare without full calculation. Option A is wrong: the distributive property says 5 × (20 + 3) = 5 × 20 + 5 × 3, not 5 × 20 + 3."

- question: "The expression (8 + 7) × 2 correctly represents the instruction 'add 8 and 7, then multiply the result by 2.'"
  type: true-false
  answer: true
  explanation: "Parentheses force the addition to happen first: (8 + 7) = 15, then × 2 = 30. Without parentheses, 8 + 7 × 2 would follow order of operations, computing 7 × 2 = 14 first, then 8 + 14 = 22 — a different and incorrect result. The parentheses are not optional; they carry the precise meaning of the verbal instruction."

- question: "The expressions 3 × (4 + 5) and 3 × 4 + 5 are equivalent because multiplication distributes over addition."
  type: true-false
  answer: false
  explanation: "3 × (4 + 5) = 3 × 9 = 27. 3 × 4 + 5 = 12 + 5 = 17. These are NOT equal. The distributive property says 3 × (4 + 5) = 3 × 4 + 3 × 5 = 27 — you must multiply 3 by each term inside the parentheses. Simply dropping the parentheses (getting 3 × 4 + 5) is not distribution; it changes the expression's value entirely."

- question: "Why do parentheses change the meaning of a mathematical expression, and when must they be used when translating a verbal description?"
  type: short-answer
  answer: "Parentheses override the default order of operations (multiplication before addition). They must be used whenever a verbal description says to perform an addition or subtraction before a multiplication or division — that is, whenever the intended sequence differs from the order that operations would naturally execute without parentheses."
  explanation: "This is the bridge between natural language and mathematical notation. English can describe any sequence of operations ('first do this, then that'), but mathematical notation executes in a fixed default order. Parentheses are the tool that encodes the intended sequence. Missing them produces a syntactically valid expression that means something different than what was described."
```

## Explainer

A line of numbers and signs can say the same as a sentence. You do not have to work it out to write it.

Think of this order: add 8 and 7, then multiply by 2. The adding comes first, so it goes in parentheses: (8 + 7) × 2. That is 30. Without parentheses, 8 + 7 × 2 is 22, because multiplying comes before adding.

You can read a line into words too. 3 × (12 + 8) says: 3 times the sum of 12 and 8. It is as much as 3 × 12 + 3 × 8, since you take both numbers three times.

Take care with minus. Take the sum of 6 and 3 away from 20: that is 20 − (6 + 3), which is 11. Without parentheses, 20 − 6 + 3 is 17.

Plus and minus go from left to right. So take 6 from 20, then add 3, is just 20 − 6 + 3.

Later a letter can stand for a number that you do not know yet. A number and 7, doubled, is 2 × (n + 7). You write it in the same way.
