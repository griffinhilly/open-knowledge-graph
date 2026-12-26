---
id: converse-inverse-contrapositive-intro
title: Converse, Inverse, and Contrapositive
domain: formal-sciences-and-logic
course: reasoning-and-proof
prerequisites:
  - id: conditional-statements-formal
    type: hard
  - id: true-and-false-statements
    type: soft
builds-toward:
  - biconditional-statements-intro
  - logical-equivalence-intro
  - proof-by-contradiction-introduction
  - converse-inverse-contrapositive
tags: [converse, inverse, contrapositive, conditional, logic]
stage: abstract-reasoning
status: validated
---

# Converse, Inverse, and Contrapositive

## Core Idea
“If it is a dog, it is an animal.” From this you can make three more sentences. The **converse** turns it round: if it is an animal, it is a dog. That is false. The **inverse** denies both parts: if it is not a dog, it is not an animal. That is false too. The **contrapositive** turns and denies: if it is not an animal, it is not a dog. That is true. The original and the contrapositive always go together.

## How It's Best Learned
1. Write an if-sentence you know is true on two strips of paper. One strip holds the if-part and one the then-part.
2. Swap the strips. This is the converse.
3. Put them back and write “not” on both. This is the inverse.
4. Now swap them. This is the contrapositive.
5. Look for a case that breaks each one.
6. Do it with a second sentence. Which ones agree again?

If you are stuck, think of dogs, horses and stones, and try each new sentence on them. You can work alone or with a partner.

## Common Misconceptions
- “If the rule is true, it is also true turned round.” All dogs are animals; not all animals are dogs.
- “The inverse is all right, for I only put in two nots.” A horse is not a dog, and it is an animal.
- “The converse is always false.” Sometimes it is true: “If today is Monday, tomorrow is Tuesday.”
- “The contrapositive is weaker, for it speaks of what is not.” It says just as much as the original.
- “Not all are here means all are not here.” When you deny a part, mind the little words.

## Questions

```yaml
- question: "What is the contrapositive of 'If a number is divisible by 6, then it is divisible by 3'?"
  type: multiple-choice
  options:
    - "If a number is divisible by 3, then it is divisible by 6"
    - "If a number is not divisible by 6, then it is not divisible by 3"
    - "If a number is not divisible by 3, then it is not divisible by 6"
    - "If a number is divisible by 3, then it is not divisible by 6"
  answer: 2
  explanation: "For the contrapositive, change the places and deny both parts. It is true just when the original is: if 3 does not divide a number, 6 cannot either. “If divisible by 3, then by 6” is the converse. “If not divisible by 6, then not by 3” is the inverse."

- question: "A conditional statement and its converse are always logically equivalent."
  type: true-false
  answer: false
  explanation: "A conditional and its converse can have different truth values. 'If it is a square, then it has four sides' is true, but its converse 'If it has four sides, then it is a square' is false (rectangles have four sides but are not squares). Only the contrapositive is guaranteed to match the original."

- question: "Given the statement 'If an animal is a penguin, then it cannot fly,' write the converse, inverse, and contrapositive, and state which are logically equivalent to the original."
  type: short-answer
  answer: "Converse: 'If an animal cannot fly, then it is a penguin.' Inverse: 'If an animal is not a penguin, then it can fly.' Contrapositive: 'If an animal can fly, then it is not a penguin.' The contrapositive is logically equivalent to the original. The converse and inverse are equivalent to each other but not to the original."
  explanation: "The converse is false (ostriches cannot fly but are not penguins). The inverse is false (ostriches are not penguins but cannot fly). The contrapositive is true — any animal that can fly is definitely not a penguin. So the original and the contrapositive go together, and so do the converse and the inverse."
```

## Explainer

A poster says, “Champions eat Crunchy Oats.” Leo buys two boxes. What has he done?

The poster says: if somebody is a champion, they eat the oats. Leo has turned it round: if I eat the oats, I will be a champion. That was not on the poster.

The turned sentence is called the **converse**. An if-sentence has three relatives in all.

Work through this one: “If a number ends in 0, then it is even.” The **if-part** comes after “if,” and the **then-part** comes after “then.”

1. **Converse:** swap the parts. “If a number is even, it ends in 0.” The number 8 breaks it.
2. **Inverse:** deny both parts. “If a number does not end in 0, it is not even.” The number 8 breaks this too.
3. **Contrapositive:** swap and deny. “If a number is not even, it does not end in 0.” A case that breaks it would be odd and end in 0. There is none.
4. So the original and the contrapositive hold. The converse and inverse are broken by the same number.

That is no accident. Only a case with the first part and without the second breaks the original. The contrapositive says that without the second, you do not have the first. The very same case breaks it. So the two always stand or fall together, and are called **equivalent**. Converse and inverse make a pair of their own.

Sometimes a converse is true. “If a whole number is even, the next one is odd” also holds turned round. Then you may join both and say “if and only if.”

What is this good for? If a rule is hard to test from the front, take it from behind. “If the cake is done, the stick comes out clean.” The stick is sticky, so the cake is not done. You have used the contrapositive, and quite rightly.

In everyday talk, “if” can hint at more than it says. Here it means only what is written.
