---
id: relating-fractions-and-decimals
title: Relating Fractions and Decimals
domain: mathematics
course: 4th-grade
prerequisites:
  - id: intro-to-decimals
    type: hard
  - id: equivalent-fractions
    type: hard
builds-toward:
  - decimal-place-value
  - comparing-decimals
tags: [fractions, decimals, equivalence, number-sense]
stage: concrete-operations
status: validated
---

# Relating Fractions and Decimals

## Core Idea
Fractions and decimals are two notations for the same idea. Any fraction with a denominator of 10 or 100 converts directly to a decimal: 7/10 = 0.7 and 23/100 = 0.23. Other fractions can be converted by finding an equivalent fraction with a denominator of 10 or 100 (1/4 = 25/100 = 0.25) or by dividing the numerator by the denominator. Conversely, 0.6 = 6/10 = 3/5. Understanding this equivalence lets students move flexibly between representations, choosing whichever is more convenient for a given problem. Common benchmarks (1/2 = 0.5, 1/4 = 0.25, 3/4 = 0.75, 1/5 = 0.2) should become automatic.

## How It's Best Learned
You need squared paper and a colored pencil.

1. Draw a square of 10 by 10 small squares. The whole square is 1.
2. One row is a tenth, 0.1. One small square is a hundredth, 0.01.
3. Color 1/4. Share 100 squares by 4. That is 25 squares, so 1/4 is 0.25.
4. Color 2/5 on a new square. A fifth is 20 squares, so color 40. That is 0.40, or 0.4.
5. Try 1/3. Each third gets 33 squares, and one square is left over. So 1/3 is a little more than 0.33.
6. Which is more, 2/5 or 0.35? Compare the squares: 40 and 35.
7. Turn it round. 0.6 is 6 rows, or 6/10, and that is 3/5.

If you get stuck, ask how many small squares of the 100 it is.

## Common Misconceptions
- You may push the digits together and write 0.14 for 1/4. Color a fourth of 100 squares and count 25.
- You may put the bottom number after the point and write 0.5 for 1/5. But 0.5 is one half, and 1/5 is 0.2.
- You may say 1/3 is 0.3. But 0.3 is 3/10, and three times 3/10 is only 9/10.
- You may write 0.3 for 3/100. Hundredths stand in the second place, so it is 0.03.
- You may think that fractions and decimals cannot be compared. Write both with hundredths.

## Questions

```yaml
- question: "Somebody says that 1/3 is 0.3, because both have a 3. What is right?"
  type: multiple-choice
  options:
    - "They are right. The same digit means the same number."
    - "0.3 is 3/10, and that is a little less than 1/3."
    - "They are nearly right. It should be 0.03, not 0.3."
    - "1/3 is more than 1, so it should be 3.0."
  answer: 1
  explanation: "0.3 is 3 tenths. Three times 3/10 is 9/10, but three thirds make 1. So 1/3 is a little more than 0.3. Its decimal goes on without end: 0.333 and so on."

- question: "To convert 3/4 to a decimal, a student finds that 4 × 25 = 100 and multiplies both numerator and denominator by 25, getting 75/100. What decimal does 75/100 equal?"
  type: multiple-choice
  options:
    - "0.075 — because 75 is placed three places after the decimal point"
    - "0.75 — because 75/100 means 75 hundredths"
    - "7.5 — because 75 divided by 10"
    - "0.34 — because the fraction converts digit by digit (3 and 4)"
  answer: 1
  explanation: "75/100 reads as '75 hundredths,' which is 0.75. The strategy works because the decimal system is built on powers of 10: hundredths place = /100. Since 4 × 25 = 100 and 3 × 25 = 75, we get 75/100 = 0.75. This is the benchmark ¾ = 0.75, which should become automatic."

- question: "The fraction 7/10 and the decimal 0.7 name exactly the same quantity."
  type: true-false
  answer: true
  explanation: "Decimals with one digit after the decimal point represent tenths. 0.7 literally means '7 tenths,' which is exactly what 7/10 means. They are two different notations for the same number — like writing 'a dozen' and '12.' Place them on a number line and they land on the exact same point."

- question: "Fractions represent parts of a whole, while decimals represent measurements — they are fundamentally different types of numbers that happen to look similar sometimes."
  type: true-false
  answer: false
  explanation: "Fractions and decimals are the same numbers expressed in different notations, not different types of numbers. 1/2 and 0.5 occupy exactly the same point on the number line. The decimal system is built on fractions with powers-of-ten denominators; 0.7 is simply shorthand for 7/10. Treating them as separate categories is the central misconception this topic is designed to correct."

- question: "Why can 1/4 be expressed as a clean decimal (0.25), but 1/3 cannot?"
  type: short-answer
  answer: "1/4 can be converted to an equivalent fraction with denominator 100 (since 4 × 25 = 100), giving 25/100 = 0.25. But 3 does not divide evenly into 10 or 100 — there is no whole number you can multiply 3 by to get 10 or 100 — so 1/3 produces a repeating decimal (0.333...) rather than a clean one."
  explanation: "Decimals are built on powers of 10. A fraction converts cleanly to a decimal only when its denominator can be made into 10 or 100 (or another power of 10) by multiplying by a whole number. 4 × 25 = 100, so 1/4 = 25/100 = 0.25. But 3 shares no factors with 10, so dividing 1 by 3 never terminates. This is why benchmark fractions like 1/4, 1/5, and 1/2 have clean decimal equivalents while 1/3, 1/6, and 1/7 do not."
```

## Explainer

1/2 and 0.5 are two names for one number, just as a dozen and 12 are. The first place after the point counts tenths. The second place counts hundredths. So 7/10 is 0.7, 47/100 is 0.47, and 3/100 is 0.03. In 0.03 the tenths are empty, so a 0 stands there.

What if the bottom number is something else? Change it into 10 or 100. 1/5 is 2/10, so it is 0.2. 1/4 is 25/100, so it is 0.25. 1/20 is 5/100, so it is 0.05. And 3/4 is 75/100, so it is 0.75.

Some fractions do not fit. Share 100 by 3, and each part gets 33 with one left over. So 1/3 is a little more than 0.33. 1/8 is 12 and a half hundredths. With thousandths it does fit: 1/8 is 0.125.

To compare a fraction with a decimal, turn both into hundredths. Which is more, 2/5 or 0.35? 2/5 is 40 hundredths and 0.35 is 35 hundredths, so 2/5 is more. Be careful with the digits, because they do not just move over. 1/5 is not 0.5, and 1/4 is not 0.14. If you are not sure, say the decimal aloud. 0.14 is 14 hundredths, and a fourth is 25.

A few pairs are good to know by heart:

1/2 = 0.5, 1/4 = 0.25, 3/4 = 0.75, 1/5 = 0.2, 1/10 = 0.1

You will meet them outside school too. A kitchen scale may show 0.75 pound when the recipe says 3/4 pound. That is the same amount.
