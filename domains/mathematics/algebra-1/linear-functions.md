---
id: linear-functions
title: Linear Functions
domain: mathematics
course: algebra-1
prerequisites:
- id: graphing-linear-equations
  type: soft
- id: slope-intercept-form
  type: hard
- id: arithmetic-sequences
  type: soft
- id: functions-and-relations
  type: hard
builds-toward: []
tags:
- functions
- linear
- domain
- range
- rate-of-change
stage: abstract-reasoning
status: validated
---
# Linear Functions

## Core Idea
A linear function has the form f(x) = mx + b. You read f(x) as “f of x”: the output for the input x, so with f(x) = 2x + 1, f(3) = 7. The number m is the steady rate: each step of 1 in x adds m. The number b is the output at x = 0, and you need both. The graph is a straight line that is not upright (vertical). Without a story every number may go in, but a story may allow only some.

## How It's Best Learned
1. Write y = 2x + 1 as f(x) = 2x + 1. Work out f(0), f(1), f(2) and f(−3): you get 1, 3, 5 and −5.
2. Mark the points (0, 1), (1, 3) and (2, 5).
3. Test a table. Divide each change of y by the change of x. Is it always the same?
4. Compare 5, 8, 11, 14 with 1, 2, 4, 8.
5. Go backward: 2x + 1 = 15 gives x = 7, so f(7) = 15.
6. From f(2) = 9 and f(5) = 21, find the rate, 12/3 = 4, and f(0) = 1.
7. Write a story and say which inputs make sense.

If you are stuck, write “in” above x and “out” above f(x).

## Common Misconceptions
- “f(x) is f times x.” It is the output for the input x.
- “It grows, so it is linear.” 1, 2, 4, 8 grows, but the steps differ.
- “Same rate, so the same function.” The starts may differ.
- “If x doubles, the output doubles.” Only when b is 0.
- “Only whole or positive numbers may go in.” Without a story every number may.
- “The range is always all numbers.” For f(x) = 5 it is only 5.

## Questions

```yaml
- question: "f(x) = 2x + 3. What does f(4) = 11 mean?"
  type: multiple-choice
  options: ["The input 11 gives the output 4.", "The input 4 gives the output 11.", "f times 4 comes to 11 in all.", "The slope of the line at 4 is 11."]
  answer: 1
  explanation: "2 · 4 + 3 = 11, so the point (4, 11) lies on the graph. The slope is 2 everywhere."

- question: "c(n) = 0.10n + 5 is the cost in dollars of sending n messages. Which inputs make sense?"
  type: multiple-choice
  options: ["all numbers, also negative ones", "only numbers from 5 up", "whole numbers, also negative ones", "whole numbers from 0 up"]
  answer: 3
  explanation: "You send 0, 1, 2 or more messages, never half a message or fewer than none. The 5 dollars is part of an output, not an input."

- question: "f(x) means f multiplied by x."
  type: true-false
  answer: false
  explanation: "f is the name of the function, and x in the parentheses is the input. With f(x) = 2x + 1, f(3) is 7."

- question: "With no story, the range of f(x) = mx + b is all numbers if m is not 0."
  type: true-false
  answer: true
  explanation: "The line goes up without end on one side and down on the other. For m = 0 only b comes out."

- question: "What do m and b tell in f(x) = mx + b, and why do you need both?"
  type: short-answer
  answer: "m is how much the output changes for each 1 of x, and b is the output at x = 0."
  explanation: "f(x) = 3x + 1 and g(x) = 3x + 50 have the same rate but never the same output. The rate tells the change, and the start tells where it begins."
```

## Explainer

You already know a line such as y = 2x + 1. Now see it as a machine. In goes x, and out comes a result, written f(x). You read it as “f of x”.

So f(3) = 7 is short for: the input is 3 and the output is 7. On a graph this is the point (3, 7). It does not mean f times 3.

The machine is linear when equal steps in give equal steps out. That steady change is the rate, called m. The output at x = 0 is the start, called b. Together they give f(x) = mx + b.

Here is a full example. f is linear, f(2) = 9 and f(5) = 21. Find the rule.

First find the rate:
(21 − 9) / (5 − 2) = 12/3 = 4.
Next find the start. Go back 2 steps of 4 from f(2):
9 − 2 · 4 = 1.
So the rule is f(x) = 4x + 1.

Check it by putting the inputs back in: 4 · 2 + 1 = 9 and 4 · 5 + 1 = 21. Both fit.

You can also go backward. For which x is f(x) = 33? Solve 4x + 1 = 33. You get x = 8.

Not every growing list is linear. Look at 1, 2, 4, 8. The steps are 1, 2 and 4, so they grow. This is not linear.

The domain is everything that may go in. The range is everything that comes out. Without a story, every number may go in. If m is not 0, every number can also come out. If m is 0, only one output comes out.

A story may cut the domain. Tickets come whole, so n is a whole number. A draining tank is empty at some time, so the minutes stop there.
