---
id: division-with-remainders-3rd
title: Division with Remainders
domain: mathematics
course: 3rd-grade
prerequisites:
- id: division-equal-sharing-2nd
  type: hard
- id: two-digit-by-one-digit-division
  type: soft
builds-toward: []
tags:
- division
- remainders
stage: concrete-operations
status: validated
---
# Division with Remainders

## Core Idea
Sometimes things do not divide evenly. Take 14 ÷ 3. Four groups of 3 use 12, and 2 are left in all. We write 14 ÷ 3 = 4 R2. The R means remainder, which is what is left. The remainder is always less than the number you divide by.

## How It's Best Learned
1. Get about 25 counters or paper clips and count them. Small things are a choking risk for a child under 3 or one who mouths things. Count them out and back in.
2. Lay out 14. Make groups of 3 until you cannot make another full group. You get 4 groups, with 2 left.
3. Write 14 ÷ 3 = 4 R2.
4. Check it: 4 × 3 + 2 = 14.
5. Add one counter: 15 ÷ 3 = 5 R0. Add another: 16 ÷ 3 = 5 R1.
6. Go on. What is left goes 0, 1, 2, 0, 1, 2 and is never 3.
7. Now share 14 among 3 people. Each gets 4, and 2 are left. The numbers are the same, but the story is different.

If you get stuck, count by threes and stop before you pass 14: 3, 6, 9, 12. Then count on from 12 to 14.

## Common Misconceptions
- You may leave too many, as in 17 ÷ 5 = 2 R7. 7 is enough for one more group of 5, so the answer is 3 R2.
- You may skip the check, as with 17 ÷ 5 = 3 R1. 3 × 5 + 1 = 16, not 17.
- You may forget to say what is left. Look at the table and see what still lies there.
- You may always take one more. Ask what the story wants. 14 people in boats for 4 need 4 boats, but 14 eggs with 4 for a cake make 3 cakes.
- You may give the remainder as the answer. Say aloud what each number counts.

## Questions

```yaml
- question: "14 students need to travel in vans that hold 3 passengers each. How many vans are needed?"
  type: multiple-choice
  options:
    - "4 vans, because 14 ÷ 3 = 4 R2"
    - "5 vans, because 2 students are left"
    - "4 vans, because the remainder of 2 can be ignored"
    - "3 vans, because 3 groups of 3 equals 9"
  answer: 1
  explanation: "14 ÷ 3 = 4 R2 — four full vans carry 12 students, with 2 remaining. Since people can't be left behind, you need a 5th van for the 2 remaining students. The math gives 4 R2 in every version of this problem, but the real-world situation determines what to do: when the remainder represents people who still need something, you round up. This is a key lesson of remainders — the arithmetic is fixed; the interpretation is contextual."

- question: "A baker has 23 eggs and needs 4 eggs per batch of muffins. She calculates 23 ÷ 4 = 5 R3. How many complete batches can she make?"
  type: multiple-choice
  options:
    - "6 batches, because you always round up when there's a remainder"
    - "5 batches, because 3 eggs are too few"
    - "3 batches, because the remainder is 3"
    - "4 batches, because 4 eggs per batch"
  answer: 1
  explanation: "23 ÷ 4 = 5 R3 means 5 full groups of 4, with 3 eggs left over. The baker needs complete groups of 4 eggs for each batch — she can't make a partial batch with only 3 eggs. So she makes 5 complete batches, with 3 eggs left unused. Rounding up to 6 would require 24 eggs, and she only has 23. Here the remainder is kept as leftover material, not rounded up — contrast this with the van problem, where leftover passengers need a vehicle."

- question: "The remainder in a division problem is always smaller than the divisor."
  type: true-false
  answer: true
  explanation: "True. Look at 14 ÷ 3 = 3 R5. It goes back to 14, but 5 left is enough for one more group of 3. So the answer is 4 R2. What is left must be less than the number you divide by."

- question: "For the same division problem, the remainder always means you should round up to the next whole number."
  type: true-false
  answer: false
  explanation: "What you do with the remainder depends entirely on the context. For the van problem, you round up (leftover students still need a ride). For cutting 3-foot pieces from a 14-foot rope, you get 4 pieces and 2 feet of scrap — you keep only complete pieces and the remainder is waste. The math (4 R2) is the same in both cases; the situation determines the interpretation. Always read the question to decide whether to round up, round down, or report the remainder."

- question: "Why does the same division problem sometimes call for rounding up and sometimes for ignoring the remainder? What determines which you do?"
  type: short-answer
  answer: "The division problem itself always produces the same result — quotient and remainder are fixed by the numbers. What changes is the real-world meaning of the remainder. You round up when the leftover amount still needs to be accounted for (passengers needing a ride, people needing seats). You keep or ignore the remainder when incomplete groups don't count (partial batches that can't be made, scrap material that's wasted). Always read the question to understand what the leftovers represent in the situation."
  explanation: "This is the most important conceptual move with remainders: separating the arithmetic (which is mechanical and fixed) from the interpretation (which requires understanding the context). Students who always round up or always ignore the remainder are applying a rule without thinking — the skill is to recognize what the situation actually demands."
```

## Explainer

You have 12 cookies for 3 friends. Each friend gets 4, and none are left. Now you have 14 cookies. Each friend still gets 4, and 2 are left. Those 2 are too few to give each of the 3 friends one more.

What is left is called the remainder. Write it like this: 14 ÷ 3 = 4 R2. Say: 4, remainder 2. The same sum can also mean groups of 3. From 14 you make 4 groups, and 2 are too few for another group.

The remainder is always less than the number you divide by. If 5 were left, you could make one more group of 3. Try adding one each time. When you divide 12, 13, 14 and 15 by 3, what is left is 0, 1, 2 and 0.

You can check an answer. Take the groups times their size and add what is left: 4 × 3 + 2 = 14. Now look at 17 ÷ 5 = 2 R7. It goes back to 17, but too much is left. The right answer is 3 R2.

In a story, read what is asked. Say 14 people travel with 3 in a van. They need 5 vans, since nobody stays behind. Now cut 14 feet of rope into pieces of 3 feet. You get 4 pieces. Or share 14 stickers among 3 people. 2 stickers are left. The same sum gives three answers: 5, 4 and 2.
