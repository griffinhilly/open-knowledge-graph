---
id: elapsed-time-within-hour
title: Elapsed Time Within an Hour
domain: mathematics
course: 3rd-grade
prerequisites:
- id: elapsed-time-simple-2nd
  type: hard
- id: telling-time-5-minute-intervals-2nd
  type: hard
- id: elapsed-time-multiple-hours-3rd
  type: soft
- id: elapsed-time-calculation-3rd
  type: soft
builds-toward: []
tags:
- time
- measurement
- elapsed-time
stage: concrete-operations
status: validated
---
# Elapsed Time Within an Hour

## Core Idea
A clock tells you when: a start and an end. Elapsed time tells you how long, which is the minutes between them. From 2:15 to 2:45 it is 30 minutes. If you know two of the three, start, end and how long, you can find the third.

## How It's Best Learned
1. Make a log with three columns: start, end, how long.
2. For a day, write down what you do, when it starts and when it ends.
3. Fill in how long. Move the long hand, or jump along a line.
4. Now cover one number in each row and find it from the other two. If the end is missing, go forward from the start. If the start is missing, go back from the end.
5. Look at every answer. Is it a time, like 4:40, or a length, like 30 minutes?

Somebody else can look for slips in your log, and you can look for slips in theirs.

Stuck? Say it as a sentence: it began at, it ended at, it took.

## Common Misconceptions
- The answer to "how long did it last?" is the end time. (The end time, such as 4:40, is a moment on the clock. The answer is an amount of time, such as 30 minutes.)
- When counting on by 5s, you count every mark you say, including the start. (Count the hops, not the marks. From 2:15 to 2:45 you say 7 marks but make 6 hops, so 30 minutes pass.)
- Counting on works only when both times end in 0 or 5. (Count by ones to the next 5-minute mark, then by fives, then by ones: 3:17 to 3:52 is 3 + 30 + 2 = 35 minutes.)

## Questions

```yaml
- question: "A movie starts at 3:20 PM and ends at 3:55 PM. How many minutes did the movie last?"
  type: multiple-choice
  options:
    - "25 minutes"
    - "35 minutes"
    - "75 minutes"
    - "45 minutes"
  answer: 1
  explanation: "Elapsed time within the same hour can be found by subtracting the start minutes from the end minutes: 55 − 20 = 35 minutes. You can also count on by 5s: 3:20 → 3:25 → 3:30 → 3:35 → 3:40 → 3:45 → 3:50 → 3:55 = 7 hops of 5 = 35 minutes. The hour (3) stays the same throughout, so only the minutes change. Option A (25) is a common error from 55 − 30; option D (45) would be the duration from 3:10 to 3:55."

- question: "A timer runs from 4:10 to 4:40. Leah says that it ran 4:40. What went wrong?"
  type: multiple-choice
  options:
    - "Leah counted the fives on the clock one hop too far"
    - "Leah mixed up the short hand and the long hand"
    - "Leah gave the time when it stopped, not how long it ran"
    - "Leah added the minutes of both times, 10 and 40, together"
  answer: 2
  explanation: "4:40 is when it stopped. From 4:10 to 4:40 the timer ran 30 minutes."

- question: "'30 minutes' is an example of elapsed time, while '2:45 PM' is an example of a clock reading."
  type: true-false
  answer: true
  explanation: "Elapsed time is a duration — it measures how long something lasted and is expressed as a quantity of time (30 minutes, 1 hour, 2 hours and 15 minutes). A clock reading is a position in time — it tells you when something happened (2:45 PM). One says how long, the other says when."

- question: "If a film starts at 1:15 and ends at 1:50, the elapsed time is 1:50 — you simply read the end time from the clock."
  type: true-false
  answer: false
  explanation: "The elapsed time is 35 minutes (50 − 15 = 35), not 1:50. Reporting the end time as the elapsed time is the core misconception this topic addresses. '1:50' tells you *when* the film ended; '35 minutes' tells you *how long* it ran. These are fundamentally different. A film that ends at 1:50 could have lasted 5 minutes (if it started at 1:45) or 50 minutes (if it started at 1:00) — the end time alone tells you nothing about duration."

- question: "What is the difference between 3:15 and 15 minutes? Why does it matter?"
  type: short-answer
  answer: "3:15 is a time on the clock and tells when. 15 minutes is a length and tells how long. If you are asked how long and answer with a time, nobody knows how long it took."
  explanation: "Look at the question word first: when, or how long?"
```

## Explainer

Two questions sound alike: when? and how long? A clock answers when: it is 2:45. How long is what lies between two times: 30 minutes.

Three things belong together: the start, the end and how long. With two of them you find the third.

Start 2:15, end 2:45: count on by fives. Six hops make 30 minutes. Or take away: 45 less 15 is 30. That works inside one hour.

Start 3:20, and it takes 25 minutes: go forward to 3:45. End 5:50, and it took 35 minutes: go back to 5:15. Then go forward again from there. Do you arrive at 5:50?

Three slips happen often. First, giving the end time as the length. Second, counting the marks and not the hops: from 2:15 to 2:45 you say 7 times but make 6 hops. Third, adding the minutes of both times.

When somebody shows you an answer, ask: could it be so long? Does it fit when you go forward from the start?
