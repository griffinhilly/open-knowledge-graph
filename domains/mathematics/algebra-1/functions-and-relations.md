---
id: functions-and-relations
title: Relations and Functions
domain: mathematics
course: algebra-1
prerequisites:
  - id: function-tables
    type: hard
  - id: coordinate-plane-all-four-quadrants
    type: hard
builds-toward:
  - linear-functions
  - function-notation-review
  - domain-and-range
tags: [functions, relations, vertical-line-test, mapping, graphs]
stage: abstract-reasoning
status: validated
---

# Relations and Functions

## Core Idea
A relation is any set of pairs (input, output). It is a function when every input has exactly one output. One output may belong to several inputs: with f(x) = x², both 2 and −2 lead to 4. One input with two outputs breaks it. On a graph, y is a function of x when no upright line meets it more than once. School calls this the vertical line test. Vertical means upright, and horizontal means level.

## How It's Best Learned
1. Write six words, and beside each its number of letters. Draw arrows from word to number.
2. Ask whether any word has two arrows. None has, so it is a function.
3. Turn it around, from a number to a word. Now one input may have many arrows.
4. Test (1, 4), (2, 4). Then test (4, 1), (4, 2).
5. Draw y = x² with x from −3 to 3. Hold a pencil upright and move it across. It meets the curve once each time.
6. Do the same with a circle. Inside it, the pencil meets the circle twice.
7. Take one of your lists. Write its domain, which is all the inputs, and its range, which is all the outputs.

If you are stuck, look only at the inputs and count the arrows that leave each one.

## Common Misconceptions
- “An output may not come twice.” It may: 2 and −2 both give 4 in y = x².
- “Every equation makes y a function of x.” In y² = x the input 4 leads to 2 and −2.
- “I test with a level line.” Use an upright line, because it holds one input.
- “A function needs a formula.” A table, a list or a graph is enough.
- “f(4) is f times 4.” It is the output for the input 4.
- “If one way is a function, so is the way back.” Word to length is one, but length to word is not.

## Questions

```yaml
- question: "Which set of pairs is not a function from the first number to the second?"
  type: multiple-choice
  options: ["(1, 3), (2, 3), (4, 5)", "(3, 1), (3, 2), (5, 4)", "(1, 1), (2, 2), (3, 3)", "(7, 0), (8, 0), (9, 0)"]
  answer: 1
  explanation: "The input 3 leads to 1 and to 2. A repeated output, as with 3 or 0, is allowed."

- question: "If two inputs lead to the same output, the relation is not a function."
  type: true-false
  answer: false
  explanation: "y = x² gives 9 for 3 and for −3, and it is a function. Only one input with two outputs breaks the rule."

- question: "Why does a test with an upright line show whether a graph is a function?"
  type: short-answer
  answer: "All points on an upright line have the same x, so it holds one input. If it meets the graph twice, this input has two outputs."
  explanation: "A circle is met twice by any upright line that passes through its inside. The curve y = x² is met once by every upright line."

- question: "From a person to the day of birth is a function. What about the way back, from a day to a person?"
  type: multiple-choice
  options: ["It is not a function, since many people share a birthday.", "It is a function, since every person has a birthday.", "It is a function, since the way back always is one.", "It is not a function, since days are not numbers at all."]
  answer: 0
  explanation: "One day as the input leads to many people. Inputs do not need to be numbers."
```

## Explainer

Think of a machine. One thing goes in, and one thing comes out. The same input always gives the same output. A machine like this is a function.

What goes in is the input, and what comes out is the output. A relation is any set of such pairs. You can show one relation in four ways: as pairs, as a table, with arrows or as a graph. They are four pictures of one thing.

A relation is a function when every input has exactly one output. Two inputs may share one output. One input with two outputs is not allowed.

Here is a full example. Is y a function of x in this table?
x: 1, 2, 3, 2
y: 5, 6, 5, 9

First list the inputs: 1, 2, 3, 2.
The 2 comes twice. Its outputs are 6 and 9.
So one input has two outputs, and this is not a function.
The 5 comes twice as an output, which does no harm.

You can check this with arrows. Two arrows leave the 2. You can also mark the points. The upright line at x = 2 meets both (2, 6) and (2, 9).

For any graph, hold a pencil upright and move it across. If it ever meets the graph twice at once, y is not a function of x. So y = x² is a function, but y² = x is not one.

You will often see f(x). Here f is the name of the machine and x is its input. It does not mean f times x. With f(x) = 2x + 1, you get f(3) = 2 · 3 + 1 = 7.

Some rules have two bars, as in |x − 1|. The bars give the distance from 0. So |−4| is 4, and |4| is 4 too.

Two more words are useful. The domain is everything that goes in. The range is everything that really comes out. In the table above, the domain is 1, 2 and 3. The range is 5, 6 and 9.
