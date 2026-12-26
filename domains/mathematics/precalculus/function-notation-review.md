---
id: function-notation-review
title: Function Notation Review
domain: mathematics
course: precalculus
prerequisites:
- id: variable-expressions
  type: hard
- id: functions-and-relations
  type: hard
builds-toward:
- domain-and-range
- function-transformations
tags: [functions, notation, algebra-review]
stage: formal-systems
status: validated
---

# Function Notation Review

## Core Idea
Function notation f(x) provides a compact way to name a rule that assigns each input exactly one output. The letter f names the rule, and f(x), read “f of x”, is the value the rule gives for x. Whatever stands in the parentheses goes in for every x in the rule, also a whole expression such as a + h. The parentheses do not mean “times”.

## How It's Best Learned
Take the rule f(x) = x² − 3x and write it with empty boxes: □² − 3 · □.

Fill every box with 4. Then fill every box with −2, in parentheses. Then fill every box with a + 1 and simplify.

Test your last result: put a = 3 into it and compare with f(4).

Next, write f(x + 2) and f(x) + 2 side by side for the same rule. Find an x for which they differ.

If you are stuck, say the rule aloud: “the rule takes its input, squares it, and takes away three times the input”.

## Common Misconceptions
- “f(x) means f times x.” f is the name of a rule, and x is the input.
- “Other letters mean other kinds of rules.” The letter is only a name. f(x) = x² and h(t) = t² are the same rule.
- “f(x + 2) and f(x) + 2 are the same.” The first changes the input, the second the output. On the graph, f(x) + 2 moves every point up by 2, but f(x + 2) moves every point 2 to the left.
- “f⁻¹(x) means 1/f(x).” It names the inverse function, the rule that undoes f.

## Questions

```yaml
- question: "If f(x) = 3x - 1, what is f(a + 2)?"
  type: multiple-choice
  options: ["3a - 1 + 2", "3a + 5", "3a + 2 - 1", "3(a + 2)"]
  answer: 1
  explanation: "Substitute (a + 2) for every x: f(a + 2) = 3(a + 2) - 1 = 3a + 6 - 1 = 3a + 5. The entire expression (a + 2) replaces x; you cannot just add 2 to the output."

- question: "f(x + 2) is the same as f(x) + 2 for any function f."
  type: true-false
  answer: false
  explanation: "f(x + 2) changes the INPUT — the 2 is added before the rule is applied. f(x) + 2 changes the OUTPUT — the rule runs first, then 2 is added. For f(x) = x², f(x + 2) = (x+2)² = x² + 4x + 4, while f(x) + 2 = x² + 2. These are different."

- question: "Someone writes: “2f(x) means the same as f(2x).” Give a counterexample with f(x) = x², and one with f(x) = 3x + 1."
  type: short-answer
  answer: "For f(x) = x² and x = 3: 2f(3) = 18, but f(6) = 36. For f(x) = 3x + 1 and x = 0: 2f(0) = 2, but f(0) = 1."
  explanation: "2f(x) doubles the output, f(2x) doubles the input. They agree for rules such as f(x) = 3x, but not for all straight lines, as 3x + 1 shows. One counterexample is enough to refute “means the same”."

- question: "f(x) = x² − 4x. What is f(a + 1)?"
  type: multiple-choice
  options:
    - "a² − 4a + 1"
    - "a² − 2a − 3"
    - "a² − 4a − 3"
    - "a² − 2a + 5"
  answer: 1
  explanation: "(a + 1)² − 4(a + 1) = a² + 2a + 1 − 4a − 4 = a² − 2a − 3. Test with a = 0: f(1) = 1 − 4 = −3. The other results come from adding 1 to the output, from squaring a and 1 one by one, and from losing the minus before 4."

- question: "The graph of f passes through (4, 9). Which point must lie on the graph of g(x) = f(x − 1) + 2?"
  type: multiple-choice
  options:
    - "(3, 11)"
    - "(5, 11)"
    - "(5, 7)"
    - "(6, 8)"
  answer: 1
  explanation: "To get f(4), x − 1 must be 4, so x = 5. Then g(5) = f(4) + 2 = 9 + 2 = 11. The change inside the parentheses moves the point across, in the direction opposite to the sign. The change outside moves it up by 2."
```

## Explainer

Function notation is a naming convention, not a multiplication. When we write f(x), the letter f names the rule and the x in parentheses is the input. Think of f as a machine: whatever you drop into the parentheses gets processed by the rule. If f(x) = 3x - 1, then f(5) = 14, f(0) = -1, and f(a) = 3a - 1. The letter inside the parentheses is just a placeholder — it says "apply the rule to this."

The most critical skill is evaluating at algebraic inputs. When you compute f(a + h), you substitute the entire expression (a + h) everywhere x appears in the rule. For f(x) = 3x - 1: f(a + h) = 3(a + h) - 1 = 3a + 3h - 1. A common slip adds h to the output, which gives 3a − 1 + h. The input goes in first; only then does the rule work on it.

**A worked example.** Let f(x) = x² − 3x. What is f(a + h) − f(a)? Step 1: write a + h in parentheses for every x: f(a + h) = (a + h)² − 3(a + h). Step 2: multiply out: a² + 2ah + h² − 3a − 3h. Step 3: f(a) = a² − 3a. Step 4: subtract, with f(a) in parentheses: a² + 2ah + h² − 3a − 3h − (a² − 3a) = 2ah + h² − 3h. Step 5: test it with a = 4 and h = 1. f(5) − f(4) = 10 − 4 = 6, and 2 · 4 · 1 + 1 − 3 = 6. The result is not f(h) = h² − 3h: a rule cannot simply be split over a sum.

The notation f(x + 2) and f(x) + 2 look similar but mean very different things. f(x + 2) shifts the input — you evaluate the rule at a value 2 units to the right of x. f(x) + 2 shifts the output — you run the rule normally and then add 2 to the result. For a squaring function, f(x + 2) = (x + 2)² = x² + 4x + 4, while f(x) + 2 = x² + 2. This distinction becomes central when you study function transformations.

Different function names — f, g, h, or even something like A(t) — are just labels. They do not imply anything different about the shape of the rule. A function can be called anything; what matters is the rule it describes. Scientists often use names like P(t) for population at time t or C(n) for cost of n items, because descriptive letters make the context clearer than bare x.

**Where to be careful.** The signs alone do not tell you what is meant. a(b + c) is a product when a is a number, and a value when a is a function; the text has to say which. f⁻¹(x) is the inverse function, not 1/f(x), although x⁻¹ is 1/x. And sin²x is short for (sin x)². Read f(3) as “f of 3”, and look up what f is.
