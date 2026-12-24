---
id: number-patterns-logic
title: Number Patterns
domain: formal-sciences-and-logic
course: patterns-and-logic
prerequisites:
- id: extending-patterns-logic
  type: hard
- id: arithmetic-patterns-3rd
  type: soft
- id: skip-counting-patterns-3rd
  type: soft
builds-toward:
- pattern-rules
- growing-patterns
tags:
- patterns
- numbers
- sequences
- arithmetic
stage: concrete-operations
status: validated
---

# Number Patterns

## Core Idea
Number patterns are sequences of numbers that follow a rule. The rule might be additive (add 4 each time: 3, 7, 11, 15), subtractive (subtract 2: 20, 18, 16, 14), multiplicative (double each time: 2, 4, 8, 16), or involve other operations. Identifying the rule behind a number pattern requires looking at the relationship between consecutive terms. Number patterns connect arithmetic skills to logical reasoning — instead of just computing, you are detecting structure.

## How It's Best Learned
You need paper and a pencil.

1. Write a start and a rule: start at 4, add 3 each time. Write five numbers: 4, 7, 10, 13, 16.
2. Write the step between each two numbers. It is always 3.
3. Now start at 3 and double each time: 3, 6, 12, 24, 48. The steps are 3, 6, 12, 24. They grow.
4. When somebody gives you a row, test your rule on every step, not only on the first.
5. Try a rule with two moves. Start at 3, double it, then take away 1: 5. Do it again: 9.
6. Jump ahead. The 10th number of your first row is the start and 9 steps of 3: 4 + 27 = 31.
7. Is 40 in that row? 40 − 4 = 36, and that is 12 steps of 3, so yes.
8. Write a secret rule. Let somebody find it by asking about numbers.

If you are stuck, write the steps between the numbers under the row.

## Common Misconceptions
- You may look at the first step only. 2, 4 can go on as 6 or as 8, so look at more numbers.
- You may take the start for the rule. The rule is what you do each time, and you need the start as well.
- You may think numbers must always grow. 50, 45, 40 follows a rule too.
- You may think the 20th number is twice the 10th. In 4, 7, 10 the 10th is 31 and the 20th is 61.
- You may think 45 must be in the row 4, 7, 10 since it is a multiple of 3. The row starts at 4, so take the start away first.
- You may test only rows that fit your guess. Also try one that your guess forbids.

## Questions

```yaml
- question: "What is the rule for this pattern: 100, 90, 80, 70, 60?"
  type: multiple-choice
  options:
    - "Multiply by 10 each time"
    - "Subtract 10 each time"
    - "Divide by 10 each time"
    - "Add 10 each time"
  answer: 1
  explanation: "Each term is 10 less than the one before it: 100 - 10 = 90, 90 - 10 = 80, and so on. The rule is 'subtract 10 each time.' This is a decreasing pattern — not all patterns go up. The constant difference (10) between consecutive terms is the signature of an additive (or in this case, subtractive) pattern."

- question: "Row A is 2, 4, 6, 8, 10. Row B is 2, 4, 8, 16, 32. Both start with 2, 4. Why do they go on in different ways?"
  type: multiple-choice
  options:
    - "They start with different numbers, so they must go on differently."
    - "A adds 2 each time, and B doubles each time."
    - "There is a mistake in row B; after 2, 4 only 6 can come next."
    - "They are the same row; B only leaves some numbers out by chance."
  answer: 1
  explanation: "From 2 to 4 you can add 2 or double, and the first step does not show which. The next numbers do: 6 fits add 2, and 8 fits double."

- question: "Every number pattern must increase — the numbers must get bigger each time."
  type: true-false
  answer: false
  explanation: "Patterns can decrease (subtract each time: 50, 45, 40, 35), stay constant (5, 5, 5, 5), or alternate (1, 3, 1, 3). The defining feature of a pattern is a predictable rule, not the direction of change. Decreasing patterns are just as valid and important as increasing ones."

- question: "Explain why the rule of a number pattern is more useful than just knowing the next term."
  type: short-answer
  answer: "The rule lets you find any term in the pattern without listing them all. If you only know the next term, you can extend one step. But if you know the rule (for example, 'add 7 each time, starting at 3'), you can find the 100th term, check whether a specific number belongs to the pattern, and explain why the pattern works. The rule is the complete description; a single next term is just one data point."
  explanation: "This is the transition from arithmetic to algebraic thinking. Knowing the rule 'add 7, start at 3' is equivalent to the formula 3 + 7n (which students will encounter later). The rule generalizes — it answers every possible question about the pattern, not just 'what comes next?'"
```

## Explainer

A number pattern follows a rule. The rule says what you do to get from one number to the next.

You need the start as well. Add 3 from 1 gives 1, 4, 7. Add 3 from 2 gives 2, 5, 8.

To find a rule, write the steps between the numbers. If the steps are all the same, the rule adds or takes away. The row 30, 25, 20 takes away 5. In the row 3, 6, 12, 24 the steps grow: 3, 6, 12. Each number is double the one before.

Doubling starts slowly and then runs away: 1, 2, 4, 8, 16, 32, 64, 128. Start at 10 and add 10, and the 8th number is 80. Start at 1 and double, and the 8th number is 128.

Two numbers are not enough. After 2, 4 may come 6, if you add 2, or 8, if you double. So say the rule. Even three numbers may not settle it, since 2, 4, 6 also fits the rule each number is larger than the one before.

A rule may have two moves, such as double it, then add 1. That gives 5, 11, 23. Keep the moves in order.

To jump ahead, count steps and not places. The 20th number comes after 19 steps. From 4 in steps of 3 it is 4 + 57 = 61.

Is a number in the row? Take away the start. Then see if the rest is a full count of steps.
