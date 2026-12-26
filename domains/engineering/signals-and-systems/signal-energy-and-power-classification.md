---
id: signal-energy-and-power-classification
title: Signal Energy and Power Classification
domain: engineering
course: signals-and-systems
prerequisites:
- id: orthogonal-signal-decomposition-basis
  type: soft
builds-toward:
- signal-properties-periodicity-energy-power
- random-signals-autocorrelation-psd
tags:
- signals
- energy
- power
- classification
stage: abstract-reasoning
status: validated
---
# Signal Energy and Power Classification

## Core Idea
How strong is a signal? Square every value and add: this sum is called its energy. Divide by the number of steps, and you have its average power. A signal that ends or dies away quickly has a finite energy. One that goes on steadily has endless energy but a finite average power. The words come from electricity, though here they are sums.

## How It's Best Learned
You can do this alone with paper and a pencil. A partner is welcome but not needed.

1. Write a short signal: 3, −1, 2, 0.
2. Square each value: 9, 1, 4, 0. Add them. The energy is 14.
3. Divide by the 4 steps. The average power is 3.5.
4. Let the signal end there and look at 10, 100 and 1,000 steps. The average is 1.4, then 0.14, then 0.014.
5. Now take 2, 2, 2 and so on and do the same. The energy grows, and the average power stays 4.
6. Try 1, 2, 3, 4 and so on. Both grow.

If you are stuck, make three columns: steps, sum of squares, and sum divided by steps.

## Common Misconceptions
- “Energy and power are two words for one thing.” Energy is the whole sum, and power is the sum per step.
- “A signal that never gets large has a finite energy.” 1, −1, 1, −1 for ever adds 1 at each step.
- “What goes on for ever has an endless sum.” 1 + ¼ + 1/16 + … stays below 4/3.
- “Power signals must repeat.” A coin-toss row of +1 and −1 never settles into a pattern and has average power 1.
- “If one is endless, the other fits.” 1, 2, 3, 4 and so on has neither a finite energy nor a finite average power.

## Questions

```yaml
- question: "A signal is 6, 3, 0, 0, 0, … with only zeros after that. What is true if you watch it for ever?"
  type: multiple-choice
  options:
    - "Its average power stays at 45"
    - "Its energy grows without end"
    - "Its energy is 9, and its average power stays at 3"
    - "Its energy is 45, its average power goes to 0"
  answer: 3
  explanation: "36 + 9 = 45, and nothing is added after that. Divided by more and more steps, 45 gives less and less."

- question: "The energy of a signal grows without end. Which signal shows that it need not be a power signal?"
  type: multiple-choice
  options:
    - "2, 2, 2, 2, … for ever"
    - "1, 2, 3, 4, … for ever"
    - "1, −1, 1, −1, … for ever"
    - "9, then 0 for ever"
  answer: 1
  explanation: "For 1, 2, 3, 4 … the mean of the squares grows too. The rows of 2 and of 1, −1 have a steady mean, and 9 then 0 has a finite energy."

- question: "A signal that never gets larger than 1 must have a finite energy."
  type: true-false
  answer: false
  explanation: "1, −1, 1, −1, … for ever never passes 1, but every step adds 1 to the sum. A limit in height is not an end in time."

- question: "A signal with a finite energy has the average power 0 if you watch it for ever."
  type: true-false
  answer: true
  explanation: "A fixed sum is shared among more and more steps. So the share per step comes as near to 0 as you like."

- question: "A single drumbeat and a hum that never stops: which number fits each of them best, energy or average power, and why?"
  type: short-answer
  answer: "Energy fits the drumbeat: it is a finite sum, while its average over endless time would be 0. Average power fits the hum: its sum grows without end, but the mean per step stays the same."
  explanation: "Real recordings end, so both numbers can be worked out for them. The choice depends on what you want to know."
```

## Explainer

How strong is a signal? You might just add its values. But a wave has plus and minus, and the sum may be 0. So square every value first. Squares are never negative.

The sum of all the squares is called the energy of the signal. Divide it by the number of steps, and you get the average power. The names come from electricity, where the square of a voltage goes with power. Here the numbers need not have a unit.

Now follow two signals from start to end. Signal A is 4, 2, 1 and then 0 for ever. Signal B goes on like this:

```
2, −2, 2, −2, …
```

The energy of A is 16 + 4 + 1 = 21. The energy of B grows with every step.

| Steps | A: energy ÷ steps | B: energy | B: energy ÷ steps |
|---|---|---|---|
| 10 | 2.1 | 40 | 4 |
| 100 | 0.21 | 400 | 4 |
| 1,000 | 0.021 | 4,000 | 4 |

The energy of A stays at 21, so its average power goes toward 0. The energy of B has no limit, but its average power stays at 4. So A is an energy signal, and B is a power signal.

A row can go on for ever and still die away, such as 1, ½, ¼ and so on. Its squares are 1 + ¼ + 1/16 + … and stay below 4/3. You can draw this as smaller and smaller pieces of a square.

There is a third kind. The signal 1, 2, 3, … fits neither, because even the mean of its squares grows without end.

“For ever” is a thought. Real recordings end.

Later, sums become integrals. The two kinds then need different tools for finding the tones in a signal.

Try it with your own short signal. Write the values in a row and the squares under them. Add the squares for the energy. Divide by the number of steps for the average power. Then add zeros at the end and divide again. Watch which number stays and which one shrinks.
