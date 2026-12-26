---
id: rounding-whole-numbers
title: Rounding Whole Numbers
domain: mathematics
course: 4th-grade
prerequisites:
- id: place-value-whole-numbers
  type: hard
- id: comparing-three-digit-numbers
  type: soft
- id: number-line-to-1000
  type: soft
- id: rounding-to-nearest-hundred
  type: soft
- id: rounding-to-nearest-ten
  type: soft
- id: place-value-three-digits-3rd
  type: hard
builds-toward:
- estimation-strategies
- rounding-decimals
tags:
- number-sense
- estimation
- place-value
stage: concrete-operations
status: validated
---
# Rounding Whole Numbers

## Core Idea

You can round to any place: ten, hundred, thousand or ten thousand. Find the two round numbers your number lies between, and the middle: 3,472 lies between 3,400 and 3,500, and the middle is 3,450. Past the middle you go up, before it you go down, and right in the middle people agreed to go up. So 3,472 is 3,470, 3,500 or 3,000, as rough or as fine as you like. A round number in the news stands for many real numbers.

## How It's Best Learned

1. Write 23,486 and four places: ten, hundred, thousand and ten thousand.
2. For each place, write the two round numbers around it and the middle.
3. Round it. You get 23,490, 23,500, 23,000 and 20,000.
4. Start each time from 23,486, never from the round number before.
5. Go backward. A number is about 7,000, to the nearest thousand. The smallest it can be is 6,500, and the largest whole number is 7,499.
6. Look for large numbers in the news and ask how exact each one is.

If you are stuck, say the place. Count in steps of it, and stop when you have gone past the number.

## Common Misconceptions

- You may round step by step, from 6,473 to 6,500 and then to 7,000. But 6,473 is 473 from 6,000 and 527 from 7,000, so to the nearest thousand it is 6,000. Take one step, from the real number.
- You may think that the largest digit decides. Only the digit to the right of the place shows the side.
- You may think that about 7,000 means exactly 7,000. To the nearest thousand it can be anything from 6,500 to 7,499.
- You may forget the zeros. 23,486 to the nearest thousand is 23,000, not 23.

## Questions

```yaml
- question: "What is 449 to the nearest hundred?"
  type: multiple-choice
  options:
    - "500, because 449 is about 450, and 450 goes up to 500"
    - "450, the nearest round number"
    - "400, because 449 is before the middle, 450"
    - "500, because its last digit is a nine and that is large"
  answer: 2
  explanation: "The middle between 400 and 500 is 450. 449 is just before it. It is 49 from 400 and 51 from 500. Do not go to 450 first; start from the real number."

- question: "You round 5,738 + 2,491 to thousands. Which sum do you add in your head?"
  type: multiple-choice
  options:
    - "5,000 + 2,000 = 7,000"
    - "6,000 + 2,000 = 8,000"
    - "6,000 + 3,000 = 9,000"
    - "5,700 + 2,500 = 8,200"
  answer: 1
  explanation: "5,738 is past the middle 5,500, so it goes to 6,000. 2,491 is before the middle 2,500, so it goes to 2,000. The exact sum is 8,229."

- question: "When rounding 3,472 to the nearest hundred, you should consider both the tens digit and the ones digit to decide whether to round up or down."
  type: true-false
  answer: false
  explanation: "The 7 tens are enough. 3,472 is past the middle, 3,450, so it rounds to 3,500. The 2 changes nothing."

- question: "A paper says about 7,000 people came, to the nearest thousand. It may have been 6,600 people."
  type: true-false
  answer: true
  explanation: "6,600 is past the middle 6,500, so it rounds to 7,000. All whole numbers from 6,500 to 7,499 do."

- question: "Why is it wrong to round 449 to 450 first and then to the hundred?"
  type: short-answer
  answer: "The second step starts from 450 and not from the real number. 450 goes up to 500. But 449 is nearer to 400: it is 49 away from 400 and 51 away from 500."
  explanation: "Each time you round, you move a little. Two moves in the same direction can take you past the middle. So always start from the real number."
```

## Explainer

The same idea works for every place, however long the number is.

Take 23,486 to the nearest thousand. It lies between 23,000 and 24,000. The middle is 23,500. 23,486 is a little before it, so it rounds to 23,000.

Now take it to the nearest hundred. It lies between 23,400 and 23,500. The middle is 23,450. The number is past it, so it rounds to 23,500.

Here is a quick way. Put a line under the place. Look at the one digit to its right. With 0 to 4 you keep the digit of the place. With 5 to 9 it goes up. Then write zeros after it.

Why is one digit enough? It already tells you whether the middle is reached.

The middle itself is a tie. People agreed to go up, so 23,500 to the nearest thousand is 24,000.

Do not round what is rounded already. 449 to the nearest hundred gives 400. If you go by way of 450, you get 500, which is farther away.

Now go backward. A story says that about 7,000 people came, to the nearest thousand. The real number may be 6,500, or 7,499, or any number between. So 500 people more or less can hide behind a round number.

Round numbers are good for telling and for a quick check. 5,738 + 2,491 is about 6,000 + 2,000 = 8,000. Exactly, it is 8,229.
