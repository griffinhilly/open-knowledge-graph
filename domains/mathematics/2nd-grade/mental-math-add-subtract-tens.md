---
id: mental-math-add-subtract-tens
title: 'Mental Math: Adding and Subtracting Tens'
domain: mathematics
course: 2nd-grade
prerequisites:
- id: adding-tens
  type: hard
- id: place-value-tens-and-ones
  type: hard
- id: addition-strategies-counting-on
  type: soft
- id: mental-math-strategies-addition-1st
  type: soft
- id: mental-math-strategies-subtraction-1st
  type: soft
- id: subtraction-strategies-counting-back
  type: soft
builds-toward:
- addition-within-100
- subtraction-within-100
- mental-math-add-subtract-hundreds
tags:
- mental-math
- tens
- strategies
- place-value
stage: concrete-operations
status: validated
---

# Mental Math: Adding and Subtracting Tens

## Core Idea
When you add or take away tens, the ones digit stays the same, so you work with the tens only. Past a hundred, a hundreds digit comes in. To compute 47 + 30, think: 4 tens + 3 tens = 7 tens, so the result is 77. Similarly, 82 − 50 = 32 because 8 tens − 5 tens = 3 tens. This mental strategy is faster than the written algorithm and builds number sense.

## How It's Best Learned
1. Start with tens alone. 4 tens and 3 tens are 7 tens, so 40 + 30 = 70.
2. Add ones: 47 + 30. Your child lays out strips of ten and single squares, then adds three strips. The 7 squares stay.
3. Use a number chart up to 100, where ten more is one row down. Then cover the chart.
4. Take away: 82 − 50. Take 5 tens from 8 tens.
5. Go past a hundred with 75 + 40. 7 tens and 4 tens are 11 tens, so it is 115. The 5 stays here too.
6. Play a game. ↓ means ten more and → means one more. Where does 34 ↓ ↓ → ↓ end? At 65.
7. Go by twenties: 35, 55, 75. How much is added each time, and what comes next?
8. Keep a score in the head: 45, plus 30, minus 20, plus 50.
9. If your child is stuck, say only the tens and leave the ones for the end.

Use blunt scissors, sitting down. Small pieces are a choking risk for a child under 3 or one who mouths things. Count them out and back in.

## Common Misconceptions
- Your child adds the 3 of 30 to the ones: 47 + 30 = 50. Say 30 as three tens.
- The ones get lost: 47 + 30 = 70. Ask, "Where did the 7 go?"
- Both digits change: 47 + 30 = 80. Lay strips and ask if any single squares join.
- Your child is stuck at eleven tens. Say that ten tens are a hundred, and one ten is left: 110.

## Questions

```yaml
- question: "What is 63 + 20?"
  type: multiple-choice
  options:
    - "83 — add 2 to the tens digit"
    - "85 — add 20 to both the tens and ones digits"
    - "65 — add 2 to the ones digit"
    - "280 — add the digits and multiply by 10"
  answer: 0
  explanation: "Adding 20 means adding 2 tens. Only the tens digit changes: 6 tens + 2 tens = 8 tens. The ones digit (3) stays exactly as it is. The answer is 83. Option C shows the most common error — mistakenly adding to the ones digit instead of the tens digit."

- question: "Ana works out 47 + 30 and gets 50. What happened?"
  type: multiple-choice
  options:
    - "she added 3 to the 7"
    - "she left out the 7 ones"
    - "she took the 30 away"
    - "she added a ten too many"
  answer: 0
  explanation: "7 and 3 make 10, so 47 + 3 = 50. But 30 is three tens: 4 tens and 3 tens are 7 tens, and the 7 stays. The answer is 77."

- question: "When you add 40 to a two-digit number, the ones digit of the result is always the same as the ones digit of the original number."
  type: true-false
  answer: true
  explanation: "40 is four tens and no ones. Nothing is added to the ones, so that digit stays, also past a hundred: 75 + 40 = 115."

- question: "The mental strategy of 'only change the tens digit' always produces a two-digit answer, even when large multiples of 10 are added."
  type: true-false
  answer: false
  explanation: "False. When the tens digits sum to 10 or more, the result crosses into the hundreds. For example, 75 + 40: 7 tens + 4 tens = 11 tens = 1 hundred and 1 ten, plus the 5 ones = 115. The ones digit (5) is still unchanged, but there is now a hundreds digit. The strategy still works conceptually — you only add the tens — but regrouping into the hundreds must be handled."

- question: "Why does adding 30 to 47 change only the tens digit and not the ones digit? Explain using place value."
  type: short-answer
  answer: "Because 30 is made entirely of tens — it has 0 ones. When you add 30 to 47, you are adding 3 tens to the 4 tens in 47. The ones column (which has 7 ones) receives nothing from 30, so it stays at 7. Place value columns are independent: a tens addition only interacts with the tens column. The result is 7 tens and 7 ones = 77."
  explanation: "Place value separates numbers into independent columns. A multiple of 10 like 30 has no ones component, so it can only interact with the tens column. This independence is what makes the mental math strategy work — and also reveals why the common mistake of changing the ones digit is wrong: nothing in 30 touches the ones place."
```

## Explainer

You already know how place value works: a two-digit number like 47 is made of 4 tens and 7 ones. That structure is the key to mental addition and subtraction with tens. When you add a multiple of 10 — a number like 20, 30, or 50 — you are only adding to the tens part of the number. The ones part stays exactly the same.

Imagine a hundred chart laid out in front of you. Every row is a group of 10. When you add 30, you jump down three rows. Your column — your ones digit — never changes. If you start at 47 and go down three rows, you pass 57 and 67 and land on 77. The ones digit is still 7. Adding tens never changes the ones digit.

The same idea runs backwards for subtraction. To compute 82 − 50, ask: "8 tens minus 5 tens is how many tens?" The answer is 3 tens — and the 2 in the ones place never moved. So 82 − 50 = 32. No writing required. You are doing tens arithmetic just like you learned to do ones arithmetic, using the same counting skills but applied one column to the left.

The one situation that requires extra care is when the tens digits add up to 10 or more, causing a carry into the hundreds. For example, 75 + 40: 7 tens + 4 tens = 11 tens = 110, plus the 5 ones = 115. The ones digit is still 5, but you now have a hundreds digit too. The strategy still works — you just need to handle the regrouping in your head, which gets easier with practice.
