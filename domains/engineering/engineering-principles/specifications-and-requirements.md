---
id: specifications-and-requirements
title: Specifications and Requirements
domain: engineering
course: engineering-principles
prerequisites:
- id: formal-engineering-design-cycle
  type: hard
- id: constraints-and-tradeoffs
  type: hard
- id: one-step-equations
  type: soft
builds-toward:
- iterative-design-process
- failure-analysis-engineering
tags:
- specifications
- requirements
- design-criteria
- measurable-goals
stage: abstract-reasoning
status: validated
---
# Specifications and Requirements

## Core Idea
Before you build something, you write down what it must do and how well. Such a line is called a requirement. A good one can be checked, because it has a number, a unit and a condition. “Strong” cannot be checked, but “holds 100 kg for 10 minutes” can. It says what is needed, not how to build it.

## How It's Best Learned
1. Take a backpack or a chair and write a wish, such as “It should last.”

2. Ask: how much, how long, and under what condition?

3. Write a line with a number and a unit, such as “carries 8 kg on 200 days”.

4. Write how you would check it.

5. Add one line on what the thing does and one limit, such as price or size.

6. Cross out anything that already says how to build it.

If you are stuck, ask: could two people test it and disagree? Then a number is missing.

You can do this alone or with a partner.

## Common Misconceptions
- “‘Strong’ is a requirement.” It is a wish, and it leaves open how strong.
- “The list says how to build it.” It says what is needed, and the way is open.
- “60 cm means exactly 60.” Nothing is exact, so say how far off is still good.
- People think “If it meets the list, people will be happy.” But the list itself may have missed what they need.
- “Units are obvious.” A Mars probe was lost through a mix of two systems of units.

## Questions

```yaml
- question: "Which line can be checked by two people with the same result?"
  type: multiple-choice
  options: ["The bag is light enough for 5 days of school a week.", "The empty bag weighs at most 800 g.", "The 2 straps of the bag are really comfortable to wear.", "The bag lasts 100 times longer."]
  answer: 1
  explanation: "A scale settles it. The others hold numbers, too, but nobody knows how to test “light enough,” “comfortable” or “longer” than what."

- question: "A design requirement that cannot be tested is still a well-written requirement, as long as it states the design goal clearly."
  type: true-false
  answer: false
  explanation: "If you cannot test whether a requirement is met, you have no way to verify the design succeeds. Untestable requirements should be rewritten as measurable statements or acknowledged as goals rather than requirements."

- question: "What is the difference between a functional requirement and a performance requirement?"
  type: short-answer
  answer: "A functional requirement states what the design must do (e.g., 'the pump must move water from tank A to tank B'). A performance requirement states how well it must do it (e.g., 'the pump must move at least 100 liters per minute')."
  explanation: "Functional requirements define the capabilities a design must have. Performance requirements quantify how well those capabilities must be executed. Both are necessary for a complete specification."
```

## Explainer
In 1999 a space probe reached Mars after months of flight, and it was lost. One program on the ground had given its numbers in English units. The other expected metric ones. A number alone is not enough.

A requirement is a line that says what a thing must do or how well. A good one has a number, a unit and a condition, so that it can be checked.

Take the wish “a lunch box that does not leak” and turn it into a line.

1. The wish: “a lunch box that does not leak”.
2. The questions: With what in it? In which position? For how long?
3. The line: filled with 300 ml of water, it stands upside down for 10 minutes and loses no drop.
4. The check: do it ten times.
5. A box that drips once fails.

There are three kinds of lines. One says what the thing does. One says how well it does it. One sets a limit, such as price or size.

No part is made exactly. So a line says how far off is still good, which is called the tolerance. A lid of 62 mm, plus or minus 0.3, may measure from 61.7 to 62.3 mm.

There are four ways to check a line: look, measure or test, reckon, or show it in use.

A line says what, not how. Write “stays shut when it falls”, not “has a metal clip”. Then the builder can still find the best way.

Ask one last question: is this what people need at all? A box can meet every line and still not fit into the bag.
