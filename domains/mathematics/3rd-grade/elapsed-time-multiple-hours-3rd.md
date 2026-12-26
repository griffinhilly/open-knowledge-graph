---
id: elapsed-time-multiple-hours-3rd
title: Elapsed Time Across Hours
domain: mathematics
course: 3rd-grade
prerequisites:
- id: elapsed-time-within-hour-3rd
  type: hard
- id: elapsed-time-calculation-3rd
  type: soft
tags:
- elapsed-time
- time
- hours
stage: concrete-operations
status: validated
---
# Elapsed Time Across Hours

## Core Idea
When something takes longer than an hour, you find the hours and the minutes. Go to the next full hour, then hour by hour, then the last minutes. 60 minutes make one hour, so 75 minutes are 1 hour 15 minutes. From 2:15 p.m. to 5:30 p.m. it is 3 hours 15 minutes. After 12 the clock starts again at 1, so count on through noon.

## How It's Best Learned
1. Draw a line with the start and the end, for example 2:15 and 5:30.
2. Mark the full hours between them: 3:00, 4:00, 5:00.
3. Jump: 45 minutes to 3:00, 2 hours to 5:00, 30 minutes to 5:30.
4. Add: 2 hours and 75 minutes.
5. Is there an hour in the minutes? 75 minutes are 1 hour and 15 minutes, so it is 3 hours 15 minutes.
6. Check in another way: 3 full hours take you to 5:15, and 15 minutes more to 5:30.

To plan, go back. The show begins at 2:00 p.m. and you need 80 minutes to get there. When must you leave?

Stuck? Go to the first full hour. From there, put a finger down for each hour that goes by: from 3:00 to 5:00 it is two.

## Common Misconceptions
- You can subtract clock times like ordinary numbers, so 5:30 − 2:45 gives 2 hours 85 minutes. (Minutes regroup at 60, not 100. Counting up gives 15 minutes to 3:00, 2 hours to 5:00 and 30 minutes to 5:30, for 2 hours 45 minutes.)
- An answer such as 2 hours 75 minutes is finished. (Any minutes total of 60 or more should be regrouped, so 2 hours 75 minutes is 3 hours 15 minutes.)
- When the end time has a smaller hour number, as in 10:30 a.m. to 1:15 p.m., you subtract the hours. (Count forward through 12:00 noon: 30 minutes to 11:00, 2 hours to 1:00 and 15 minutes to 1:15, for 2 hours 45 minutes.)

## Questions

```yaml
- question: "Your jumps make 2 hours and 90 minutes. How else can you say that?"
  type: multiple-choice
  options:
    - "2 hours 30 minutes"
    - "3 hours 30 minutes"
    - "4 hours"
    - "3 hours 90 minutes"
  answer: 1
  explanation: "90 minutes are 1 hour and 30 minutes. With the 2 hours that makes 3 hours 30 minutes."

- question: "You go from 2:15 to 5:30. Why is it a good idea to stop at 3:00 first?"
  type: multiple-choice
  options:
    - "Because every count has to start at a full hour"
    - "Because you are not allowed to add hours and minutes"
    - "Because from there you can go on in whole hours"
    - "Because 3:00 is just in the middle of the two times"
  answer: 2
  explanation: "From 3:00 you go to 4:00 and 5:00 in whole hours. It is an easy place to go on from, not a rule."

- question: "When calculating elapsed time, if your minutes total reaches 75, you must convert it: 75 minutes = 1 hour and 15 minutes."
  type: true-false
  answer: true
  explanation: "Because there are 60 minutes in an hour, any minutes total of 60 or more must be regrouped. 75 = 60 + 15, so 75 minutes equals 1 additional hour plus 15 remaining minutes. Failing to regroup is the most common elapsed-time error and leaves the answer in a form like '2 hours 75 minutes' instead of '3 hours 15 minutes.'"

- question: "Elapsed time uses the same regrouping rules as regular addition — just like adding two-digit numbers."
  type: true-false
  answer: false
  explanation: "Regular addition regroups at 10 (10 ones = 1 ten). Elapsed time regroups at 60 (60 minutes = 1 hour). This is the critical difference: time is base-60, not base-10. A student who applies base-10 thinking to time might leave '90 minutes' as it is, when it should be regrouped as '1 hour 30 minutes', because the regrouping threshold is 60, not 100. Every elapsed-time calculation must check whether minutes have reached 60 or more, not 100 or more."

- question: "Why can't you use the same regrouping rules from regular addition when working with hours and minutes? Give a specific example."
  type: short-answer
  answer: "Regular addition regroups when a column reaches 10 (because our number system is base-10). Time regroups when minutes reach 60, because there are 60 minutes in an hour — not 100. For example: if you calculate 45 minutes + 35 minutes, you get 80 minutes. In base-10 addition, 80 is a valid two-digit number. But in time, 80 minutes must be regrouped: 80 = 60 + 20, so 80 minutes = 1 hour and 20 minutes. Ignoring the base-60 structure and treating it like base-10 would incorrectly leave 80 minutes as-is."
  explanation: "This distinction trips up students who are fluent in base-10 arithmetic because they apply a familiar rule in an unfamiliar context. Recognizing when a rule does NOT transfer — and understanding why — is a key part of mathematical reasoning. The base-60 structure of time is one of several places in math where the usual base-10 intuitions break down."
```

## Explainer

A trip starts at 2:15 p.m. and ends at 5:30 p.m. How long is it? Do not try it in one go. Stop at the full hours.

From 2:15 to 3:00 is 45 minutes. From 3:00 to 5:00 is 2 hours. From 5:00 to 5:30 is 30 minutes. Together that is 2 hours and 75 minutes. An hour is hiding in 75 minutes: 60 and 15. So it is 3 hours 15 minutes.

You can go another way: 3 hours take you to 5:15, and 15 minutes more to 5:30. You get the same answer.

What about noon? From 10:30 a.m. to 1:15 p.m. the clock goes 11, 12, 1. That is 30 minutes to 11:00, 2 hours to 1:00 and 15 minutes to 1:15: 2 hours 45 minutes. Taking 1 from 10 makes no sense there.

To change hours into minutes, take 60 for each hour. 2 hours are 120 minutes.

Going back is for plans. The show begins at 2:00 p.m. and the way takes 1 hour 20 minutes. 1 hour back is 1:00, and 20 minutes more is 12:40 p.m. Then go forward again to check.
