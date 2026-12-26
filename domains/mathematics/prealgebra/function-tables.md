---
id: function-tables
title: Function Tables and Rules
domain: mathematics
course: prealgebra
prerequisites:
  - id: variable-expressions
    type: hard
  - id: integer-order-of-operations
    type: hard
builds-toward:
  - graphing-linear-equations
  - slope-concept
  - arithmetic-sequences
tags: [functions, tables, patterns, input-output]
stage: abstract-reasoning
status: validated
---

# Input-Output Tables and Function Rules

## Core Idea
A table can show what a rule does. Each number that goes in, the input, gives one number that comes out, the output.

For the rule y = 3x + 1, the inputs 1, 2, 3 give 4, 7, 10. To find a rule, look how the output changes when the input grows by 1. A rule is right only if it fits every row.

## How It's Best Learned
1. Make a table for y = 3x + 1 with the inputs 0, 1, 2, 3. You get 1, 4, 7, 10.
2. Mark the step from row to row. It is 3, the number in front of x.
3. Look at the input 0. It gives 1, the number added at the end.
4. Now find a rule yourself. The inputs 1, 2, 3 give 5, 8, 11. The step is 3, so start with 3x. But 3 × 1 = 3 and 5 comes out, so add 2.
5. Test every row: 5, 8, 11.
6. Look at the gaps. The inputs 2, 4, 6 give 5, 9, 13. That is 4 for two steps, so the rule is y = 2x + 1.
7. Draw the rows as points.

If you are stuck, make a row for the input 0 first.

## Common Misconceptions
- “It fits the first row, so it is the rule.” Test all the rows.
- “The outputs go up by 4, so it is 4x.” That holds only if the inputs go up by 1.
- “The step is 3, so y = x + 3.” A step of 3 means 3x.
- “The input 0 always gives 0.” For y = 3x + 2 it gives 2.
- “A function may not give the same output twice.” It may. But one input may not have two outputs.

## Questions

```yaml
- question: "A table has the inputs 1, 2, 3, 4 and the outputs 5, 8, 11, 14. Somebody looks at the first row and says: y = x + 4. What is wrong?"
  type: multiple-choice
  options:
    - "The rule must start with ×."
    - "The last row counts, not the first."
    - "It fails for the other rows."
    - "Its output for the input 1 is not 5."
  answer: 2
  explanation: "For the input 2 that rule gives 6, not 8. The rule y = 3x + 2 fits all rows: 5, 8, 11, 14."

- question: "The inputs 1, 2, 3, 4 give the outputs 3, 9, 27, 81. What do you see?"
  type: multiple-choice
  options:
    - "The output is multiplied by 3."
    - "The output grows by 6 each time."
    - "The rule is y = 3x for all rows."
    - "The output is the input times 9."
  answer: 0
  explanation: "9 ÷ 3 = 3, 27 ÷ 9 = 3 and 81 ÷ 27 = 3. The steps 6, 18 and 54 are not equal. The rule y = 3x fits only the first row."

- question: "Each row of a table can be drawn as a point (input, output)."
  type: true-false
  answer: true
  explanation: "Input 3 and output 8 give the point (3, 8). For a rule like y = 3x − 1, all the points lie on a straight line."

- question: "A rule that fits the first row fits the whole table."
  type: true-false
  answer: false
  explanation: "Many rules send 2 to 8, such as 4x, x + 6 and x³. Only the other rows can decide."

- question: "Find the rule for the inputs 0, 1, 2, 3 with the outputs 4, 9, 14, 19. How do you check it?"
  type: short-answer
  answer: "y = 5x + 4. The step is 5, and for 0 the output is 4. Check: 5 × 3 + 4 = 19, and the other rows."
  explanation: "The step for 1 gives the number in front of x. A rule has to fit every row."
```

## Explainer

Think of a machine. A number goes in, the same rule works on it, and a number comes out. The number that goes in is the input. The number that comes out is the output.

A table lists such pairs. For the rule y = 3x + 1, the inputs 1, 2, 3 give 4, 7, 10. A rule like this is a function: each input has exactly one output. Two inputs may share an output. But one input may not have two.

Here is one example from start to end. The inputs are 1, 2, 3, and the outputs are 5, 8, 11. Each time the input grows by 1, the output grows by 3. So the rule starts with 3x. For the input 1, that makes 3. But 5 comes out, so you must add 2. The rule is y = 3x + 2. Test it: 3 × 2 + 2 = 8, and 3 × 3 + 2 = 11. It fits every row.

Watch the gaps between inputs. The inputs 2, 4, 6 give 5, 9, 13. The output grows by 4, but for two steps of the input. That is 2 for one step, so the rule is y = 2x + 1.

Not every table grows by equal steps. In 3, 9, 27, each output is 3 times the one before. In 1, 4, 9, 16, the outputs are squares.

You can also go backwards. The rule is y = 4x − 1, and 27 came out. What went in? Undo the last step first: 27 + 1 = 28. Then 28 ÷ 4 = 7.

Each row can be drawn as a point. The input goes across, and the output goes up. When the steps are equal, the points lie on a straight line. In a table, x stands for the input and y for the output. The change of y for 1 step of x is called the slope.
