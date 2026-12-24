---
id: telling-time-three-digit-precision-3rd
title: Telling Time to the Minute
domain: mathematics
course: 3rd-grade
prerequisites:
- id: telling-time-to-5-minutes
  type: hard
builds-toward:
- elapsed-time-calculation-3rd
tags:
- time
- clocks
- minute
stage: concrete-operations
status: validated
---

# Telling Time to the Minute

## Core Idea
Telling time to the minute requires reading both the hour hand and minute hand. The minute hand pointing to a number tells how many groups of 5 minutes have passed (e.g., pointing to 6 means 30 minutes). Between numbers, count individual minute marks.

## How It's Best Learned
1. Get two drawn dials with small marks, and a short and a long paper hand for each. Lay the hands on and do not fasten them. Small paper hands are a choking risk for a child under 3 or one who mouths things.
2. Somebody says a time once: 3:17.
3. Set the long hand. 17 is three fives and 2 more, so put it 2 marks past the 3.
4. Set the short hand a little past the 3.
5. Compare your dials.
6. Say what it was one minute before and one minute after: 3:16 and 3:18.
7. Try 12:59 and go on by one minute to 1:00. Both hands move.
8. Write the times from 1:57 to 2:03 in a row. Where do the minutes start again?

If you get stuck, put the long hand at the last five first, then add single marks.

## Common Misconceptions
- When the minute hand is just past the 7, it is 7 minutes past the hour. (Each number marks 5 minutes, so the 7 means 35 minutes, and 3 ticks past it is 38 minutes.)
- The hour is whichever number the hour hand is closest to. (Read the number the hour hand has most recently passed. At 4:50 it is near the 5, but the hour is still 4.)
- One minute after 1:59 is 1:60. (An hour has 60 minutes, so the minutes start again at 00 and the hour goes up: 2:00.)

## Questions

```yaml
- question: "The minute hand on a clock is pointing 3 tick marks past the 7. What are the minutes?"
  type: multiple-choice
  options:
    - "7 minutes — the hand is pointing near 7"
    - "35 minutes — because 7 × 5 = 35"
    - "38 minutes — 7 × 5 = 35, and 3 more"
    - "73 minutes — because the hand is at 7 and 3 ticks"
  answer: 2
  explanation: "The two-step method: multiply the numbered section by 5 to get the base (7 × 5 = 35 minutes), then count the individual tick marks past it (3 more). 35 + 3 = 38 minutes. Option B finds the base of 35 but forgets to add the 3 tick marks. Option A ignores the tick marks entirely and misreads the number as the minutes. Option D writes the 7 and the 3 side by side instead of counting 5 minutes for each number."

- question: "It is 1:59 on a clock. One minute later, what time does the clock show?"
  type: multiple-choice
  options:
    - "1:60"
    - "2:00"
    - "1:00"
    - "2:01"
  answer: 1
  explanation: "An hour has 60 minutes. After minute 59 the hour is full, so the minutes start again at 00 and the hour goes up: 2:00. 1:60 keeps on counting, 1:00 forgets the new hour and 2:01 is one minute too far."

- question: "To find the exact minutes shown by a clock's minute hand, you multiply the last numbered marker the hand passed by 5, then add the number of individual tick marks past that number."
  type: true-false
  answer: true
  explanation: "This two-step method is the standard approach for reading to the minute. Each number on the clock represents 5 minutes (since 60 ÷ 12 = 5), and the small tick marks between numbers each represent 1 minute. So: base = number × 5, then add the individual ticks. For example, 2 ticks past the 9 = 9 × 5 + 2 = 47 minutes."

- question: "The hour hand usually points exactly at a number, making it easy to read the hour precisely."
  type: true-false
  answer: false
  explanation: "The hour hand moves continuously throughout the hour — it doesn't jump from number to number at the stroke of each hour. At 3:30, the hour hand is halfway between 3 and 4, not pointing at either. The correct method is to identify the most recent number the hour hand has *passed*, not the nearest number it points to. This is why reading the hour hand requires some judgment, especially when the minute hand is past 30."

- question: "Explain the two steps needed to read the exact minutes from a clock's minute hand."
  type: short-answer
  answer: "Step 1: identify the most recent numbered marker the minute hand has passed, and multiply that number by 5 to get the base minutes. Step 2: count how many individual tick marks the hand has traveled past that number, and add them to the base. For example, if the hand is 4 ticks past the 3: 3 × 5 = 15, plus 4 = 19 minutes."
  explanation: "The two-step method works because the clock is divided into 12 sections of 5 minutes each (5 × 12 = 60), with small tick marks for the individual minutes within each section. Recognizing this structure — major divisions of 5 plus individual minutes — is what makes reading to the exact minute systematic rather than guesswork."
```

## Explainer

To read a clock to the minute, use both hands. The short hand gives the hour. It is the number that hand passed last. The long hand gives the minutes.

Between two numbers there are 4 small marks. With the next number, that makes 5 steps of one minute. So 2 marks past the 4 means 4 × 5 = 20, and 2 more: 22.

Setting a time is the way back. Take 43 minutes. How many fives are in it? Eight fives are 40, so go to the 8. Then go 3 marks more. Do not take the digits as places. 43 is not 3 marks past the 4.

The short hand must fit too. At 6:44 it is about three quarters of the way from the 6 to the 7.

An hour has 60 minutes, not 100. After 1:59 comes 2:00, not 1:60. It works going back too. One minute before 7:00 is 6:59, not 6:99. After 12:59 comes 1:00.

You can cross the full hour in two hops. Say it is 4:58 and you add 4 minutes. First hop 2 minutes to 5:00. Then hop 2 more, to 5:02.

Some clocks count on to 24 hours. On those, 13:00 is 1 in the afternoon.
