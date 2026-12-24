---
id: logical-puzzles
title: Logical Puzzles
domain: formal-sciences-and-logic
course: patterns-and-logic
prerequisites:
- id: if-then-statements
  type: hard
- id: and-or-everyday
  type: hard
- id: negation-logic-intro
  type: hard
- id: all-some-none
  type: soft
- id: odd-one-out
  type: soft
builds-toward:
- propositional-logic-introduction
tags:
- logic
- puzzles
- reasoning
- problem-solving
- deduction
stage: concrete-operations
status: validated
---

# Logical Puzzles

## Core Idea
Logical puzzles are problems that require combining clues to reach a conclusion through reasoning rather than calculation. They use the logical tools you have learned — true/false evaluation, if-then reasoning, and/or combinations, negation, and process of elimination — in combination. Solving a logic puzzle means organizing information, eliminating impossible options, and deducing the answer step by step. This is deductive reasoning in action: starting with given facts and rules, and reaching a conclusion that must be true.

## How It's Best Learned
You need paper and a pencil. Here is the puzzle. Ana, Ben and Cal each have one pet: a cat, a dog or a fish. No two have the same. Ana does not have the cat. Ben has the fish.

1. Draw a table with the names down the side and the pets along the top.
2. Read the first clue. Put a cross where Ana and cat meet.
3. Read the second clue. Put a check where Ben and fish meet. Cross out the rest of his row and the rest of the fish column.
4. Look for a row with one empty box. Ana has only the dog left.
5. The cat is left for Cal.
6. Read each clue once more with the answer. Does all of it fit?
7. Ask, could it be any other way? If not, you are sure.
8. Now draw a secret answer and write clues for somebody else.

If you are stuck, read all the clues again. One that did not help before may help now.

## Common Misconceptions
- You may guess, find that it fits and stop. Another way may fit too, so ask what rules it out.
- You may forget to cross out the row and the column after a check. Remember that each thing belongs to one person.
- You may skip a clue that does not help at once. Put a dot beside it and come back.
- You may keep it all in your head. Draw the table.
- You may take a name for the answer because it is in the clue. Read what the clue says about it.

## Questions

```yaml
- question: "Three students — Ava, Ben, and Cal — each play a different instrument: piano, drums, or guitar. Ava does not play drums. Cal does not play piano or drums. What instrument does each student play?"
  type: multiple-choice
  options:
    - "Ava: piano, Ben: drums, Cal: guitar"
    - "Ava: guitar, Ben: piano, Cal: drums"
    - "Ava: drums, Ben: guitar, Cal: piano"
    - "Ava: piano, Ben: guitar, Cal: drums"
  answer: 0
  explanation: "Start with Cal: he does not play piano or drums, so he must play guitar. Now Ava: she does not play drums, and guitar is taken by Cal, so she plays piano. That leaves drums for Ben. The answer is Ava: piano, Ben: drums, Cal: guitar. Each clue eliminates options until only one possibility remains — that is deductive reasoning."

- question: "A clue says: The person with the red hat does not sit next to the person with the blue hat. What do you do with it?"
  type: multiple-choice
  options:
    - "Look for colors that come again and again in the row"
    - "Cross out every seating with red next to blue"
    - "Add up how many hats there are in all, then share them"
    - "Skip it, because it does not say where anybody sits"
  answer: 1
  explanation: "A clue with not rules things out. Every seating with red beside blue is gone. What is left is a shorter list, and other clues make it shorter still."

- question: "You try one answer, and it fits every clue. This alone proves that no other answer fits."
  type: true-false
  answer: false
  explanation: "Another answer may fit as well. If the only clue is that Ana does not have the cat, she may have the dog or the fish. You are sure only when everything else is ruled out."

- question: "Why is it important to use ALL the clues in a logic puzzle, even ones that seem unhelpful at first?"
  type: short-answer
  answer: "Every clue in a well-designed puzzle provides information, even if it is not immediately obvious how to use it. Some clues eliminate options (negation clues like 'X is not Y'). Some clues establish relationships ('X is next to Y'). Some clues only become useful after other clues have been applied. Skipping a clue means potentially missing an elimination that would simplify later steps. A good puzzle has exactly one answer that fits all the clues together, so check your answer against every clue."
  explanation: "This lesson applies beyond puzzles. In mathematics, science, and real-world problem-solving, relevant information is not always obviously useful upfront. The discipline of considering all available evidence before drawing conclusions is a core reasoning skill."
```

## Explainer

In a logic puzzle you do not guess. You rule things out. Each clue crosses something out, and what is left must be the answer.

Here is one. Mia, Noah and Olivia each like one color best: red, blue or green. No two like the same. Clue 1 says Mia does not choose red. Clue 2 says Noah chooses neither red nor green.

Clue 2 leaves only blue for Noah. Blue is now taken, and Mia does not choose red, so Mia has green. Red is left for Olivia.

A table helps. Put the names down the side and the colors along the top. Make a cross for no and a check for yes. After a check, cross out the rest of that row and column.

With one clue you often cannot tell yet. From clue 1 alone, Mia may have blue or green. So there are three answers to a claim: it must be so, it cannot be, or it is still open.

Clues can also put things in order. Ben is older than Ana, and Cal is younger than Ana. So the order is Ben, Ana, Cal.

When you have an answer, read every clue again. Some puzzles have a clue that you do not need. Check it anyway.
