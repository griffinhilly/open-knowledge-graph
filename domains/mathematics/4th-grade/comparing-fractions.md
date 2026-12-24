---
id: comparing-fractions
title: Comparing and Ordering Fractions
domain: mathematics
course: 4th-grade
prerequisites:
- id: intro-to-fractions
  type: hard
- id: equivalent-fractions
  type: hard
- id: fractions-halves-thirds-fourths
  type: soft
- id: comparing-unit-fractions
  type: soft
- id: fractions-on-number-line
  type: soft
- id: comparing-unit-fractions-3rd
  type: soft
- id: intro-to-fractions-4th-grade
  type: hard
builds-toward:
- adding-fractions-unlike-denominators
- comparing-decimals
tags:
- fractions
- comparison
- number-sense
stage: concrete-operations
status: validated
---
# Comparing and Ordering Fractions

## Core Idea
To compare fractions, students need strategies beyond "bigger number means bigger fraction." When denominators are the same, the fraction with the larger numerator is greater (3/5 > 2/5). When numerators are the same, the fraction with the smaller denominator is greater (1/3 > 1/5, because thirds are larger pieces). For fractions with different numerators and denominators, finding a common denominator or using benchmark fractions (0, 1/2, 1) are the standard approaches. Students should use <, >, and = symbols and be able to order sets of fractions.

## How It's Best Learned
You need squared paper and a pencil for coloring.

1. Draw two bars, each 12 squares long. The wholes must be the same size, or you cannot compare.
2. Color 3/4 of one bar, which is 9 squares. Color 2/3 of the other, which is 8 squares. So 3/4 is more.
3. With the same bottom number, more parts is more: 5/8 is more than 3/8.
4. With the same top number, larger parts win: 2/3 is more than 2/5.
5. If neither number is the same, compare each with one half first. Half of the bottom number tells you where one half is. 5/12 is less than 1/2, since half of 12 is 6. 4/7 is more, since half of 7 is 3 1/2.
6. If one half does not settle it, give both the same bottom number.
7. Put 2/3, 3/8 and 1/2 in order, smallest first. Say how you know. (3/8, 1/2, 2/3)
8. Find a fraction between 1/3 and 1/2, for example 2/5. Check it on a bar, or use 30 as the bottom number: 10/30, 12/30, 15/30.

If you get stuck, draw two bars of the same length, one under the other.

## Common Misconceptions
- You may say 1/8 is more than 1/4 because 8 is more than 4. Think of one cake cut into 8 parts or into 4.
- You may look at top and bottom one by one and say 2/3 is less than 5/9, because 2 is less than 5 and 3 is less than 9. Write 2/3 as 6/9.
- You may say 3/4 and 5/6 are equal because each lacks one part. The missing parts are 1/4 and 1/6. 1/6 is smaller, so 5/6 is more.
- You may think a small bottom number always wins. But 1/3 is less than 4/5, so count the parts too.
- You may compare half of a small pizza with a fourth of a large one. Compare parts of the same whole.

## Questions

```yaml
- question: "Somebody says that 1/8 is more than 1/4, because 8 is more than 4. What is wrong?"
  type: multiple-choice
  options:
    - "Nothing is wrong. More parts always mean more."
    - "The top and the bottom number have been mixed up."
    - "More equal parts means smaller parts, so 1/8 is less."
    - "Two fractions with the same top number cannot be compared at all."
  answer: 2
  explanation: "Cut a cake into 8 equal parts, and the parts are smaller than if you cut the same cake into 4. One small part is less than one large part. The bottom number tells the size of the parts. It does not tell how many you have."

- question: "Which reason shows rightly how 3/4 and 5/6 compare?"
  type: multiple-choice
  options:
    - "5 is more than 3, so 5/6 is always the larger one."
    - "6 is more than 4, so 3/4 is the larger one."
    - "9/12 is less than 10/12, so 5/6 is the larger one."
    - "Both lack one part, so they are equal."
  answer: 2
  explanation: "3/4 is 9/12 and 5/6 is 10/12. Now the parts are the same size, so you can count them. Going by 5 and 3 gives the right answer here, but that reason fails elsewhere: 5/20 is not more than 3/4. The missing parts, 1/4 and 1/6, are not the same size."

- question: "When two fractions have the same numerator, the fraction with the smaller denominator is the greater fraction."
  type: true-false
  answer: true
  explanation: "With equal numerators, you are comparing equal numbers of pieces, so piece size determines which is greater. Smaller denominator = larger pieces. For example, 2/3 vs. 2/5: both have 2 pieces, but thirds are larger than fifths, so 2/3 > 2/5. This is the 'same numerator' strategy — a reliable shortcut that depends on understanding what the denominator represents."

- question: "The most reliable way to compare any two fractions is to look at which fraction has the larger denominator."
  type: true-false
  answer: false
  explanation: "Larger denominators mean smaller pieces — so a larger denominator does NOT automatically mean a larger fraction. This strategy only works in a specific case (same numerator), and even then the logic is inverse: the larger denominator gives the *smaller* fraction. For fractions with different numerators and denominators, you need to find a common denominator, use benchmark fractions, or use another strategy that accounts for both parts of the fraction."

- question: "Why does a larger denominator produce smaller pieces, and how does this affect which fraction is greater when the numerators are the same?"
  type: short-answer
  answer: "The denominator tells you how many equal pieces the whole is divided into. More pieces means each piece is smaller — just as cutting a pizza into 8 slices gives smaller slices than cutting it into 4. When numerators are equal (same number of pieces), the fraction with smaller pieces is the smaller fraction. So 1/8 < 1/4 because eighths are smaller than fourths."
  explanation: "This inverse relationship — larger denominator, smaller piece — is the core insight of fraction comparison. It runs against whole-number intuition and is the source of the most persistent comparison errors. Understanding *why* the denominator is inverse (more cuts = smaller pieces) lets students reason through any same-numerator comparison correctly instead of guessing."
```

## Explainer

Which is more, 3/7 or 5/8? To compare two fractions, both must be parts of the same whole, or numbers on one line. The bottom number tells how large the parts are. More parts in the same whole means smaller parts. The top number tells how many parts there are.

Sometimes one look is enough. In 3/7 and 2/7 the parts are the same, so count them: 3/7 is more. In 2/3 and 2/5 the count is the same. Thirds are larger than fifths, so 2/3 is more.

One half is a good mark. 3/7 is less than 1/2, since 3 is less than 3 1/2. 5/8 is more than 1/2, since 5 is more than 4. So 5/8 is more than 3/7. Near 1, look at the gap. 7/8 is 1/8 short of 1, and 5/6 is 1/6 short. The gap of 1/8 is smaller, so 7/8 is more.

One way always works: give both fractions the same bottom number. 3/4 is 9/12 and 5/6 is 10/12, so 5/6 is more. Check your reason too, because a right answer can have a bad one. 5/6 is more than 1/2, but not because 6 is more than 2. By that rule 1/6 would be more than 1/2.

There is always another fraction between two fractions. Between 1/3 and 1/2 lies 2/5. If you have three or more to put in order, place them around one half, then settle the close ones. You can write what you find with signs: < means less than, > means more than, and = means equal. So 3/7 < 5/8.
