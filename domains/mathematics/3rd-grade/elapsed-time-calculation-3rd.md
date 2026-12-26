---
id: elapsed-time-calculation-3rd
title: Finding Elapsed Time
domain: mathematics
course: 3rd-grade
prerequisites:
- id: telling-time-minute-3rd
  type: hard
- id: elapsed-time-within-hour-3rd
  type: hard
- id: telling-time-three-digit-precision-3rd
  type: hard
tags:
- elapsed-time
- duration
- time-intervals
stage: concrete-operations
status: validated
---

# Finding Elapsed Time

## Core Idea
Elapsed time is how much time passes between two times. An hour has 60 minutes, not 100, so times cannot be taken away like plain numbers when a full hour lies between. Jump to the full hour first, then on to the end, and add the jumps. From 9:40 to 10:25 it is 20 minutes to 10:00, then 25 minutes, together 45 minutes.

## How It's Best Learned
1. Find or make up a small timetable. A bus leaves at 9:40 and arrives at 10:25.
2. Draw a line and write 9:40, 10:00 and 10:25 on it.
3. How far is it to the full hour? 20 minutes.
4. How far from there to the end? 25 minutes.
5. Add: 45 minutes.
6. Now take the numbers away like plain ones: 1025 less 940 is 85. That is 40 too many.

Try two more rides, each shorter than an hour, with a full hour in between. You get 40 too many again. Can you say why?

To find when you arrive, do the same: fill up the hour, then add what is left.

Stuck? Ask only: how many minutes are missing until the full hour?

## Common Misconceptions
- You take times away like plain numbers. From 9:40 to 10:25 is 45 minutes, not 85. An hour gives 60 minutes, not 100.
- You read the minutes on the clock as the minutes to the full hour. At 9:40 there are 20 left, not 40.
- You stop at the full hour. Count the minutes after it too.
- You say the ride that ends later is the longer one. Look at the start as well.

## Questions

```yaml
- question: "From 4:35 to 5:20 it is 45 minutes. Sam takes 435 from 520 and gets 85. Why is that too much?"
  type: multiple-choice
  options:
    - "Sam took the end from the start by mistake"
    - "Sam forgot that 4:35 is before noon and 5:20 after it"
    - "An hour has 60 minutes, and Sam took it for 100"
    - "The minutes have to be added when the hour changes"
  answer: 2
  explanation: "The full hour lies between, and Sam counted it as 100. So the answer is 40 too large: 85 less 40 is 45."

- question: "You want to know how long it is from 9:40 to 10:25. Which jumps fit?"
  type: multiple-choice
  options:
    - "40 minutes to 10:00, then 25 minutes"
    - "20 minutes to 10:00, then 25 minutes"
    - "20 minutes to 10:00, and then 5 minutes"
    - "60 minutes to 10:40, and then 15 minutes on"
  answer: 1
  explanation: "At 9:40 there are 20 minutes left in the hour, and 25 more come after 10:00: together 45 minutes."

- question: "Drawing a number line is a useful strategy for elapsed time problems because it makes the passage of time visible and helps avoid base-10 errors."
  type: true-false
  answer: true
  explanation: "A number line makes elapsed time spatial: mark the start, mark the end, and the distance between them is the elapsed time. More importantly, a number line naturally leads you to the jump-to-the-hour strategy — you can see the nearest clean hour between start and end, and the problem becomes two simple additions. This visual approach prevents the mistake of treating time like base-10 subtraction, where students produce answers like '1:85' or '0:85.'"

- question: "To find elapsed time from 2:30 to 4:00, you can subtract: 4:00 − 2:30 = 1:70, so 1 hour and 70 minutes."
  type: true-false
  answer: false
  explanation: "This is the base-10 subtraction error. '1:70' would mean 1 hour and 70 minutes — but hours only contain 60 minutes, so this is not valid. The correct calculation using the jump strategy: from 2:30 to 3:00 is 30 minutes; from 3:00 to 4:00 is 60 minutes; total = 90 minutes, or 1 hour and 30 minutes. Regular subtraction on time notation always risks this error because minutes are base-60, not base-10."

- question: "Why doesn't regular subtraction work for elapsed time, and what should you do instead?"
  type: short-answer
  answer: "Regular subtraction assumes a base-10 system where borrowing works in groups of 10. But time uses base-60 for minutes — there are 60 minutes in an hour, not 100. Subtracting 1:15 from 3:00 as if it were 300 − 115 gives 185, which is meaningless as a time. Instead, use a number line and jump to the next clean hour: from 1:15 to 2:00 is 45 minutes, from 2:00 to 3:00 is 60 minutes, total 105 minutes = 1 hour 45 minutes."
  explanation: "The foundational issue is that time is not a decimal system. Hours have 60 minutes; you cannot treat '3:00 − 1:15' the way you'd treat 300 − 115. The jump strategy works because it decomposes the problem into segments that each respect the 60-minute hour: getting to the next clean hour is always a subtraction within 60 (easy); then whole hours are added; then remaining minutes are added. Each step is simple; the combination handles any elapsed time problem correctly."
```

## Explainer

A bus leaves at 9:40 and arrives at 10:25. How long is the ride?

Inside one hour you could just take the minutes away. Here a full hour lies between. Try it like plain numbers: 1025 less 940 is 85. But the ride is not 85 minutes long. Why not? Plain numbers go to 100 before they start again, and minutes go only to 60.

So stop at the full hour. From 9:40 to 10:00 is 20 minutes, because 40 and 20 make 60. From 10:00 to 10:25 is 25 minutes. 20 and 25 are 45 minutes. A line helps: start on the left, end on the right, the full hour in between.

It also works when you look for the end. The train leaves at 7:50 and takes 25 minutes. 10 minutes fill up the hour and 15 are left, so it arrives at 8:15.

To see which of two rides takes longer, find both lengths. Does a full hour lie between? Then stop there. If not, just take the minutes away. A ride that ends later may have started later. Check: is the answer less than an hour when it should be?
