---
id: elapsed-time-within-hour-3rd
title: Calculating Elapsed Time Within an Hour
domain: mathematics
course: 3rd-grade
prerequisites:
- id: elapsed-time-simple-2nd
  type: soft
- id: telling-time-three-digit-precision-3rd
  type: hard
builds-toward:
- elapsed-time-calculation-3rd
tags:
- elapsed-time
- time
- calculation
stage: concrete-operations
status: validated
---

# Calculating Elapsed Time Within an Hour

## Core Idea
Elapsed time is how long something takes, from start to end. Inside one hour you can go in jumps: single minutes to the next five, then fives, then single minutes. You can also take the start minutes away from the end minutes, as long as both times are in the same hour. Both ways give the same number, so one checks the other.

## How It's Best Learned
1. Draw a line. Write the start on the left and the end on the right, for example 2:14 and 2:47.
2. Jump to the next number that ends in 5 or 0: 1 minute to 2:15.
3. Jump on by fives, or in one big jump: 30 minutes to 2:45.
4. Jump the last minutes: 2 minutes to 2:47.
5. Add your jumps: 1 and 30 and 2 are 33 minutes.
6. Check: 47 take away 14 is 33.

Write each jump above its arc, so that you do not lose one.

Try it with something real. When did you start to read, and when did you stop?

Stuck? Make smaller jumps. Five small jumps are as good as one big one.

## Common Misconceptions
- To find elapsed time, you add the two minute numbers. (14 + 47 = 61 is not the gap between 2:14 and 2:47. Counting up or subtracting gives 47 − 14 = 33 minutes.)
- The elapsed time is the end time, such as "2:47." (The end time is a moment on the clock. Elapsed time is an amount of time, such as 33 minutes.)
- Each number on the clock face stands for one minute. (For the minute hand, each number marks 5 minutes, so the minute hand pointing at 7 means 35 minutes past the hour.)

## Questions

```yaml
- question: "A film clip runs from 2:14 to 2:47. You jump 1 minute, then 30 minutes, then 2 minutes. How long is it?"
  type: multiple-choice
  options:
    - "30 minutes"
    - "61 minutes"
    - "33 minutes"
    - "32 minutes"
  answer: 2
  explanation: "Add all the jumps: 1 and 30 and 2 are 33. You get 61 by adding 14 and 47, and 30 or 32 leave out small jumps."

- question: "A game runs from 5:18 to 5:42. Which jumps take you from the start to the end?"
  type: multiple-choice
  options:
    - "2 minutes, then 20 minutes, then 2 minutes"
    - "2 minutes, then 25 minutes, then 2 minutes"
    - "3 minutes, then 20 minutes, then 2 minutes"
    - "18 minutes, then 42 minutes, and that is all"
  answer: 0
  explanation: "5:18 to 5:20 is 2, to 5:40 is 20, and to 5:42 is 2: together 24 minutes. The jumps of 2, 25 and 2 land at 5:47. The jumps of 3, 20 and 2 land at 5:43."

- question: "Elapsed time is the amount of time between a start time and an end time — it answers the question 'how long did that take?'"
  type: true-false
  answer: true
  explanation: "Correct. Elapsed time is the duration between two clock readings. It is found by identifying the start and end times and calculating the gap — either by counting up from start to end, or by subtracting minute values when both times fall within the same hour."

- question: "You can always find elapsed time by subtracting the start minute value from the end minute value."
  type: true-false
  answer: false
  explanation: "Subtracting minute values only works cleanly when both times are within the same hour. If a task starts at 1:48 and ends at 2:15, subtracting 48 from 15 gives a negative number, which is wrong. For cross-hour problems, counting up is the safer strategy: count from 1:48 to 2:00 (12 minutes), then 2:00 to 2:15 (15 minutes) = 27 minutes total."

- question: "A game starts at 3:17 and ends at 3:52. Explain how to use the counting-up strategy to find the elapsed time."
  type: short-answer
  answer: "Start at 3:17 and hop forward in chunks: +3 minutes to reach 3:20, then count by fives — 3:25, 3:30, 3:35, 3:40, 3:45, 3:50 (30 more minutes), then +2 to reach 3:52. Total: 3 + 30 + 2 = 35 minutes."
  explanation: "Counting up is like making change — start at the beginning and add chunks until you reach the end, keeping a running total. The clock's 5-minute marks make counting by fives natural. Add all the chunks together to get the elapsed time. You can verify with subtraction: 52 - 17 = 35 minutes."
```

## Explainer

How long did it take? That is elapsed time. You can read a clock to the minute, so you know the start and the end. Now you find what lies between.

One way is to jump along a line. A film clip runs from 2:14 to 2:47. Jump 1 minute. Now it is 2:15, a number that is easy to go on from. Jump by fives to 2:45: that is 30 minutes. Jump 2 more to 2:47. Add the jumps: 33 minutes.

Your jumps may look different. If they start at 2:14 and stop right at 2:47, they are good. If they stop short, a jump is missing. If they go too far, one is too long.

Another way is to take the minutes away: 47 less 14 is 33. That works when both times are in the same hour. From 1:48 to 2:15 it does not, because you cannot take 48 from 15. There you jump to 2:00 first.

Do it both ways and compare. When the two numbers differ, look for the slip.
