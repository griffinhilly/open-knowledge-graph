---
id: all-some-none
title: All, Some, and None
domain: formal-sciences-and-logic
course: patterns-and-logic
prerequisites:
- id: true-and-false-statements
  type: hard
- id: negation-logic-intro
  type: hard
- id: venn-diagrams-logic
  type: soft
builds-toward:
- logical-puzzles
- quantifier-notation-and-basics
tags:
- logic
- quantifiers
- all
- some
- none
- reasoning
stage: concrete-operations
status: validated
---

# All, Some, and None

## Core Idea
"All," "some," and "none" describe how many members of a group satisfy a condition. "All birds have feathers" claims every single bird does. "Some birds can fly" claims at least one can. "No birds are mammals" claims zero are. These words — called quantifiers — determine the strength of a statement. "All" is the strongest claim (every member, no exceptions). "None" is equally strong in the opposite direction. "Some" is the weakest (just one example is enough). Understanding quantifiers is critical for evaluating arguments: a single counterexample disproves an "all" claim but does not touch a "some" claim.

## How It's Best Learned
1. Get eight spoons and blunt forks. Lay them all toward the door.
2. Say: all of them point to the door. Turn one round. Now the sentence is false.
3. Say: some of these are forks. One fork is enough to make it true.
4. Say: none of these is red. Look at every one to be sure.
5. For each sentence ask, what single find would settle it? One find can break an all or a none sentence. One find can show a some sentence. If you do not find it, look at every one.
6. Try: all the books on this shelf have page numbers. Look for one without. Let a grown-up reach high shelves; nobody climbs on furniture.
7. Lay eight things so that all of these are true: all lie flat, some are forks, none touches another.
8. Say what follows. All big boxes are blue, and this box is blue. Is it big? We cannot tell.

If you are stuck, ask what one thing would prove you wrong.

## Common Misconceptions
- You may think some means not all. In daily talk it often does, but in logic it means at least one, and it may be all.
- You may be sure after a few that fit. For an all sentence, look at every one.
- You may think one that does not fit breaks a some sentence. One black cat is enough for some cats are black, whatever the others look like.
- You may turn a sentence round. All roses are flowers does not say that all flowers are roses.
- You may say none when it is only not all. One red sock among blue ones means not all are blue. It does not mean that none are.

## Questions

```yaml
- question: "Somebody says: All rectangles are squares. What shows that this is false?"
  type: multiple-choice
  options:
    - "A rectangle with four equal sides"
    - "A shape with three sides, such as a triangle"
    - "A rectangle that is 3 by 5 inches"
    - "A square that stands on one of its corners"
  answer: 2
  explanation: "One rectangle that is no square is enough. A 3 by 5 shape is a rectangle, but its sides are not all equal. A rectangle that is a square does not break the sentence. A triangle is not a rectangle, so the sentence says nothing about it."

- question: "In logic, 'some cats are black' is true even if all cats are black."
  type: true-false
  answer: true
  explanation: "In logic, 'some' means 'at least one.' If all cats are black, then certainly at least one is — so 'some cats are black' is true. This is different from everyday speech, where 'some' often implies 'some but not all.' In logic, 'some' is the minimum claim: at least one exists. It does not exclude the possibility that all do."

- question: "What is the fewest number of counterexamples needed to disprove the claim 'No dogs can swim'?"
  type: multiple-choice
  options:
    - "You need to show that most dogs can swim"
    - "You need to show that all dogs can swim"
    - "Just one dog that can swim is enough"
    - "You need to find at least ten swimming dogs"
  answer: 2
  explanation: "A 'none' claim says zero members satisfy the condition. Finding just one dog that can swim shows that the number is not zero, disproving the claim. You do not need to show that most or all dogs can swim — one counterexample is sufficient. 'None' claims are fragile in this way: a single exception breaks them."

- question: "Explain why 'all' claims are easy to disprove but hard to prove, while 'some' claims are easy to prove but hard to disprove."
  type: short-answer
  answer: "An 'all' claim says every single member satisfies the condition. To disprove it, you only need one counterexample. But to prove it, you must check every member — which might be impractical or impossible. A 'some' claim says at least one member satisfies the condition. To prove it, you only need to find one example. But to disprove it, you must check every member and show that none satisfy it. The strength of the claim determines the difficulty: strong claims ('all,' 'none') are easy to attack but hard to defend; weak claims ('some') are easy to defend but hard to attack."
  explanation: "This asymmetry is fundamental to logic, science, and law. Say all the pens in this box write. One dry pen breaks it, but to be sure that it is true you must try every pen. Understanding quantifier strength is understanding the logic of evidence."
```

## Explainer

The words all, some and none tell how many of a group are meant. All means every single one. None means not a single one. Some means at least one.

In daily talk, some often means a few but not all. In logic it means at least one, and all is allowed. So in a row of four red blocks, "some are red" is true, and so is "all are red".

One find can break an all sentence. "All birds can fly" is false, because the penguin cannot. One find can break a none sentence. "No mammal lays eggs" is false, because the platypus does. One find can show a some sentence. For "some birds can swim", a duck is enough.

The other way takes more work. To show an all or a none sentence, or to break a some sentence, you must look at every one.

Other words hide the same three. Every, each and everybody mean all. Not a single and nothing mean none. There is and at least one mean some.

Now see what follows. All the big boxes are blue, and this one is big. So it is blue. Another box is blue. Is it big? We cannot tell, because small ones may be blue too. A third box is not blue. Then it is not big.
