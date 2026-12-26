---
id: systematic-listing
title: Systematic Listing
domain: formal-sciences-and-logic
course: reasoning-and-proof
prerequisites:
  - id: sorting-by-attributes-logic
    type: soft
  - id: what-is-an-argument
    type: soft
  - id: number-patterns-logic
    type: soft
builds-toward:
  - proof-by-exhaustion-intro
  - pigeonhole-principle-introduction
  - working-backwards-strategy
tags: [problem-solving, enumeration, systematic, organization]
stage: abstract-reasoning
status: validated
---

# Systematic Listing

## Core Idea
A list made as cases come to mind leaves you unsure whether one is missing. A system is a rule that tells you which case comes next. The usual one holds the first choice still, runs through all the others, then changes the first choice. With a system you can say why nothing is missing and nothing comes twice. A full list can prove a claim about all cases, if you check each one.

## How It's Best Learned
You can work alone or with any partner.

1. Settle two things: does the order count, and may a thing come twice?
2. Choose what you hold still, for example the first digit or the largest coin.
3. List everything that goes with it. Then move it one step.
4. Try 25¢ from dimes, nickels and pennies. With 2 dimes there are 2 ways, with 1 dime 4 ways, with none 6 ways: 12.
5. Draw a tree when each case is a row of choices: 3 shirts and 2 pairs of pants give 6 ends.
6. Look for a case that fits two headings.

If you are stuck, make the problem smaller, such as 15¢, or three friends and not six. List that, then grow it.

## Common Misconceptions
- You stop when no more cases come to mind. That shows only that you are tired. A system tells you when you are done.
- Two headings cannot hold the same case. “Numbers that 2 divides” and “numbers that 3 divides” both hold 6.
- AB and BA are always one case. They are one pair of friends, but with 1 and 2 they are two different numbers. Settle first whether the order counts.
- You must always write out the list. Often you can count: 3 shirts with 2 pairs of pants each give 6.
- There is one right system. Any system will do that reaches every case once.

## Questions

```yaml
- question: "How many two-digit numbers can you make from the digits 1, 2 and 3 if both digits must differ?"
  type: multiple-choice
  options:
    - "3"
    - "5"
    - "6"
    - "9"
  answer: 2
  explanation: "The numbers are 12, 13, 21, 23, 31 and 32. A count of 9 would take in 11, 22 and 33 too. A count of 3 would count 12 and 21 as one. A count of 5 adds 3 and 2."

- question: "A list can be complete only if it goes from the smallest case to the largest."
  type: true-false
  answer: false
  explanation: "Any order works if its rule reaches every case once: by last digit, by the largest coin or by the alphabet."

- question: "List all ways to choose toppings from cheese, corn and peppers. No topping is allowed too. Which system did you use?"
  type: short-answer
  answer: "By size: none; cheese; corn; peppers; cheese and corn; cheese and peppers; corn and peppers; all three. That makes 8 ways."
  explanation: "Another good system says yes or no to each topping in turn. Two answers, three times: 2 × 2 × 2 = 8. The case that is most often forgotten is no topping."
```

## Explainer

You want to see three pictures, 1, 2 and 3, in every order on a shelf. You try orders at random and forget which ones you had.

With a system, a rule for what comes next, you need only six: 123, 132, 213, 231, 312, 321. The rule holds the first number still, runs through the rest, then moves the first number on.

Before you begin, ask two questions. Does the order count? May a thing come twice?

Here is one to work through: in how many ways can you make 25¢ from dimes, nickels and pennies? The order in which you lay the coins does not count, and coins may repeat.

Begin with the most dimes.

2 dimes leave 5¢. You can take 1 nickel or 0 nickels: 2 ways.
1 dime leaves 15¢. You can take 3, 2, 1 or 0 nickels: 4 ways.
No dime leaves 25¢. You can take 5, 4, 3, 2, 1 or 0 nickels: 6 ways.

The pennies fill up the rest each time. So there are 2 + 4 + 6 = 12 ways.

Why is nothing missing? Every way has 2, 1 or 0 dimes, and for each we took every possible number of nickels. Why is nothing double? Two lines always differ in dimes or nickels.

What is a full list good for? Take a claim: no two-digit number made of the digits 1, 2 and 3 can be divided by 7.

List them: 11, 12, 13, 21, 22, 23, 31, 32, 33. Check each. 21 is 3 times 7, so the claim is false. Without the list you might have missed it. When nothing breaks a claim, the full list is a proof.

Big lists can often be counted. 5 shirts and 4 pairs of pants give 5 × 4 = 20 outfits, because each shirt goes with each pair once. The count works because the list behind it is orderly.
