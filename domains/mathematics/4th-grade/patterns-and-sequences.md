---
id: patterns-and-sequences
title: Patterns and Sequences
domain: mathematics
course: 4th-grade
prerequisites:
- id: multi-digit-addition
  type: soft
- id: multi-digit-multiplication
  type: soft
- id: input-output-tables
  type: soft
builds-toward:
- number-patterns-and-relationships
- writing-numerical-expressions
tags:
- algebra-readiness
- patterns
- sequences
stage: concrete-operations
status: validated
---
# Patterns and Sequences

## Core Idea
A pattern is a regularity that allows prediction. Number patterns (sequences) follow a rule: in the sequence 3, 7, 11, 15, 19, the rule is "add 4." Students learn to identify the rule, extend the sequence, and find specific terms. They also work with shape patterns that grow according to a rule (each figure adds 3 tiles). Recognizing patterns is a core mathematical habit of mind and the foundation of algebraic thinking -- eventually, the rule "start at 3 and add 4" becomes the expression 4n - 1.

## How It's Best Learned
1. Write 3, 7, 11, 15. Say the rule with its start: start at 3, add 4 each time.
2. Tell someone the rule. Let them write the row without seeing yours.
3. Find a far number. The 20th is 19 jumps after the first: 3 + 19 × 4 = 79.
4. Look at other rules: 2, 6, 18, 54 multiplies by 3, and 80, 40, 20, 10 divides by 2. In 2, 3, 5, 8, 13 each number is the sum of the two before. 5, 8, 6, 9 takes turns up and down.
5. Build squares in a row with sticks, or draw them, each sharing a side. The sticks go 4, 7, 10, and 10 squares need 31. Show where the 3 and the 1 are.
6. Toothpicks are sharp: keep the points away from eyes, and count them back in after. They are a choking risk for a child under 3 or one who mouths things: use pencil lines instead.
7. Find two rules for 1, 2, 4. Doubling gives 8. Adding 1, 2, 3 gives 7.

If you are stuck, make a table with the place on top, 1, 2, 3, 4, and the number below. Write the jumps too.

## Common Misconceptions
- You think every rule adds the same. In 2, 6, 18 the jumps are 4 and 12. Try multiplying: 2 × 3, 6 × 3.
- You leave out the start. Add 3 could be 1, 4, 7 or 2, 5, 8. Say where to start, then the rule.
- You count one jump too many. To the 20th number there are 19 jumps. Try it with the 4th: three jumps.
- You double the number for 5 to get the one for 10. 5 squares in a row need 16 sticks, but 10 need 31, not 32.
- You think a few numbers settle the rule. 1, 2, 4 can go on with 8 or with 7, so the rule must be told.

## Questions

```yaml
- question: "The rule is 'add 4.' Mia writes 4, 8, 12, 16. Leo writes 1, 5, 9, 13. Who followed the rule?"
  type: multiple-choice
  options:
    - "Only Mia, because the row must start at 4"
    - "Only Leo, because the row must start at 1"
    - "Both, because the rule names no start"
    - "Neither, because the rule must multiply"
  answer: 2
  explanation: "'Add 4' tells you how to go on, not where to begin. Both rows go up by 4 each time. A whole rule has a start too: start at 1, add 4 each time."

- question: "A row goes 4, 12, 36, 108, 324. Ana says the rule is 'add 8 each time.' What went wrong?"
  type: multiple-choice
  options:
    - "She began at 4, but every row begins at 0"
    - "She checked one jump; times 3 fits them all"
    - "Nothing, because 4 + 8 = 12 fits the rule"
    - "She should add 32, because 36 − 4 = 32"
  answer: 1
  explanation: "The jumps are 8, 24, 72 and 216, so they are not equal. Times 3 fits every step: 4 × 3 = 12, 12 × 3 = 36, 36 × 3 = 108, 108 × 3 = 324. One jump that fits is not enough. Check them all."

- question: "To find the 20th number of a row that adds the same each time, you must first write the 19 numbers before it."
  type: true-false
  answer: false
  explanation: "You can jump there. From the 1st to the 20th number there are 19 jumps. Start at 3 and add 4 each time: 19 × 4 = 76, and 3 + 76 = 79."

- question: "'Add 5' is a whole rule: it tells you every number in the row."
  type: true-false
  answer: false
  explanation: "The start is missing. 1, 6, 11, 16 adds 5, and 3, 8, 13, 18 adds 5 too, but they are different rows. 'Start at 3, add 5 each time' is a whole rule."

- question: "Someone tells you the rule 'add 3.' What is missing, and why do you need it?"
  type: short-answer
  answer: "The start is missing. 1, 4, 7, 10 and 5, 8, 11, 14 both add 3. 'Start at 5, add 3 each time' is a whole rule."
  explanation: "A rule needs two things: where to start and what to do. With only one of them, two people can write different rows and both be right."
```

## Explainer

A number pattern is a row of numbers that follows a rule. If you know the rule, you can say what comes later without writing everything.

Say you have $12, and you put in $5 every week. Your money makes this row: 12, 17, 22, 27. The start is 12. The rule is add 5.

How much will you have after 10 weeks? Ten times $5 is $50. Add the $12 you had at the start, and you get $62.

The 10th number in the row is another question. The start is number 1, so there are only nine jumps to number 10. That gives 12 + 9 × 5 = 57. Always ask yourself: am I counting jumps or places?

You can also go backward. When will you have $62? Take away the start: 62 − 12 = 50. Then 50 ÷ 5 = 10. You will have it after 10 weeks.

Will you ever have exactly $60? Well, 60 − 12 = 48, and 48 is not in the 5 times table. So the answer is no. You go from $57 straight to $62.

Now put two kinds of rule side by side. Both rows start at 11. Add 11 gives 11, 22, 33, 44, 55, 66. Double gives 11, 22, 44, 88, 176, 352. The first two numbers are the same. The 6th numbers are 66 and 352. Adding makes equal jumps. Doubling makes jumps that grow.

Here is a short way to write your money row. Place 1 has 12, place 2 has 17, place 3 has 22 and place 4 has 27. Take the place times 5, then add 7. For place 4, that is 4 × 5 + 7 = 27. For place 10, it is 10 × 5 + 7 = 57. Later in school, a letter can stand for the place. That is how algebra begins.

When you think you have found a rule, check it on every number you can see, not only on the first two.
