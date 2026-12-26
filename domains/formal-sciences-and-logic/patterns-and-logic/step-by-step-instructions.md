---
id: step-by-step-instructions
title: Step-by-Step Instructions (Algorithms)
domain: formal-sciences-and-logic
course: patterns-and-logic
prerequisites:
- id: ordinal-reasoning
  type: hard
- id: cause-and-effect-chains
  type: soft
- id: pattern-rules
  type: soft
tags:
- algorithms
- instructions
- procedures
- order
- computational-thinking
stage: concrete-operations
status: validated
---

# Step-by-Step Instructions (Algorithms)

## Core Idea
An algorithm is a list of steps that leads to a goal, such as a recipe, a folding plan or the rules of a game. The steps are clear, nobody has to guess, and none is missing. Some steps must come in a certain order, and others may trade places. A step can ask a question with if, or send you back to an earlier step.

## How It's Best Learned
Paper is enough: no knife, no stove, no nuts. For a tower, take light books from a low place.

1. Choose a small job: draw a cat, fold a fan or build a tower of books.
2. Do it once and notice each move.
3. Write one thing in each numbered step.
4. Somebody does just what is written. You make a mark where it goes wrong.
5. Mend the first marked step and run it again.
6. Add a step with if and one with go back to.
7. Ask of two steps: could they trade places?

Stuck? Say aloud what your hands are doing.

## Common Misconceptions
- The wrong idea: algorithms are only for computers. Right: recipes and long division are older than computers.
- The wrong idea: make the sandwich is a step. Right: it is a goal. Say each move.
- The wrong idea: everybody knows that one has to open the jar. Right: a robot does not.
- The wrong idea: the order never matters, or always matters. Right: ask whether one step needs the other.
- The wrong idea: at if you always do what follows. Right: do it only when the if is true.
- The wrong idea: the steps are read once from top to bottom. Right: go back to step 2 means that you go round again.

## Questions

```yaml
- question: "1. Write a note. 2. Put it in the envelope. 3. Seal the envelope. What happens if you do step 3 before step 2?"
  type: multiple-choice
  options:
    - "Nothing changes, because all three steps get done anyway"
    - "The note is left outside the sealed envelope"
    - "The note is written twice"
    - "The envelope turns into a note"
  answer: 1
  explanation: "Step 2 needs an open envelope. Some steps need what another step has left ready."

- question: "You write steps for a robot that folds paper. Which step can it follow without guessing?"
  type: multiple-choice
  options:
    - "Make a really nice fold somewhere in the middle, or nearly there"
    - "Fold the top edge down to the bottom edge"
    - "Do the folding thing that all people know"
    - "Fold it well"
  answer: 1
  explanation: "It says which edge goes where. The others leave the robot to guess."

- question: "An algorithm is only an algorithm if a computer runs it."
  type: true-false
  answer: false
  explanation: "Algorithms existed long before computers. A recipe is an algorithm for cooking. Directions to someone's house are an algorithm for navigating. Long division is an algorithm for dividing numbers. An algorithm is any step-by-step procedure that produces a predictable result. Computers happen to be very good at following algorithms, but humans follow them every day."

- question: "What must a good list of steps have that a list of ideas does not need?"
  type: short-answer
  answer: "Clear steps, the right order, and no step missing. It also says when to stop."
  explanation: "Test it: somebody does only what is written. Where they have to guess, the step needs mending."
```

## Explainer

An **algorithm** is a list of steps that leads to a goal. A recipe is one. So are directions to school: turn left, go three blocks, turn right.

Here is an example. To brush your teeth, put toothpaste on the brush. Brush the top teeth. Brush the bottom teeth. Spit. Do not rinse with water straight after, because the fluoride should stay on your teeth.

Good steps are **in order**. You cannot frost a cake before you bake it. You cannot pour milk into a bowl before you get the bowl out. But some steps may trade places. The forks can go on the table before the cups or after them. Ask: does this step need what the other one has done?

Good steps are **clear**. "Make a sandwich" is not a clear step. "Spread one spoon of jam on one side of a slice of bread" is clear. Think of somebody who has never made a sandwich. Can they do it from your words? If they have to guess, fix the step.

In good steps, **none is missing**. Say you write "spread jam on bread" but never write "open the jar." A robot that follows your steps would stand in front of a closed jar. So write the small things too.

Algorithms are used in many places. A way to solve a math problem can be one. A computer program uses them. A scientist writes down the steps of a test. You can use this skill almost anywhere.
