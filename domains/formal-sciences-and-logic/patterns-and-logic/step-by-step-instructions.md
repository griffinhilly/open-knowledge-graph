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

You have learned about sequences (order matters), ordinal reasoning (first, second, third), and cause-and-effect chains (one event triggers the next). Now you are going to combine all of these ideas into something practical and powerful: **algorithms** — step-by-step instructions for accomplishing a task.

You already follow algorithms every day. A recipe is an algorithm: step 1, step 2, step 3, until the cake is done. Directions to school are an algorithm: turn left, go three blocks, turn right. Brushing your teeth has steps too: put toothpaste on the brush, brush the top teeth, brush the bottom teeth, spit. Do not rinse with water straight after, because the fluoride should stay on your teeth. What makes these algorithms — rather than just random actions — is that the steps are **ordered**, **specific**, and **complete**.

**Ordered** means the steps must happen in the right sequence. You cannot frost a cake before baking it. You cannot pour milk into a bowl before getting a bowl out. Each step depends on the ones before it. Still, some steps may trade places: the forks can go on the table before the cups or after them. Ask: does this step need what the other one has done?

**Specific** means each step is clear enough that anyone can do it. "Make a sandwich" is not specific. "Spread one spoon of jam on one side of a slice of bread" is specific. The test is: if someone who has never made a sandwich reads your instructions, can they succeed? If any step requires guessing, it needs to be more specific.

**Complete** means no steps are missing. If you write "spread jam on bread" but never say "open the jar," a robot following your steps would stand before a closed jar. Good algorithms account for every action, even ones that seem obvious.

Here is why algorithms matter beyond the kitchen. When a mathematician describes a method for solving equations, that is an algorithm. When a computer programmer writes code, they are writing an algorithm. When a scientist describes an experimental procedure, that is an algorithm. The ability to break complex tasks into clear, ordered, complete steps is one of the most universally useful thinking skills. You are learning it right now with sandwiches and recipes. You will use it everywhere.
