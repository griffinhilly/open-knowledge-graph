---
id: rounding-nearest-hundred-3rd
title: Rounding to the Nearest Hundred
domain: mathematics
course: 3rd-grade
prerequisites:
- id: rounding-nearest-ten-3rd
  type: hard
builds-toward:
- estimation-multiplication-division
tags:
- rounding
- place-value
- number-sense
stage: concrete-operations
status: validated
---

# Rounding to the Nearest Hundred

## Core Idea
Rounding to the nearest hundred means taking the closest full hundred. 247 is nearer to 200, and 267 is nearer to 300. The tens digit shows it: 0 to 4 go down, and 5 to 9 go up. A number that ends in 50 is just as far from both hundreds. The rule at school is to go up.

## How It's Best Learned
1. Get paper and a pencil.
2. Draw a line from 200 to 300 and mark 250 in the middle.
3. Put 247 and 267 on it. Which hundred is nearer to each? You get 200 and 300.
4. 250 lies just in the middle, so neither hundred is nearer. The rule at school is to go up to 300.
5. Now work without the line. Look at the tens digit and say the hundred. Check on a line.
6. Try 349, 350 and 950. They round to 300, 400 and 1,000.
7. Look for the smallest and the largest number that round to 300. They are 250 and 349.
8. Round 347 in two steps, first to ten and then to a hundred. You get 350, then 400. In one step you get 300. The two steps went wrong.

If you get stuck, count by hundreds. Between which two is your number? How far is it to each?

## Common Misconceptions
- I look at the ones digit, so 349 rounds to 400. (Look at the tens digit. 349 is 49 past 300, less than halfway to 400, so it rounds down to 300.)
- I can round in steps: 349 to 350, then 350 to 400. (Rounding twice can give the wrong hundred. Round the original number in one step: 349 is closer to 300.)
- Rounding to the nearest hundred never changes the thousands. (Rounding up can carry: 960 rounds up to 1,000.)
- 350 is nearer to 400. (It is 50 away from 300 and 50 away from 400. Going up is a rule people agreed on.)
- Two numbers that round to the same hundred are equal. (251 and 349 both round to 300, and they are 98 apart.)

## Questions

```yaml
- question: "A student rounds 349 to the nearest hundred by looking at the 9 in the ones place and deciding to round up to 400. What error did they make?"
  type: multiple-choice
  options:
    - "9 is indeed the largest digit, so rounding up to 400 is correct"
    - "The tens digit decides, and 4 goes down to 300"
    - "349 rounds to 400 because it is an odd number"
    - "The student should have averaged 300 and 400 to get 350"
  answer: 1
  explanation: "The ones digit is irrelevant when rounding to the nearest hundred. Only the tens digit determines rounding direction, because the tens digit tells you whether the leftover (tens + ones) is above or below the halfway point of 50. In 349, the tens digit is 4, so the leftover (49) is less than 50 — round down to 300. Even though the ones digit is 9, 49 < 50, so the answer stays at 300."

- question: "Which digit do you examine when rounding a number to the nearest hundred?"
  type: multiple-choice
  options:
    - "The ones digit, because it shows the smallest unit of the number"
    - "The tens digit, because it shows which half you are in"
    - "The hundreds digit, because you are rounding to hundreds"
    - "The largest digit in the number"
  answer: 1
  explanation: "With a tens digit of 0 to 4, less than 50 is left over, so the lower hundred is nearer. With 5 to 9, 50 or more is left over, and from 51 the next hundred is nearer. At exactly 50 both are equally far, and the school rule is to go up. The ones digit cannot change it: with 4 tens you have 49 at most."

- question: "The ones digit is irrelevant when rounding to the nearest hundred — only the tens digit determines which hundred a number rounds to."
  type: true-false
  answer: true
  explanation: "Correct. The tens digit tells you whether the combined leftover (tens + ones) is above or below 50. Even at its maximum, a ones digit of 9 with a tens digit of 4 gives a leftover of 49 — still below 50. So no matter what the ones digit is, a tens digit of 0–4 always means round down and 5–9 always means round up. The ones digit cannot change the outcome."

- question: "Rounding 350 to the nearest hundred gives 300, because the hundreds digit is 3."
  type: true-false
  answer: false
  explanation: "False. 350 lies between 300 and 400, 50 away from each, so neither is nearer. The rule at school is to go up from the middle, to 400. The hundreds digit tells only which hundred lies below."

- question: "Explain why the tens digit — not the ones digit — determines which hundred a number rounds to."
  type: short-answer
  answer: "You ask which hundred is nearer. The tens and ones tell how far the number is past the lower hundred, and halfway is 50. 4 tens and any ones are 49 at most, so go down. 5 tens or more are 50 or more, so go up. At exactly 50 both are equally far, and going up is the school rule. The ones digit cannot push 4 tens over 50."
  explanation: "This is the same rule used for rounding to the nearest ten, just shifted one place to the left — instead of asking 'is the ones digit ≥ 5?', you ask 'is the tens digit ≥ 5?' The underlying logic is identical: you are looking at the digit that represents the 'halfway point' of the interval you're rounding within."
```

## Explainer

Rounding makes a number easier to say and to use. You might say that about 200 people came. The full hundreds are numbers such as 100, 200 and 300.

Take 247. It lies between 200 and 300. It is 47 past 200 and 53 before 300, so it is nearer to 200. Now take 267. It is 67 past 200 and 33 before 300, so it is nearer to 300.

There is a short way. Look at the tens digit. 0 to 4 go down, and 5 to 9 go up. Why not the ones digit? Think of 249. Its 9 is large, but the number is only 49 past 200.

Now look at 250. It is 50 from each hundred. Nobody can say which is nearer. At school we go up, because people agreed on it. So all the numbers from 250 to 349 round to 300. Numbers from 950 to 999 round to 1,000. A full hundred such as 400 stays as it is.

Round only once. It is wrong to take 347 to 350 and then to 400. 347 is nearer to 300.

Rounding helps you guess a result. 4 × 247 is about 4 × 200 = 800. The exact answer is 988, which is quite a bit more. Something gets lost when you round. 149 and 151 are 2 apart, but they round to 100 and 200. When it matters, use the exact numbers.
