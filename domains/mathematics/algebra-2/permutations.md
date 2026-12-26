---
id: permutations
title: Permutations
domain: mathematics
course: algebra-2
prerequisites:
  - id: factorial
    type: hard
  - id: counting-principles-probability-and-statistics
    type: hard
builds-toward:
  - combinations
  - probability-with-combinatorics
tags: [combinatorics, permutations, counting, order-matters]
stage: abstract-reasoning
status: validated
---

# Permutations

## Core Idea
A permutation is an arrangement in which the order matters.
The first place has n choices, the next n − 1, and so on, and you multiply them.
For 3 prizes among 10 runners that is 10 × 9 × 8 = 720.
The short form is P(n, r) = n! / (n − r)!, for r places out of n things.
Nothing comes twice; if it may, the choices stay the same each time.

## How It's Best Learned
1. Write A, B, C and D on slips. Fill two boxes in every way, with a plan: A first, then B first. There are 12 ways.
2. See the product: 4 × 3.
3. Use it on a race with 10 runners and 3 places: 10 × 9 × 8.
4. Write the same as 10! / 7! and cancel.
5. Ask two questions in every story. Does the order matter? May a thing come again?
6. Change the story so that the answer changes, such as three equal prizes or a lock with digits.

If you are stuck, solve it with three things first and list them all.

## Common Misconceptions
- “For 3 places and 10 runners it is 10 × 10 × 10.” A runner cannot take two places: 10 × 9 × 8.
- “It is 10 + 9 + 8.” Each choice goes with each next one, so multiply.
- “Choosing 3 of 8 apples for a pie is a permutation.” The order does not matter there.
- “P(8, 3) is 8! / 3!.” Divide by (8 − 3)! = 5! instead.
- “A code with repeating digits is 10 × 9 × 8.” Nothing is used up: 10 × 10 × 10.

## Questions

```yaml
- question: "A club of 10 chooses a president, a vice president and a treasurer, three different people. How many results are there?"
  type: multiple-choice
  options:
    - "1,000"
    - "30"
    - "720"
    - "120"
  answer: 2
  explanation: "The product is 10 × 9 × 8 = 720. The answer 1,000 would let one person have two jobs. The answer 120 counts groups without jobs. The answer 30 is only 10 × 3."

- question: "Which one is counted by 10 × 9 × 8?"
  type: multiple-choice
  options:
    - "codes of 3 digits, with repeats"
    - "codes of 3 different digits"
    - "groups of 3 out of 10 people"
    - "10 books in 3 different boxes"
  answer: 1
  explanation: "The second digit has one choice fewer and the third two fewer. With repeats it would be 10 × 10 × 10. For a group the order does not count, which gives 120. Ten books with 3 box choices each means 3 multiplied ten times."

- question: "P(n,r) = n!/(n−r)! tells in how many orders you can place r of n different things, when no thing comes twice."
  type: true-false
  answer: true
  explanation: "The first place has n choices, the next n − 1, and so on, for r places. Take 5 things and 3 places: 5 × 4 × 3 = 60. The rule gives the same: 5! / 2! = 120 / 2 = 60."

- question: "The number of ways to arrange all 5 books on a shelf equals P(5,3), because you are placing 5 objects in 3 possible positions."
  type: true-false
  answer: false
  explanation: "All 5 books stand on the shelf: 5 × 4 × 3 × 2 × 1 = 120. The number P(5,3) = 5 × 4 × 3 = 60 is for only 3 of the 5 books."

- question: "For 3 places out of 10, why do you sometimes count 10 × 9 × 8 and sometimes 10 × 10 × 10? Give an example of each."
  type: short-answer
  answer: "In P(n, r), no thing comes twice, so the choices get fewer at each place. In a count such as 10 × 10 × 10, a thing may come again, so each place has all the choices. For 10 runners and 3 places, you count 10 × 9 × 8 = 720, because nobody takes two places. In a code of 3 digits, a digit may come again: 10 × 10 × 10 = 1,000."
  explanation: "Ask whether a thing is used up. A runner who has won gold cannot win silver too. A digit in a code is never used up."
```

## Explainer

Ten runners start a race. Gold, silver and bronze go to the first three. How many results are possible?

Fill the places one by one. Any of the 10 runners can win gold. Then 9 runners are left for silver. After that, 8 are left for bronze. Every choice for gold goes with every choice for silver, so you multiply:
10 × 9 × 8 = 720

This is a **permutation**: an arrangement where the order matters and nothing comes twice. Gold for Ana and silver for Ben is not the same as the reverse. Each runner can stand in only one place.

There is a short way to write it. The sign n! means n times every whole number below it, down to 1. So 10! / 7! is 10 × 9 × 8, because 7! cancels. In general, P(n, r) = n! / (n − r)!, for r places out of n things.

Here is a worked example. You have 6 different books, and 4 fit on a shelf. In how many ways can you fill it?

There are 4 places, so there are 4 factors:
6 × 5 × 4 × 3 = 360
With the rule:
6! / 2! = 720 / 2 = 360
Both agree. Check the idea with a small case. Take 3 books and 2 places:
AB, AC, BA, BC, CA, CB
That is 6, and 3 × 2 = 6.

Before you count, ask two questions. Does the order matter? May a thing come again? Say three equal tickets go to 10 people. The order does not matter, so each group was counted 6 times: 720 / 6 = 120. A code with 3 digits that may repeat has 10 × 10 × 10 = 1,000 choices. There a digit is never used up, so every place has all 10.
