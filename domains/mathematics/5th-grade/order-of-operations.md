---
id: order-of-operations
title: Order of Operations
domain: mathematics
course: 5th-grade
prerequisites:
- id: order-of-operations-intro
  type: hard
- id: order-of-operations-intro-4th-grade
  type: soft
- id: mixed-number-arithmetic
  type: soft
- id: exponents-intro
  type: soft
- id: writing-numerical-expressions
  type: soft
builds-toward:
- writing-numerical-expressions
- evaluating-expressions-with-grouping
tags:
- arithmetic
- algebra-readiness
- operations
- expressions
stage: concrete-operations
status: validated
---
# Order of Operations

## Core Idea
The full order of operations (often remembered as PEMDAS/GEMDAS) specifies: (1) Parentheses/Grouping symbols first, (2) Exponents, (3) Multiplication and Division from left to right, (4) Addition and Subtraction from left to right. In fifth grade, students work with all of these including simple exponents (squares, cubes). The order of operations is an agreement, and people could have chosen another one. What matters is that everyone uses the same, so that one line has one value. Without it, 2 + 3 x 4 could reasonably mean 14 or 20.

## How It's Best Learned
1. Work out 3 + 4 × 2. Ring what goes first and write the next line: 3 + 8 = 11.
2. Add parentheses: (3 + 4) × 2 = 14.
3. Look at two signs of one level. 16 ÷ 4 × 2 goes from the left: 4 × 2 = 8. 9 − 5 + 1 goes from the left: 4 + 1 = 5.
4. A small 2 means times itself: 4² = 4 × 4 = 16, not 8. And 2³ = 2 × 2 × 2 = 8.
5. A power belongs to the number or parentheses right before it: 1 + 4² = 17, 2 × 4² = 32, (1 + 4)² = 25.
6. With parentheses inside parentheses, start with the innermost: 2 × (9 − (1 + 3)) = 2 × (9 − 4) = 10.
7. Use 1, 2 and 5 once each to make 11, then 15: 1 + 2 × 5, and (1 + 2) × 5.
8. Type 3 + 4 × 2 into a calculator. Is it 11 or 14? Simple ones do each step at once.

If you are stuck, cover all but the part that goes first.

## Common Misconceptions
- You do × before ÷ every time. Go from the left on one level: 12 ÷ 3 × 2 = 8.
- You do + before − every time. Go from the left: 10 − 4 + 3 = 9.
- You work from left to right all the way. Ring × and ÷ first.
- You read PEMDAS as six levels. Write it in four rows: P, E, MD, AS.
- You take 3² for 6. Draw a square 3 by 3.
- You square too much, as in 2 × 3² = 36. Write 3 × 3 in place of 3² first.
- You square each part, as in (2 + 3)² = 4 + 9. Work out the inside first: 5.

## Questions

```yaml
- question: "What is the value of 12 ÷ 3 × 2?"
  type: multiple-choice
  options:
    - "2 — divide last because multiplication comes before division in PEMDAS"
    - "8 — multiplication and division have equal priority, so evaluate left to right"
    - "18 — multiply 3 × 2 first because M comes before D in the acronym"
    - "4 — work right to left when operations have the same letter pair"
  answer: 1
  explanation: "12 ÷ 3 = 4, then 4 × 2 = 8. × and ÷ are on one level, so go from the left. Someone who gets 2 has multiplied first, as if M stood above D."

- question: "A student evaluates 20 − 4 + 3 by doing 4 + 3 = 7 first, then 20 − 7 = 13. What went wrong?"
  type: multiple-choice
  options:
    - "They should have subtracted before adding because subtraction comes before addition"
    - "They should have added before subtracting because A comes before S in PEMDAS"
    - "Addition and subtraction have equal priority and must go left to right; 20 − 4 should come first, giving 16 + 3 = 19"
    - "Nothing went wrong; 13 is the correct answer"
  answer: 2
  explanation: "Addition and subtraction, like multiplication and division, are equal-priority partners — neither always precedes the other. The correct approach is left to right: 20 − 4 = 16, then 16 + 3 = 19. The student treated 'AS' as meaning 'addition first,' which is a misreading of the acronym. PEMDAS has four levels, not six."

- question: "Placing parentheses around part of an expression can change its value even if the operations inside are the same."
  type: true-false
  answer: true
  explanation: "Parentheses override the default priority order. Without parentheses, 2 + 3 × 4 = 14 (multiply first). With parentheses, (2 + 3) × 4 = 20 (add first). The parentheses force the addition to happen before the multiplication, producing a different result. This is precisely their purpose: communicating which operation should happen first."

- question: "In PEMDAS, multiplication always comes before division because M appears before D in the acronym."
  type: true-false
  answer: false
  explanation: "M and D share one level, and A and S share one level. On one level go from the left, whichever sign comes first."

- question: "Why does 2 + 3 × 4 equal 14 and not 20? Explain using the purpose of the order of operations convention."
  type: short-answer
  answer: "The order of operations is a shared convention that ensures every mathematical expression has exactly one value. Under the convention, multiplication is evaluated before addition, so 3 × 4 = 12 is computed first, then 2 + 12 = 14. If we added first, (2 + 3) × 4 = 20 — a different answer. The convention exists so writers and readers of expressions always agree on meaning."
  explanation: "Without an agreement, people could read 2 + 3 × 4 as 14 or 20. Another order would have worked too; what counts is that everyone uses the same. Parentheses show when you want another order."
```

## Explainer

You've been introduced to the idea that operations must be evaluated in a specific order. Now you're working with the full rule, including exponents and the subtle left-to-right rule within priority levels. The reason this convention exists is simple: an expression like 2 + 3 × 4 is ambiguous without it. If you add first: (2 + 3) × 4 = 20. If you multiply first: 2 + (3 × 4) = 14. Both can't be right. People agreed on one order, so that every line has one value. PEMDAS (or GEMDAS) is a way to remember it. With a power, 2 × 3² = 2 × 9 = 18, but (2 × 3)² = 6 × 6 = 36. With parentheses inside parentheses, 20 − (2 × (3 + 4)) = 20 − (2 × 7) = 6.

The four priority levels are: (1) **Grouping symbols** — parentheses, brackets, or fraction bars — resolved first, from innermost to outermost; (2) **Exponents** — powers and roots; (3) **Multiplication and Division** together, evaluated left to right with equal priority; (4) **Addition and Subtraction** together, evaluated left to right with equal priority. PEMDAS has six letters and four levels; × does not always come before ÷. Consider 12 ÷ 3 × 2. If you multiply first: 12 ÷ 6 = 2. But the left-to-right rule gives: (12 ÷ 3) × 2 = 4 × 2 = 8. The correct answer is 8. Multiplication and division are partners — whichever comes first from the left gets done first.

Parentheses are the override key. They let the writer of an expression say "evaluate this part first, no matter what." When you write (2 + 3) × 4, the parentheses force the addition before the multiplication, giving 20 instead of 14. This is why algebra uses parentheses constantly — they communicate intent precisely. As you move into writing your own numerical and algebraic expressions, you'll use parentheses not just to follow the rules but to make your mathematical meaning unambiguous to anyone who reads your work. The order of operations is less a set of restrictions and more a shared language for expressing mathematical ideas without confusion.
