---
id: counting-principles-fundamentals
title: Counting Principles and Multiplication Principle
domain: mathematics
course: discrete-math
prerequisites: []
builds-toward:
- permutations-and-arrangements
- combinations-and-selections
tags:
- combinatorics
- counting
- foundations
stage: formal-systems
status: validated
---

# Counting Principles and Multiplication Principle

## Core Idea
The multiplication principle: a first step can be done in m ways. After each of them a second step can be done in n ways. Then both together can be done in m × n ways. This works for any number of steps. The addition principle: if a result comes from exactly one of two separate cases, with m and n ways, there are m + n results. Most counting tasks are a mix of the two.

## How It's Best Learned
1. Count the outfits from 3 shirts and 2 pairs of pants. List all six, then get the same number as 3 · 2.
2. Count two-digit codes with different digits: 10 · 9. The list of second digits changes from case to case, but its length does not.
3. Count pairs (a, b) of numbers from 1 to 4 with b smaller than a. Draw a tree: 0 + 1 + 2 + 3. Here no single product works.

Before each new task, ask three questions. Do the choices come one after the other, or is it one or the other? May something repeat? Does the order matter?

If you are stuck or in doubt, make the task smaller until you can list all results. Then compare the list with your formula.

## Common Misconceptions
- “You may multiply only if the choices are independent.” The second choice may depend on the first, as in codes without repeats (10 · 9). Only the number of ways must be the same each time.
- “And means multiply, or means add.” Often, but not always. From 1 to 100, the numbers divisible by 2 or by 5 overlap: 50 + 20 − 10 = 60. Here “or” includes numbers divisible by both.
- “At least one: fix one and let the rest be free.” That counts many results twice. Take all results minus those with none.
- “Two dice give 21 results.” You get 21 if you cannot tell the dice apart and 36 if you can. Only the 36 are equally likely for fair dice.

## Questions

```yaml
- question: "A restaurant offers a lunch special: choose 1 soup from 4 options OR 1 sandwich from 6 options (you pick exactly one dish). A set meal requires choosing 1 soup AND 1 sandwich. How many distinct selections are available under each option?"
  type: multiple-choice
  options:
    - "Lunch special: 24 options (4 × 6); Set meal: 10 options (4 + 6)"
    - "Lunch special: 10 options (4 + 6); Set meal: 24 options (4 × 6)"
    - "Both have 10 options — you are making one selection from two categories in each case"
    - "Both have 24 options — the categories are independent so you always multiply"
  answer: 1
  explanation: "The lunch special presents mutually exclusive alternatives — you pick one thing from a combined pool of 4 + 6 = 10 dishes (addition principle). The set meal is made in two steps — one soup AND one sandwich — giving 4 × 6 = 24 combinations (multiplication principle). The central skill in combinatorics is recognizing which principle applies: add when choosing between alternatives (one or the other), multiply when each way of one step goes with the same number of ways of the next (one of each). Confusing the two is the most common error."

- question: "A password has exactly 3 characters, each a digit from 0 to 9. Digits may repeat. How many passwords are there?"
  type: multiple-choice
  options:
    - "30, from 10 + 10 + 10"
    - "1,000, from 10 · 10 · 10"
    - "720, from 10 · 9 · 8"
    - "59,049, from 3 multiplied by itself ten times"
  answer: 1
  explanation: "Each of the 3 places has 10 ways, and each way of one place goes with each way of the others: 10 · 10 · 10. A sum would count passwords of one character from three separate lists. 10 · 9 · 8 forbids repeats. 3 to the power of 10 swaps places and digits."

- question: "If a task can be done in one of m ways or in one of n other ways, but not both, there are m × n ways in all."
  type: true-false
  answer: false
  explanation: "Exactly one of two separate cases happens, so the lists are put one after the other: m + n. You multiply when one step follows another and each way of the first goes with n ways of the second."

- question: "The addition principle applies when you are choosing one item from two disjoint sets of options (either/or), while the multiplication principle applies when you are making one selection from each of multiple independent sets (one of each)."
  type: true-false
  answer: true
  explanation: "True. This is the core distinction. Addition is for disjoint alternatives: 'I will do task A OR task B.' The total outcomes are the number of ways to do A plus the number of ways to do B — provided the sets are mutually exclusive (no overlap). Multiplication is for sequential selections: 'I will do task A AND THEN task B.' The total outcomes are the product of the choices at each step. The diagnostic question to ask in any counting problem: are you making a sequence of choices (each with a fixed number of ways), or choosing among alternatives (picking exactly one option from a menu)?"

- question: "Explain the key difference between when to add and when to multiply in counting problems, using one concrete example of each."
  type: short-answer
  answer: "Add when the choices are mutually exclusive alternatives — you select exactly one option from a combined pool. Example: a store sells 4 red shirts and 6 blue shirts; if you buy exactly one shirt, you have 4 + 6 = 10 choices. Multiply when you choose in steps and each step has the same number of ways whatever came before. Example: you buy one shirt (4 options) AND one pair of pants (3 options); the number of outfits is 4 × 3 = 12. The test: does a result come from one list or the other, with no overlap? Then add. Does it need one step and then the next? Then multiply."
  explanation: "Many real problems disguise which principle applies. The phrase 'how many ways can you...' often hides whether you are doing both things or choosing between them. Drawing a slot for each decision — and labeling it with how many options it has — then multiplying all the slots is a reliable technique for sequential problems. Switching to addition when the slots represent alternatives (not sequences) is the correction."

- question: "How many three-digit numbers (100 to 999) are even and have three different digits?"
  type: multiple-choice
  options:
    - "328"
    - "360"
    - "450"
    - "320"
  answer: 0
  explanation: "Split by the last digit. If it is 0: 9 · 8 = 72. If it is 2, 4, 6 or 8 (4 ways), the first digit is neither 0 nor the last one (8 ways) and the middle one has 8 ways: 4 · 8 · 8 = 256. Together 328. 360 comes from 5 · 9 · 8, which lets 0 stand first. 450 counts all even numbers. 320 comes from 5 · 8 · 8 and forgets that a last 0 leaves more choices."
```

