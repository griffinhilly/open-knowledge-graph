---
id: rounding-nearest-ten-3rd
title: Rounding to the Nearest Ten
domain: mathematics
course: 3rd-grade
prerequisites:
- id: place-value-whole-numbers
  type: hard
builds-toward:
- rounding-nearest-hundred-3rd
- estimation-multiplication-division
tags:
- rounding
- place-value
- number-sense
stage: concrete-operations
status: validated
---

# Rounding to the Nearest Ten

## Core Idea
Rounding to the nearest ten means swapping a number for the closest multiple of 10, such as 20, 30 or 40. A round number like that is easier to work with. The ones digit is the last digit of the number, and it shows which way to go. A number that ends in 0 is a ten already, so it stays. With 1, 2, 3 or 4, the lower ten is nearer. With 6, 7, 8 or 9, the higher ten is nearer. A number that ends in 5 is in the middle, and people agreed to go up.

## How It's Best Learned
1. Draw a line from 20 to 30 with ten small steps. Mark 23 and 28. Count the steps from each one to both ends. You will see that 23 is nearer to 20, and 28 is nearer to 30.
2. Now mark 25. It is 5 steps each way. People agreed to go up, so you say 30.
3. With any number, first say which two tens it lies between. For example, 82 is between 80 and 90.
4. Find all the numbers that round to 30. They go from 25 to 34.
5. Try larger numbers, which work the same way. 146 is between 140 and 150, so it goes to 150. 398 is between 390 and 400, so it goes to 400. Small numbers work too: 3 is between 0 and 10, so it goes to 0.
6. Use it in a shop. Say 2 toys cost $13 each. That is about 10 + 10 = 20 dollars. The real total is 26 dollars. Both prices went down when you rounded, so 20 dollars is not enough.

Stuck? Start at a ten below your number. Count by tens until you pass it. The last two tens you said are your two tens.

## Common Misconceptions
- You just change the last digit to 0, so 37 becomes 30. That works for 32, but not for 37. Count the steps from 37 to 30 and to 40.
- You go by the tens digit and think 47 cannot round to 50. Mark 47 on a line from 40 to 50.
- You keep 97 in the nineties. Ask yourself: which ten comes after 90?
- You think 35 is nearer to 40. Count the steps: there are 5 each way. Going up is an agreement.
- You round 146 to 100. Ask yourself: am I looking for the nearest ten or the nearest hundred?
- You trust a rounded sum when your money has to be enough. Ask yourself: did I round down or up?

## Questions

```yaml
- question: "A student rounds 75 to 70 and says: '7 is the tens digit, so 75 stays near 70.' What is the mistake?"
  type: multiple-choice
  options:
    - "The student should have looked only at the tens digit to choose the way"
    - "The student should have gone up to 80, as people agreed to do with a 5"
    - "75 should stay 75, because a number that ends in 5 cannot be rounded"
    - "The student should have rounded 75 to the nearest hundred instead"
  answer: 1
  explanation: "The ones digit of 75 is 5. 75 is 5 steps from 70 and 5 steps from 80, so neither ten is nearer. At school people agreed to go up from the middle, so 75 rounds to 80. The tens digit helps you find the two tens. The ones digit tells you which one to take."

- question: "What does the ones digit '3' in the number 53 tell you when rounding to the nearest ten?"
  type: multiple-choice
  options:
    - "53 rounds up to 60 because 3 is odd"
    - "53 rounds down to 50 because 3 is less than 5"
    - "53 rounds down to 50 because the tens digit is 5"
    - "53 rounds up to 60 because there are 5 tens"
  answer: 1
  explanation: "53 lies between 50 and 60. The 3 tells you that it is only 3 steps from 50, and 7 steps from 60. So it goes down to 50. Options C and D look at the tens digit. The tens digit helps you find the two tens, but the ones digit tells you which one to take."

- question: "When you round to the nearest ten, only the ones digit tells you whether to go up or down."
  type: true-false
  answer: true
  explanation: "Correct. When rounding to the nearest ten, the other digits tell you which two tens the number lies between. The ones digit alone tells you which way to go. With 1 to 4 you go down, and with 5 to 9 you go up. With 0 the number is a ten already, so it stays."

- question: "45 rounds to 50 because 45 is nearer to 50 than to 40."
  type: true-false
  answer: false
  explanation: "45 is 5 steps from 40 and 5 steps from 50, so it is not nearer to either one. At school we round up from the middle because people agreed on it: 35 to 40, 45 to 50, 75 to 80. Some computer programs use another rule for the middle."

- question: "Explain how you would use a number line to decide whether 63 rounds to 60 or 70."
  type: short-answer
  answer: "On a number line, mark the multiples of ten: 60 and 70. Place 63 between them. Count the distance: 63 is 3 steps from 60 and 7 steps from 70. Since 63 is closer to 60, it rounds down to 60. This matches the rule: with a ones digit of 1 to 4, go down."
  explanation: "Rounding asks which ten is nearest, and the number line shows the shorter way. The ones digit is a shortcut for the same thing. With 1 to 4 the lower ten is nearer. With 6 to 9 the higher ten is nearer. With 5 both are just as far, and people agreed to go up."
```

## Explainer

You already know that 47 is made of 4 tens and 7 ones. Rounding uses those tens. You ask: is my number closer to the ten below it, or to the ten above it?

Picture a long line of numbers, like a ruler. The tens stand out as big marks: 30, 40, 50 and so on. All the other numbers live between two of these marks.

Find 34. It lives between 30 and 40. Walk back to 30 and you take 4 steps. Walk on to 40 and you take 6 steps. The walk to 30 is shorter, so 34 rounds to **30**.

Now find 37. It lives between the same two tens. This time it is 7 steps back to 30 and only 3 steps on to 40. So 37 rounds to **40**.

What about 35? It is 5 steps each way. Neither ten is closer. In school we round up from the middle, so 35 goes to 40 and 45 goes to 50. This is an agreement, so that everyone gets the same answer. Other rules for the middle exist. Some computer programs use one, for example.

After a while you do not need to draw the line. Look at the **ones digit**, the last digit of the number. With 1 to 4 go down, and with 5 to 9 go up. In 73 it is 3, so 73 becomes 70. In 78 it is 8, so 78 becomes 80. In 70 it is 0. That is a ten already, so 70 stays 70.

Watch out with 96. It lives between 90 and 100, because the next ten after 90 is 100. The 6 tells you to go up, so 96 rounds to **100**.

Rounding also helps you estimate, which means finding an answer that is about right. You will use it when you estimate answers to multiplication and division.
