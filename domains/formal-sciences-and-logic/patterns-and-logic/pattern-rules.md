---
id: pattern-rules
title: Pattern Rules
domain: formal-sciences-and-logic
course: patterns-and-logic
prerequisites:
- id: number-patterns-logic
  type: hard
- id: recognizing-patterns
  type: hard
builds-toward:
- growing-patterns
- sequences-and-series-logic
- step-by-step-instructions
tags:
- patterns
- rules
- generalization
- algebra-readiness
stage: concrete-operations
status: validated
---

# Pattern Rules

## Core Idea
A rule tells everything that somebody needs to write the whole row. One kind goes from number to number: start at 2, add 3 each time. Another kind goes from the place to the number: 3 times the place, minus 1. Both can make the same row, 2, 5, 8, 11. "The numbers go up" may be true, but it is not a rule, since many rows do that.

## How It's Best Learned
1. Write 7, 11, 15, 19 and say the start and the step.
2. Write the places above the numbers: 1, 2, 3, 4.
3. Find a rule by place. 4 times the place gives 4, 8, 12. You need 3 more, so add 3.
4. Test it on place 1 and on place 4.
5. Give somebody the rule "add 5 each time." How many rows can they write? Then add a start.
6. Take a wild row, 1, 10, 2, 20, 3, 30, and look at places 1, 3 and 5 alone.
7. Use a table with a left and a right number. What turns each left one into the right one?

If you are stuck, write the step between the numbers. If it is always the same, multiply the place by it.

## Common Misconceptions
- You may say only the step. "Add 5 each time" fits 3, 8, 13 and also 4, 9, 14, so say the start too.
- You may put the first number into the rule by place. 11, 19, 27 is 8 times the place, plus 3, not plus 11.
- You may swap the two numbers. 8 times the place, plus 3 is not 3 times the place, plus 8.
- You may think that a remark is a rule. "All numbers are even" fits very many rows.
- You may think that only one way of saying a rule is right.

## Questions

```yaml
- question: "2, 5, 8, 11, 14. Ana: start at 2, add 3 each time. Ben: 3 times the place, minus 1. Who is right?"
  type: multiple-choice
  options:
    - "only Ana"
    - "both of them"
    - "only Ben, because he uses the place"
    - "neither, since they do not say the same thing"
  answer: 1
  explanation: "Try it: 3 × 1 − 1 = 2, 3 × 2 − 1 = 5, 3 × 3 − 1 = 8. Both rules make the same row."

- question: "Which rule makes 10, 8, 6, 4, 2 and no other row?"
  type: multiple-choice
  options:
    - "Start at 10, take away 2 each time, stop at 2"
    - "Use only even numbers and let them get smaller"
    - "Take away 2 from each number to get the next one of the row"
    - "Start with 10, and let the numbers get smaller each time"
  answer: 0
  explanation: "It says the start, the step and the end. The others leave something open: 10, 6, 2 also gets smaller, and 20, 18, 16 also goes down by 2."

- question: "A pattern rule that says 'the numbers go up' is specific enough to identify a unique pattern."
  type: true-false
  answer: false
  explanation: "1, 2, 3, 4 goes up, and 2, 5, 8, 11 goes up too. You can write many rows like that, so the words are not yet a rule."

- question: "7, 11, 15, 19. How can you find the number at place 30 without writing them all?"
  type: short-answer
  answer: "Use the place: it is 4 times the place, plus 3. 4 × 30 = 120, and 120 + 3 = 123."
  explanation: "Check the rule on place 1: 4 + 3 = 7. And on place 4: 16 + 3 = 19."
```

## Explainer

A rule is like a recipe: a stranger must be able to make the same row with it.

Here is a test. Can you write two different rows that both obey the rule? Then something is missing. "Add 4 each time" gives 7, 11, 15, or 1, 5, 9. With "start at 7" only one row is left.

The other kind of rule uses the place. The first number is at place 1, the second at place 2.

Take 7, 11, 15, 19. The step is 4, so try 4 times the place: 4, 8, 12, 16. Each is 3 too small. So the rule is 4 times the place, plus 3. Check place 1: 4 + 3 = 7. Check place 4: 16 + 3 = 19.

A rule can use minus too. 2, 5, 8 is 3 times the place, minus 1.

What is this good for? You can find place 30 at once: 4 × 30 + 3 = 123.

"Start at 7, add 4" and "4 times the place, plus 3" make the same row for ever, since the start and the step are the same.

A table has pairs. If 3 becomes 21 and 5 becomes 35, the rule is times 7. Test it on every pair. To go back, divide.

Two rows can hide in one: 1, 10, 2, 20, 3, 30. One rule is for places 1, 3 and 5, and another for places 2, 4 and 6.
