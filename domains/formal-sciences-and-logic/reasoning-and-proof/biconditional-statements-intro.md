---
id: biconditional-statements-intro
title: Biconditional Statements
domain: formal-sciences-and-logic
course: reasoning-and-proof
prerequisites:
  - id: conditional-statements-formal
    type: hard
  - id: converse-inverse-contrapositive-intro
    type: hard
builds-toward:
  - logical-equivalence-intro
  - biconditional-and-equivalence
  - conditional-and-biconditional-statements
tags: [biconditional, if-and-only-if, equivalence, logic]
stage: abstract-reasoning
status: validated
---

# Biconditional Statements

## Core Idea
“P if and only if Q” makes two claims at once: if P, then Q; and if Q, then P. For example, a number is divisible by 10 if and only if it ends in 0. The two parts always go together: both are true or both are false. To break such a sentence, you need just one case where only one part is true.

## How It's Best Learned
1. Write down: “A figure is a square if and only if it has four right angles.”
2. Split it into two sentences:
“If it is a square, it has four right angles.”
“If it has four right angles, it is a square.”
3. Check each one by itself. Draw a figure that breaks one of them, such as a long rectangle.
4. Mend it: “A figure is a square if and only if it has four right angles and four equal sides.”
5. Check both directions again.
6. Find a definition in a schoolbook. It probably says “if.” Try both directions, because both are meant.

Stuck? Look for a case that has one feature and lacks the other. If you find one, the sentence is broken.

## Common Misconceptions
- “‘If and only if’ is just a grand way to say ‘if.’” It says twice as much: the way there and the way back.
- “If both parts are false, the sentence is false.” It holds then too. Only one true part with one false part breaks it.
- “One direction is proved, so I am done.” The other direction needs a proof of its own.
- “A definition says only ‘if,’ so it goes one way.” In mathematics a definition is meant both ways.
- “I found a case where both are true, so it holds.” One case that fits is not all cases.

## Questions

```yaml
- question: "Which sentence is true for all whole numbers from 1 up?"
  type: multiple-choice
  options:
    - "A number is prime if and only if it is odd."
    - "A number is even if and only if it is divisible by 2."
    - "A number is divisible by 3 if and only if it is divisible by 6."
    - "A number has two digits if and only if it is larger than 9."
  answer: 1
  explanation: "For “even” and “divisible by 2” both directions hold, because that is what even means. The others break. The number 9 is odd and not prime. It is also divisible by 3 and not by 6. The number 100 is larger than 9 and has three digits."

- question: "“P if and only if Q” is true when P is true and Q is false."
  type: true-false
  answer: false
  explanation: "It is true only when both parts are true or both are false. If P is true and Q is false, the direction from P to Q is broken."

- question: "Why is this false: “A four-sided figure is a square if and only if it has four equal sides”? Mend it."
  type: short-answer
  answer: "One direction holds: a square has four equal sides. The other fails: a rhombus that leans over has four equal sides and is no square. Mended: a four-sided figure is a square if and only if it has four equal sides and four right angles."
  explanation: "Look at each direction by itself. One figure that breaks one direction is enough. After mending, check both directions again."
```

## Explainer

A club has a rule: “You get the badge if you can tie all six knots.” Nia ties five and gets the badge as well. Was the rule broken? No. The rule does not say what happens to the others.

Now change the rule: “You get the badge if and only if you can tie all six knots.” Now it is broken. The new sentence makes two promises. Whoever can tie all six gets the badge. And whoever has the badge can tie all six.

Look at the four cases that can happen:

- All six knots and a badge: the rule is kept.
- Not all six and no badge: kept.
- All six and no badge: broken.
- Not all six and a badge: broken.

So the two parts must be both true or both false. A sentence like this is called a biconditional. You can write it as “P ↔ Q” or “P iff Q,” with two f's.

Here is a worked example with numbers. The claim is: “n is odd if and only if n + 1 is even.” Here n and k are whole numbers.

Way 1: let n be odd, so n = 2k + 1. Then n + 1 = 2k + 2 = 2(k + 1). That is even.

Way 2: let n + 1 be even, so n + 1 = 2k. Then n = 2k - 1 = 2(k - 1) + 1. That is odd.

Only now is the claim proved. Way 1 alone would be half a proof.

To break a biconditional, one case is enough. “A number is prime if and only if it is odd” falls with 9, which is odd and not prime. It also falls with 2, which is prime and not odd.

Mathematicians mostly write just “if” in a definition, and they mean both ways. In daily talk, “if” often leaves the other direction open. When you need to be sure, ask.
