---
id: if-then-statements
title: If-Then Statements
domain: formal-sciences-and-logic
course: patterns-and-logic
prerequisites:
- id: true-and-false-statements
  type: hard
builds-toward:
- logical-puzzles
- cause-and-effect-chains
- propositional-logic-introduction
tags:
- logic
- conditionals
- if-then
- reasoning
stage: concrete-operations
status: validated
---

# If-Then Statements

## Core Idea
An if-then sentence has two parts: the if part and the then part. Take a rule from a board game: if you land on a ladder, then you climb up. It promises that every time the if part is true, the then part is true as well. It does not say that anybody lands on a ladder today. The rule still holds. And if you do not land on one, the rule says nothing. You may climb up for another reason, or not at all. Many rules of games, schools and math sound like this.

## How It's Best Learned
1. Begin with a rule that somebody has set: in this town, if it is Monday, then the museum is closed.
2. Find the if part and the then part.
3. Ask four questions. It is Monday: is it closed? Yes. It is open: is it Monday? No. It is closed: is it Monday? We cannot tell. It is Friday: is it open? We cannot tell.
4. The last two are the hard ones. The museum may be closed for a holiday, and the rule says nothing about Friday.
5. Turn a true sentence around. "If it is a dog, then it is an animal" becomes "if it is an animal, then it is a dog". That is false: think of a cat.
6. Sometimes the turned one is true as well: if today is Monday, then tomorrow is Tuesday. Check each time.
7. Try to break a rule: if a thing has wheels, then it has a motor. A wagon breaks it, and one is enough.
8. Play: if I clap, then you touch your head. Touching your head with no clap does not break the rule.
9. Listen to promises. People often mean "only if", so ask what happens otherwise.

Stuck? Put a finger on the if part and ask: is this true here? If not, the rule is silent.

## Common Misconceptions
- You think that if the museum is closed, it must be Monday. Ask if there can be another reason.
- You think no if means no then: it is Friday, so it is open. Read the rule again. It speaks only about Mondays.
- You think a turned-around sentence is always false. Look for something that breaks it. If there is nothing, it is true too.
- You think many examples that fit prove a rule. Look for one that breaks it.
- You think a rule is broken when the if part does not happen. Ask when it would be broken: the if part true, and the then part false.
- You think whoever hears "only if" has made a mistake. Many promises are meant like that, so ask the person.

## Questions

```yaml
- question: "In this sentence the then part comes first: 'The museum is closed if it is Monday.' Which is the if part?"
  type: multiple-choice
  options:
    - "The museum is closed"
    - "It is Monday"
    - "Both parts"
    - "There is none"
  answer: 1
  explanation: "The if part is the one that 'if' belongs to, wherever it stands. The rule is the same: if it is Monday, then the museum is closed."

- question: "Rule: if a box is red, then there is a key in it. This box is blue. The rule tells us that there is no key in it."
  type: true-false
  answer: false
  explanation: "We cannot tell. The rule speaks about red boxes only. A blue box may hold a key or not."

- question: "Rule: if a box is red, then there is a key in it. What would break the rule?"
  type: multiple-choice
  options:
    - "A blue box with a key"
    - "A blue box with no key"
    - "A red box with a key"
    - "A red box with no key"
  answer: 3
  explanation: "Only a red box with no key has the if part and lacks the then part. The rule says nothing about blue boxes."

- question: "'If it is a robin, then it is a bird' is true. Turn it around. Is the new sentence true? How can you show it?"
  type: short-answer
  answer: "If it is a bird, then it is a robin. That is false: an owl is a bird and not a robin."
  explanation: "One bird that is not a robin is enough. A turned-around sentence is a new one and has to be checked by itself."
```

## Explainer

Some sentences tie two parts together: if a box is red, then there is a key in it. The **if part** is "the box is red". The **then part** is "there is a key in it". The sentence does not say that there is a red box. It says that every time there is one, it has a key in it.

Ask four questions, one after the other.

- You see a red box. Is there a key? Yes.
- You see a box with no key. Is it red? No, or the rule would be broken.
- You see a box with a key. Is it red? We cannot tell. Other boxes may hold keys too.
- You see a blue box. Is there a key? We cannot tell. The rule is silent about blue ones.

"We cannot tell" is a real answer, and often the hardest one to give.

Now turn it around: if there is a key in it, then the box is red. That is a new sentence. It may be true or false. "If it is a dog, then it is an animal" is true. Turned around it is false, because of a cat. "If today is Monday, then tomorrow is Tuesday" is true both ways.

What breaks our rule? One red box with no key. Nothing else does.

In daily life people often mean more than they say. "If you help me, then I will read to you." Many people mean "only if". But the words leave the other case open. So ask: will you read anyway?

Try it: write a rule about your home and let somebody try to break it.
