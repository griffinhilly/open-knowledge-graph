---
id: debugging-basics
title: Debugging Basics
domain: computer-science
course: programming-fundamentals
prerequisites:
- id: functions-defining-calling
  type: soft
- id: conditional-statements
  type: soft
builds-toward:
- error-handling-exceptions
- algorithm-design-basics
- testing-and-validation-basics
tags:
- debugging
- errors
- tracing
- print debugging
- breakpoints
stage: abstract-reasoning
status: validated
---
# Debugging Basics

## Core Idea
A bug is a place where a program does something other than you meant. There are three kinds: the text cannot be read, it stops while running, or it ends wrong with no message. To find a bug, compare what you expect with what is there, step by step. It lies between the last thing that is right and the first that is wrong. Change one thing at a time.

## How It's Best Learned
You can do this alone with paper and a pencil. A partner is welcome but not needed.

1. Trace a program of four lines in a table with one column for each name.
2. Before each line, say what you expect.
3. Mark the first row that is wrong. The cause is there or just before.
4. Make one guess: “I think ..., and then this should happen ...”
5. Change one thing and trace again.
6. Practice on programs that are right. Plant one bug and write what it does.
7. With a computer, read the whole message. Put a print in the middle and see which half is right.

If you are stuck, explain the program aloud, line by line, to a partner or to a chair.

## Common Misconceptions
- “It ran to the end, so it is right.” A wrong result comes with no message.
- “The line in the message is the line to mend.” It is where the trouble showed, and the cause may stand earlier.
- “If I change enough, it will work.” Then you do not know what helped. Make one guess, one change and one test.
- “The last line of the message is all I need.” It says what happened. The lines above say where and how it got there.
- “One right test is enough.” 2 + 2 and 2 × 2 are both 4. Choose numbers that would show a mistake.

## Questions

```yaml
- question: "A program stops at line 47: a place in a list does not exist. You mend line 47, and it stops again elsewhere. What is most likely?"
  type: multiple-choice
  options:
    - "The list was filled wrongly earlier"
    - "The message is wrong"
    - "Python has a bug"
    - "Line 47 has to be deleted from the program"
  answer: 0
  explanation: "The message shows where the trouble came out. A wrong list can be made long before it is used. Trace the list from the start."

- question: "Just before a function gives back its result, you print it, and it is right. The screen shows a wrong result at the end. Where do you look?"
  type: multiple-choice
  options:
    - "In the first line of the function"
    - "In the lines before the function"
    - "In the lines after the function"
    - "In the value you printed"
  answer: 2
  explanation: "The value was right when it left the function. So everything up to there is cleared, and something later spoils it."

- question: "The last line of a Python error message says what kind of error happened."
  type: true-false
  answer: true
  explanation: "It names the kind and gives a detail. The lines above it show where, and which calls led there. Read both."

- question: "A program that ends without any message has given the right result."
  type: true-false
  answer: false
  explanation: "With a logic error the program runs to the end and gives a wrong result. Only a check by hand or a second way shows it."

- question: "Why should you make a guess before you change a line?"
  type: short-answer
  answer: "A guess says what should happen if it is true. Then one test can support it or rule it out, and you learn something either way. With changes at random you do not know what helped."
  explanation: "Example: I think the loop runs once too often. Say you wanted five rounds. Then a print in the loop should appear six times, not five. Count and see."
```

## Explainer

A bug is a place where a program does something other than you meant. There are three kinds.

First, the text cannot be read. In `print("Hi"` the closing parenthesis is missing, so nothing runs.

Second, the program stops while running. `print(10 / 0)` can be read, but nothing can be divided by 0.

Third, it ends with a wrong result and no message. You want the average of 8 and 6. You write `print(8 + 6 / 2)`, and the screen shows `11.0`.

Now follow one bug from start to end. You want the sum of the numbers 1 to 4, which is 10.

```python
total = 0
for n in range(1, 4):
    total = total + n
print(total)
```

The screen shows `6`. Make a table of the values.

| n | total |
|---|---|
| start | 0 |
| 1 | 1 |
| 2 | 3 |
| 3 | 6 |

Then the loop ends. The 4 never came. Here is a guess: `range` leaves out its end.

The test is to change one thing and write `range(1, 5)`. Trace again: the total becomes 1, 3, 6, 10. That is right. One guess, one change, one test.

In a long program, halve the search. Print the value in the middle. If it is right there, the bug is later. If it is wrong, the bug is earlier. Each print rules out about half.

Python also helps with its message. The last line says what happened, and the lines above say where. The cause may stand before that place, so trace back to where the first wrong value was made.

A tool called a debugger can stop a program at a line you choose. That line is called a breakpoint. The debugger then shows all the values. It is your table again, made by a machine.

You can practice all of this on paper. Compare what you expect with what is there, step by step. The bug lies between the last thing that is right and the first that is wrong. Change one thing, then look again.
