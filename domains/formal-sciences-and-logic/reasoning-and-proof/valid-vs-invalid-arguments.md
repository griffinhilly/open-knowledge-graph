---
id: valid-vs-invalid-arguments
title: Valid vs. Invalid Arguments
domain: formal-sciences-and-logic
course: reasoning-and-proof
prerequisites:
  - id: what-is-an-argument
    type: hard
  - id: if-then-statements
    type: soft
builds-toward:
  - counterexamples-in-reasoning
  - deductive-vs-inductive-reasoning
  - direct-proof-introduction
  - deductive-reasoning-and-formal-proofs
tags: [validity, soundness, arguments, logic]
stage: abstract-reasoning
status: validated
---

# Valid vs. Invalid Arguments

## Core Idea
An argument is valid if its conclusion must be true whenever all its premises are true.
That is about the connection, not about whether the premises are true.
It is sound if it is valid and all its premises are true.
To show it is not valid, find a case with true premises and a false conclusion.

## How It's Best Learned
1. Read this: all dogs are mammals, Rex is a dog, so Rex is a mammal.
2. Try to imagine the premises true and the conclusion false. It cannot be done.
3. Change it: Rex is a mammal, so Rex is a dog. Imagine Rex as a cat, and the argument breaks.
4. Take a silly premise: all fish can sing, a trout is a fish, so a trout can sing. Pretend it is true, and the conclusion follows.
5. Ask two questions in this order. Does it follow? Are the premises true?
6. For a day, collect sentences with “so” or “because” and test them.

If you are stuck, tell a story in which the conclusion is false. Are the premises still true?

## Common Misconceptions
- “It is not true, so it is not valid.” All fish can sing, a trout is a fish, so a trout can sing: valid, but not sound.
- “The conclusion is true, so the argument is valid.” Cats purr, so the moon is round: a true sentence that does not follow.
- “If it rains, the ground is wet. It is wet, so it rained.” A hose can wet the ground too.
- “Most is good enough.” Most students like pizza, but Kim may not.
- “Not valid means the conclusion is false.” It only means that this reason is not enough.

## Questions

```yaml
- question: "Which argument is valid?"
  type: multiple-choice
  options:
    - "Some birds can swim. Robins are birds. So robins can swim."
    - "All cats are animals. Whiskers is a cat. So Whiskers is an animal."
    - "If it rains, the ground is wet. The ground is wet. So it rained."
    - "Most students passed. Jamie is a student. So Jamie passed."
  answer: 1
  explanation: "Whiskers is one of all cats, so the conclusion must be true. The words “some” and “most” do not say which ones. The ground can be wet from a hose."

- question: "A valid argument with false premises always produces a false conclusion."
  type: true-false
  answer: false
  explanation: "False premises can lead to a true or a false conclusion. Look at this one: All prime numbers are even. 4 is prime. So 4 is even. Both premises are false, but the conclusion is true. The form is still valid, but the argument is not sound."

- question: "What is the difference between valid and sound? Give an example of an argument that is valid but not sound."
  type: short-answer
  answer: "Valid means that the conclusion must be true if the premises are. Sound means valid, with premises that are all true. Here is one that is valid but not sound: All reptiles can fly. Snakes are reptiles. So snakes can fly. It follows, but the first premise is false."
  explanation: "Ask two questions, one after the other. Does it follow? You test that by the form. Are the premises true? You test that by looking at the world."
```

## Explainer

You hear an argument. Two different questions can be asked about it. Does it follow? Is it true?

An **argument** gives reasons, called **premises**, for a final sentence, the **conclusion**. It is **valid** if there is no possible case with true premises and a false conclusion.

Valid does not mean true. Take this one: all fish can sing, a trout is a fish, so a trout can sing. The first premise is false. Still, if it were true, the conclusion would have to be true. So the argument is valid.

Now take this one: birds have feathers, eagles are birds, so eagles eat fish. Its sentences are true. But the food does not follow from the feathers, so it is not valid.

An argument is **sound** if it is valid and all its premises are true. Then the conclusion must be true.

Here is a worked example. If the bell rings, the dog barks. The dog barks. So the bell rang. Is this valid?

Look for a case where the premises are true and the conclusion is false. Suppose the dog barks at a cat, and no bell rings. The rule still holds. The dog barks. Yet the bell did not ring. Both premises are true and the conclusion is false, so the argument is not valid.

You can mend it. Change the second premise to “the bell rings”, and the conclusion to “the dog barks”. Now no case can break it.

One case is enough to show that an argument is not valid. To show that it is valid, you need a reason that covers every case. Two or three tries that fail to break it are not enough. Say why no case could ever exist. That reason is what shows the connection between the premises and the conclusion.