## Explainer

The **multiplication principle** is the engine that drives almost all of combinatorics. It rests on one simple observation: when you make choices one after another, multiply the numbers of options. The condition: each step has the same number of options whatever came before. Suppose you're getting dressed and you have 4 shirts and 3 pairs of pants. For each of the 4 shirts, you can pair it with any of the 3 pants — so there are 4 × 3 = 12 distinct outfits. Every shirt has 3 partners. This equal number is what allows you to multiply.

The principle extends to any number of stages. If you also choose from 2 pairs of shoes, your outfit count becomes 4 × 3 × 2 = 24. The key mental move is to think of each decision as a "slot" in a sequence. How many ways can you fill the first slot? The second? The third? Then multiply. This is why counting problems are often called "filling-slots" problems — breaking a complex scenario into steps, each with a fixed number of ways, turns a hard question into a multiplication problem.

The **addition principle** is the companion rule for mutually exclusive situations. If one task can be done in m ways, and a completely different task in n ways, and you're doing *one or the other* (not both), the total is m + n. Deciding when to add versus multiply is the central skill: multiply when the steps come one after another, add when they are separate alternatives. A menu with 3 appetizers and 5 entrees gives 3 × 5 = 15 meal combinations (you pick one of each), but if the restaurant has 3 meat options and 5 vegetarian options and you pick exactly one dish, you have 3 + 5 = 8 total choices.

**A worked example.** How many four-digit codes contain at least one 7? Step 1: count all codes. Each of the four places has 10 digits: 10 · 10 · 10 · 10 = 10,000. Step 2: count the opposite, codes without a 7. Each place has 9 digits: 9 · 9 · 9 · 9 = 6,561. Step 3: subtract: 10,000 − 6,561 = 3,439. Now look at a tempting short cut: “choose the place of the 7 (4 ways), let the other three be free (1,000 ways): 4,000.” That is too many. The code 7731 is counted twice, once for each 7.

**When earlier choices matter.** For four-digit codes without repeats, the digits you may still use depend on what came before. But their number does not: 10, 9, 8, 7. So you multiply: 5,040.

**Where one product fails.** Choose a from 1 to 4, then a smaller b. After a = 1 there is no b, after a = 4 there are three. The number of ways changes, so you split into cases and add: 0 + 1 + 2 + 3 = 6. A small tree shows at once which kind of task you have.
