---
id: regrouping-subtraction-trading-tens-for-ones
title: 'Regrouping in Subtraction: Trading Tens for Ones'
domain: mathematics
course: 2nd-grade
prerequisites:
- id: subtraction-within-20
  type: hard
- id: place-value-tens-and-ones
  type: hard
builds-toward:
- two-digit-subtraction-with-regrouping
- three-digit-subtraction-with-regrouping
tags:
- regrouping
- subtraction
- place-value
stage: concrete-operations
status: validated
---

# Regrouping in Subtraction: Trading Tens for Ones

## Core Idea
When subtracting and the ones digit of the top number is smaller than the ones digit of the bottom number, you trade one ten for ten ones. This gives you enough ones to subtract. For example, to solve 32 - 17, regroup 32 as 2 tens and 12 ones, then subtract.

## How It's Best Learned
1. No blocks to buy: cut strips of ten squares and single squares from squared paper, or bundle toothpicks in tens, with some loose ones. Your child lays out 32, only this number. What is taken away does not lie there.
2. Say, "Give me 17." There are only 2 single squares, so your child cuts one strip into ten squares.
3. Stop and ask how much there is now. It is still 32: 2 tens and 12 ones.
4. Your child gives 17 away, and 15 are left.
5. Write each step right after the hands did it: cross out the 3, write 2 above it, then 12 ones.
6. Check: 15 + 17 = 32.
7. With cards 2, 5, 7, 8, make a take-away where you must open a ten, 82 − 57 = 25, and one where you do not, 78 − 25 = 53.
8. If your child is stuck, ask, "43 is 3 tens and how many ones?" Practice only this.

Use blunt scissors, sitting down. A grown-up counts toothpicks out and in, and they are not for running about. Small pieces are a choking risk for a child under 3 or one who mouths things. Count them out and back in.

## Common Misconceptions
- The smaller digit is taken from the larger: 32 − 17 = 25. Say, "You have 2 ones and need 7." Check: 25 + 17 is 42, not 32.
- The opened ten is still counted, which can also give 32 − 17 = 25. Ask, "How did you get the 2?" Cross out the ten at once.
- Your child thinks there is more after opening a ten. Nothing was added, so count the squares.
- A ten is opened though there are enough ones. Look at the ones first.
- The 0 in 50 − 26 is skipped. There are no ones there, so open a ten: 10 ones.

## Questions

```yaml
- question: "To solve 43 − 18, you need to regroup. After the trade, how should the top number be represented in the written problem?"
  type: multiple-choice
  options:
    - "3 tens and 13 ones — one ten was opened into ten ones"
    - "4 tens and 13 ones — you add ten to the ones but keep the tens digit the same"
    - "3 tens and 3 ones — you reduce both digits by one when you regroup"
    - "5 tens and 3 ones — you borrow by adding to the tens digit"
  answer: 0
  explanation: "43 starts as 4 tens and 3 ones. Since 3 < 8 (you can't subtract 8 ones from 3 ones), you trade one ten for ten ones: 4 tens → 3 tens, and 3 ones → 13 ones. The tens digit MUST drop from 4 to 3 to reflect the trade. Option B is the most common error — students add the ten to the ones column but forget to reduce the tens digit, as if the ten appeared from nowhere instead of being traded from the tens column."

- question: "Emma solves 52 − 27. In the ones column, she writes '7 − 2 = 5' (subtracting the top from the bottom since 2 < 7). In the tens column she writes '5 − 2 = 3,' and gets 35. What error did Emma make?"
  type: multiple-choice
  options:
    - "She should have subtracted the tens column first, then the ones"
    - "She turned the ones round and took 2 from 7 instead"
    - "She used the wrong fact: 7 − 2 = 5 is correct, so her error must be in the tens"
    - "She regrouped correctly but forgot to update the tens digit"
  answer: 1
  explanation: "When the top ones digit (2) is smaller than the bottom ones digit (7), you cannot simply subtract in either direction and get the right answer. The correct approach is regrouping: trade a ten to get 12 ones, then compute 12 − 7 = 5 ones and 4 − 2 = 2 tens, giving 25. Emma flipped the subtraction (doing 7 − 2 instead of regrouping to do 12 − 7) — a common error that always produces wrong answers. The correct answer is 25, not 35."

- question: "When you regroup in a subtraction problem by trading one ten for ten ones, the total value of the top number changes."
  type: true-false
  answer: false
  explanation: "Regrouping is a reorganization, not a change in value. The number 32 written as '3 tens and 2 ones' represents the same quantity as '2 tens and 12 ones' — both equal 32. You are simply changing *how the number is grouped* within the place value columns, not changing the number itself. Understanding this is essential: if the value changed, subtraction wouldn't work correctly. The trade is just a bookkeeping move to create enough ones to subtract from."

- question: "After trading one ten for ten ones in a subtraction problem, you must reduce the tens digit in the written problem by 1."
  type: true-false
  answer: true
  explanation: "You start with 3 tens and open one, so 2 tens are left. If the 3 stays, the answer is ten too large."

- question: "Explain in your own words what happens when you 'regroup' in a subtraction problem. Why doesn't regrouping change the value of the number?"
  type: short-answer
  answer: "Regrouping means trading one unit from a higher place value column for ten units in the next lower column — specifically, trading one ten for ten ones. The value stays the same because ten ones equals one ten; you're exchanging equivalents, not adding or removing anything. For example, 43 regroups to 3 tens and 13 ones, which still equals 43. The purpose is to create enough ones to subtract from when the ones digit in the top number is smaller than the ones digit being subtracted."
  explanation: "The concept that regrouping preserves value is the foundation for why the procedure works. If students understand this, they also understand why the tens digit must be reduced (you spent one of those tens), why you get exactly 10 extra ones (not 5 or 9 — because one ten = ten ones), and why the same logic scales to three-digit subtraction. Students who just follow steps without this understanding often forget to reduce the tens digit or apply the procedure incorrectly in new situations."
```

## Explainer

You know that every two-digit number is made of tens and ones. The number 32, for example, is 3 tens and 2 ones — think of it as three ten-sticks and two single cubes in base-ten blocks. This place value understanding is exactly what you'll use when subtraction runs into a problem.

Here's the problem: try to subtract 32 − 17. In the ones column, you need to subtract 7 from 2, but 2 is smaller than 7 — you don't have enough ones. This is where **regrouping** comes in. You trade one of your ten-sticks for ten unit cubes. Now instead of 3 tens and 2 ones, you have 2 tens and 12 ones. The total is still 32 — you haven't changed the number, just reorganized how it's grouped. Now you can subtract: 12 − 7 = 5 ones, and 2 − 1 = 1 ten. The answer is 15.

The crucial step that beginners forget is updating the tens place after the trade. You started with 3 tens, traded one away, so you now have 2 tens — the written digit in the tens column must change from 3 to 2. If you forget it, the answer is ten too large. In written form, you cross out the 3 and write a small 2 above it, and write a small 1 next to the 2 in the ones column to show you now have 12 ones.

**Regrouping** in subtraction (sometimes called "borrowing") is the mirror image of regrouping in addition, where you carried a ten when ones added up past 9. Both operations are really about the structure of our number system: numbers are organized by powers of 10, and any time you need to move between columns, you exchange at a rate of 10 to 1. Understanding why the trade works — not just following the steps — is what lets you apply this to three-digit subtraction and beyond.
