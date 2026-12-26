---
id: system-causality-and-realizability
title: System Causality and Realizability Constraints
domain: engineering
course: signals-and-systems
prerequisites:
- id: orthogonal-signal-decomposition-basis
  type: soft
builds-toward:
- lti-systems-and-impulse-response
- transfer-functions-control
tags:
- systems
- causality
- realizability
- constraints
stage: abstract-reasoning
status: validated
---
# System Causality and Realizability Constraints

## Core Idea
A system is a rule that turns incoming values into outgoing ones. It is causal if each answer uses only values that have come in already. A live system has to be causal, because it cannot use what has not happened yet. A rule that looks a little ahead can run live if its answer may come late. Later courses say the same with impulse responses and transfer functions.

## How It's Best Learned
You can do this alone with paper and a pencil. A partner is welcome but not needed.

1. Write seven numbers in a row and cover them.
2. Uncover one at a time. Work out the mean of this value and the two before it. It is ready at once.
3. Do it again with the mean of this value, the one before and the one after. Each answer has to wait one step.
4. Uncover everything. Now both rules are easy, and this is the case of a recording.
5. Look for the letter n. In “n − 1” the step is over, and “n + 1” is still to come.

If you are stuck, put n = 10 and ask of each value: is it there at step 10?

## Common Misconceptions
- “A calm system is causal.” The mean of yesterday, today and tomorrow is calm and needs tomorrow.
- “One value from the future does no harm.” One is enough, because it is not there when it is needed.
- “A fast computer can do without the delay.” It cannot work with a value that has not come.
- “A forecast uses the future.” It uses the past and may be wrong.
- “Rules that look ahead are worthless.” With a recording they work well, for all values are there.

## Questions

```yaml
- question: "The answer for second 5 uses the values of seconds 3, 5 and 8. What can you say?"
  type: multiple-choice
  options:
    - "It can run live: most values are known"
    - "It can run live if it remembers second 3"
    - "It cannot answer live at second 5"
    - "It can never be worked out at all"
  answer: 2
  explanation: "Second 8 has not come yet at second 5. One such value is enough. At second 8, or with a recording, the answer can be worked out."

- question: "A rule needs values up to 4 steps ahead. One step lasts 10 milliseconds. How can it run live?"
  type: multiple-choice
  options:
    - "With an answer that comes 40 milliseconds late"
    - "With a computer that is 4 times as fast"
    - "With a memory that keeps the last 4 values in it"
    - "Not at all, however long it waits"
  answer: 0
  explanation: "After 4 steps, 4 × 10 = 40 milliseconds, the last value needed has come. Speed and memory do not bring it any sooner."

- question: "A system whose answers never grow beyond a limit must be causal."
  type: true-false
  answer: false
  explanation: "The mean of yesterday, today and tomorrow never leaves the range of its values, yet it needs tomorrow. Calm and causal are two different things."

- question: "A rule that cannot run live can still be worked out for a finished recording."
  type: true-false
  answer: true
  explanation: "In a recording the later values are there already. So smoothing a stored sound may look both ways."

- question: "Why does a program that cleans up sound on a live call often add a small delay?"
  type: short-answer
  answer: "To clean a moment well, it wants to know what comes shortly before and shortly after. The part after has not come yet. So the program waits a little and gives the cleaned sound late."
  explanation: "A faster computer cannot take this part of the delay away. With a stored recording no one has to wait."
```

## Explainer

Picture a speaker at a microphone. Now picture the same talk as a file. The first is live, and the second is stored. That makes a big difference.

A system is a rule that turns incoming values into outgoing ones. We write in(n) for what comes in at step n. We write out(n) for the answer for step n. Then n − 1 is over, and n + 1 is still to come.

Here are three small rules:

- out(n) = 2 × in(n) uses only now.
- out(n) = in(n) − in(n − 1) uses the past.
- The mean of in(n) and in(n + 1) uses the future.

A system is causal if each answer uses only values that have come in already. A live system has to be causal.

Now follow one rule from start to end. These are the values:

```
step:  1  2  3  4  5
value: 4  8  6  2  10
```

The rule is the mean of the one before, this one and the one after. For step 2 that is (4 + 8 + 6) ÷ 3 = 6. Live, the 6 at step 3 has to come first. So the answer for step 2 is ready at step 3, one step late.

For step 3 it is (8 + 6 + 2) ÷ 3 = 16 ÷ 3, about 5.3. It is ready at step 4.

Now take the mean of this value and the two before. At step 3 it gives (4 + 8 + 6) ÷ 3 = 6 at once. It is the same 6, given to a later step.

So waiting turns a rule that looks ahead into one that can run live. But waiting does not help with every rule. The mean of a signal that never ends never has all its values.

Causal is not the same as good or calm. A causal rule may still be wrong or grow without end.

Later courses say this with impulse responses and transfer functions. They also link how much a filter changes a tone to how much it shifts it.
