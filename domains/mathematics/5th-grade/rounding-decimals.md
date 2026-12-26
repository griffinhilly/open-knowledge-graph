---
id: rounding-decimals
title: Rounding Decimals
domain: mathematics
course: 5th-grade
prerequisites:
- id: decimal-place-value
  type: hard
- id: rounding-whole-numbers
  type: hard
- id: comparing-decimals
  type: soft
- id: estimation-strategies
  type: soft
builds-toward:
- estimation-with-decimals
tags:
- decimals
- estimation
- rounding
stage: concrete-operations
status: validated
---
# Rounding Decimals

## Core Idea
Rounding to a tenth means finding the closest tenth, so 3.847 goes to 3.8. Look at the next digit to the right: if it is less than 5, your digit stays, and if it is 5 or more, it goes up. Just in the middle, both are equally close, and people agreed to go up. Round once, from the number you were given. To the nearest hundredth, 3.847 is 3.85, so say which place you round to.

## How It's Best Learned
You need a ruler, paper and a pencil.

1. Draw a line 10 centimeters long. Write 2.4 at the left end and 2.5 at the right end. Each centimeter is one hundredth.
2. Mark the middle: 2.45.
3. Where does 2.449 lie? It is just before the middle, so it is closer to 2.4.
4. Now the short way. The digit after the tenths is 4, less than 5, so it stays 2.4.
5. Round 6.97, which lies between 6.9 and 7.0. You get 7.0, and the zero shows that you rounded to tenths.
6. Turn it around. Which numbers round to 3.8? Those from 3.75 up to just below 3.85.
7. Think how exact you need to be. A price needs cents. For a shelf that must fit, do not round up.

If you are stuck, write the two neighbors down and ask which is closer.

## Common Misconceptions
- You may round twice: 2.449 to 2.45 to 2.5. Look at the number itself, which lies before the middle.
- You may just cut off. 2.78 is closer to 2.8 than to 2.7.
- You may always go up. 2.73 is closer to 2.7.
- You may take one away when the digit stays. 2.73 is not 2.6.
- You may lose the zero. 6.97 to the nearest tenth is 7.0.

## Questions

```yaml
- question: "Somebody rounds 2.449 to the nearest tenth: first to 2.45, then to 2.5. What is wrong?"
  type: multiple-choice
  options:
    - "Nothing: 2.5 is right"
    - "You must start at the left digit, so it should have been 3"
    - "Rounding twice: 2.449 lies closer to 2.4"
    - "It should be 2.45, because all digits but the last one stay"
  answer: 2
  explanation: "The middle between 2.4 and 2.5 is 2.45, and 2.449 lies before it. Look only at the hundredths, 4: it stays 2.4."

- question: "What is 4.862, rounded to the nearest tenth?"
  type: multiple-choice
  options:
    - "4.8: the 8 stays and the rest is cut off"
    - "4.9: it is closer to 4.9 than to 4.8"
    - "4.86: the last digit is cut off, the rest stays"
    - "5: it is closer to 5"
  answer: 1
  explanation: "The tenths digit is 8 and the next one is 6, which is 5 or more, so go up to 4.9. 4.86 is right to the nearest hundredth, and 5 to the nearest whole number."

- question: "To round 3.7453 to the nearest hundredth, you look at the thousandths digit (5) and round up, giving 3.75."
  type: true-false
  answer: true
  explanation: "The next digit is 5, so 4 hundredths become 5. The answer is 3.75."

- question: "Rounding 6.95 to the nearest tenth gives 6.9, because 9 is already the digit in the tenths place so you keep it."
  type: true-false
  answer: false
  explanation: "6.95 is just in the middle, so go up. Ten tenths make a whole, so you get 7.0."

- question: "A classmate rounds 5.349 to the nearest tenth by first rounding to 5.35, then to 5.4. Explain why this is wrong and give the correct answer."
  type: short-answer
  answer: "The classmate rounded twice. 5.349 lies before the middle, 5.35, so it rounds to 5.3."
  explanation: "Look at only the hundredths digit, 4. It is less than 5, so the tenths stay 3."
```

## Explainer

You already know how to round whole numbers. To round 347 to the nearest ten, you ask whether it is closer to 340 or 350. The next digit is 7, which is 5 or more, so you round up to 350.

Decimals work the same way. First find the place you want to round to. Then look at the digit just to the right of it. If that digit is 5 or more, round up. If it is less than 5, keep your digit as it is.

Try 3.847, rounded to the nearest tenth. The tenths digit is 8. The next digit is 4, which is less than 5. So the answer is 3.8. Now round 3.847 to the nearest hundredth. The hundredths digit is 4. The next digit is 7, so the 4 goes up to 5. The answer is 3.85. On a number line, 3.847 lies between 3.84 and 3.85, closer to 3.85.

Remember to look at only one digit, the one right after your place. Round 2.449 to the nearest tenth. Look at the 4 in the hundredths. It is less than 5, so the answer is 2.4. The 9 at the end does not matter. Do not round one step at a time.

You will use this with money and measuring. A price of $12.847 rounds to $12.85, which is to the nearest cent. A length of 4.8362 meters rounds to 4.8 meters. Keep enough digits to be useful, but not more than you need.
