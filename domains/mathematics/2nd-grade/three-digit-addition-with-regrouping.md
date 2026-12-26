---
id: three-digit-addition-with-regrouping
title: Three-Digit Addition With Regrouping
domain: mathematics
course: 2nd-grade
prerequisites:
- id: three-digit-addition-no-regrouping
  type: hard
- id: regrouping-addition-trading-ones-for-tens
  type: hard
- id: three-digit-number-decomposition
  type: soft
builds-toward:
- multi-digit-addition
tags:
- addition
- regrouping
- place-value
stage: concrete-operations
status: validated
---
# Three-Digit Addition With Regrouping

## Core Idea
Sometimes the ones or the tens make ten or more. Then you trade: ten ones for one ten, or ten tens for one hundred. Take 187 + 125. The 12 ones are 1 ten and 2 ones, and the 11 tens then give 1 hundred and 1 ten more, so the total is 312. A trade never changes the amount.

## How It's Best Learned
1. Your child draws 187 and 125 with squares, lines and dots. There are 24 pieces.
2. Your child rings ten dots and draws one line for them, then does the same with ten lines and a square. Now there are 6 pieces and still 312.
3. Ask, "Why are there 18 fewer?" Each trade takes ten and gives one back.
4. Then write the sum in columns. Point to each little 1 and ask, "What is it worth?"
5. Write 187 + 125 = 212 and 187 + 125 = 302. Your child finds which trade got lost in each one: a hundred or a ten.

If your child is stuck, do one column and say the number of ones or tens aloud. Trade, then stop and look.

## Common Misconceptions
- Your child writes both digits, so 187 + 125 becomes 21012. Ask, "How many hundreds are there?" The amount is right, only not yet traded.
- Your child loses the new ten and gets 302, ten too few. Ask, "Where are the ten ones now?"
- Your child loses the new hundred and gets 212, a hundred too few. Ask where the ten tens went.
- Your child adds a 1 where nothing was traded, so 231 + 145 becomes 386. Ask, "Where does this ten come from?"

## Questions

```yaml
- question: "Mia adds 256 + 178. The ones make 14, and she writes 14 under the ones. What should she do?"
  type: multiple-choice
  options:
    - "Write 1 under the ones and take 4 over"
    - "Write 14, but one line further down than before"
    - "Write 4 under the ones and take a ten over"
    - "Begin again and add the hundreds first"
  answer: 2
  explanation: "One place holds one digit. 14 ones are 1 ten and 4 ones. So 256 + 178 = 434."

- question: "What is 487 + 365?"
  type: multiple-choice
  options:
    - "742"
    - "752"
    - "852"
    - "842"
  answer: 2
  explanation: "Ones: 7 + 5 = 12, write 2 and take a ten over. Tens: 8 + 6 + 1 = 15, write 5 and take a hundred over. Hundreds: 4 + 3 + 1 = 8. So it is 852. If you lose the new ten, you get 842. If you lose the new hundred, you get 752. If you lose both, you get 742."

- question: "One sum can need two trades, one in the ones and one in the tens."
  type: true-false
  answer: true
  explanation: "In 187 + 125 the ones make 12, so a ten goes over. Now the tens make 11, so a hundred goes over too. Do one place after the other."

- question: "When you trade ten ones for a ten, the amount changes."
  type: true-false
  answer: false
  explanation: "Only the pieces change. 12 ones are 1 ten and 2 ones, and that is still 12."

- question: "The ones make 12. Why do you write 2 and take a 1 over? What is the 1?"
  type: short-answer
  answer: "One place holds only one digit. So you trade ten ones for one ten. The 2 ones stay, and the 1 is the new ten. It goes to the tens."
  explanation: "It is the same trade as in a drawing, where ten dots become one line. Ten tens become one hundred in the same way."
```

## Explainer

Sometimes the ones make 10 or more. Then you **regroup**: you trade 10 ones for 1 ten. You can also trade 10 tens for 1 hundred. A trade never changes the amount.

Here is an example: 187 + 125.

Ones: 7 + 5 = 12. That is 1 ten and 2 ones. Write 2. Put a little 1 above the tens.

Tens: 8 + 2 and the little 1 make 11 tens. That is 1 hundred and 1 ten. Write 1. Put a little 1 above the hundreds.

Hundreds: 1 + 1 and the little 1 make 3.

The answer is 312.

Work one column at a time: ones, then tens, then hundreds. Before you move on, check that you wrote the little number. Then add it when you get there.
