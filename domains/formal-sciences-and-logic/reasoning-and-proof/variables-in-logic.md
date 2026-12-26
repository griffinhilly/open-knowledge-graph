---
id: variables-in-logic
title: Variables in Logic
domain: formal-sciences-and-logic
course: reasoning-and-proof
prerequisites:
  - id: what-is-an-argument
    type: hard
  - id: variable-expressions
    type: soft
builds-toward:
  - conditional-statements-formal
  - truth-tables-introduction
  - propositional-logic-introduction
tags: [variables, propositions, abstraction, logic]
stage: abstract-reasoning
status: validated
---

# Variables in Logic

## Core Idea
In logic a letter such as P stands for a whole statement that is true or false.
Say P is “it rains” and Q is “the ground is wet”.
Then “If P, then Q” says: if it rains, the ground is wet.
The letters show the form of an argument, whatever it is about.
Each letter keeps its statement through the whole argument.

## How It's Best Learned
1. Read this: if it rains, the ground is wet. It rains. So the ground is wet.
2. Write a key: P: it rains. Q: the ground is wet.
3. Write the form: If P, then Q. P. So Q.
4. Fill the form with a new story: P: the bell rings. Q: class is over.
5. Try sentences with “but”, which claims both parts like “and”. Then try “only if” and “not”.
6. Always read your letters back in words.

If you are stuck, make each part a whole sentence that somebody could call false.

## Common Misconceptions
- “P is the rain.” P is a whole statement: it rains.
- “P must mean it rains.” Any statement will do, but keep it through the argument.
- “‘I wear a hat if it is cold’ means if hat, then cold.” The condition stands after “if”: if it is cold, I wear a hat.
- “Not Monday means Tuesday.” It means any other day.
- “It is a bit true.” In this logic a statement is true or false, so make it more exact.

## Questions

```yaml
- question: "In “If P, then Q”, what does P stand for?"
  type: multiple-choice
  options:
    - "a number that we look for"
    - "a statement, true or false"
    - "a question with an answer"
    - "the chance of an event"
  answer: 1
  explanation: "P can be “it rains”, for example. A letter stands for a number in algebra, not here. A question is not true or false."

- question: "In “If P, then Q”, the letter P must always mean “it is raining” and Q “the ground is wet”."
  type: true-false
  answer: false
  explanation: "The letters P and Q can stand for any two statements. For example, P is “you practice daily” and Q is “you improve”."

- question: "Write this argument with letters: If the battery is dead, the car will not start. The battery is dead. So the car will not start."
  type: short-answer
  answer: "P: the battery is dead. Q: the car will not start. The form is: If P, then Q. P. So Q."
  explanation: "The form is: If P, then Q. P. So Q. It is always valid, and its name is modus ponens. Only the letters count here, not the car."
```

## Explainer

Here are two arguments. If it rains, the street is wet. It rains. So the street is wet. And: if a number is even, you can divide it by 2 with nothing left over. Six is even. So you can divide 6 by 2 with nothing left over.

They are about different things, yet they have the same bones. Logic shows the bones with letters.

A letter such as P or Q stands for a whole **statement**, a sentence that is true or false. A **key** says what each letter means. The letters are only labels. Within one argument, each letter keeps its statement from start to end.

Here is a worked example. If the battery is dead, the car does not start. The battery is dead. So the car does not start.

First write the key:
P: the battery is dead
Q: the car does not start

Then write the form:
If P, then Q
P
So Q

Now fill the same form with a new story. P: 14 is even. Q: 14 is divisible by 2. If 14 is even, it is divisible by 2. It is even, so it is divisible by 2. Both arguments stand, because the form is valid. Valid means that true premises always give a true conclusion.

Small words matter when you write letters. The word “but” joins like “and”. A sentence such as “Q if P” means “if P, then Q”, because the condition follows “if”. But “P only if Q” means “if P, then Q”. You may ride only if you have a ticket: whoever may ride has a ticket. The word “or” needs at least one true part, and both may be true. And “not P” only says that P is false.

What do the letters give you? You check a form once. Then you can use it for every topic. The story may change, but the check does not.

What do you lose? The letters drop the story, so you must keep the key to read it back. Without the key, nobody can tell what P said or what Q said.
