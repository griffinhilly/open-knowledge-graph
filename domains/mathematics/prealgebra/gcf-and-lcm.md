---
id: gcf-and-lcm
title: Greatest Common Factor and Least Common Multiple
domain: mathematics
course: prealgebra
prerequisites:
  - id: factors-and-multiples
    type: hard
  - id: prime-and-composite-numbers
    type: hard
  - id: multiples-of-a-number
    type: soft
builds-toward:
  - factoring-gcf
  - adding-fractions-unlike-denominators
tags: [number-theory, factors, multiples, gcf, lcm, arithmetic]
stage: abstract-reasoning
status: validated
---

# Greatest Common Factor and Least Common Multiple

## Core Idea
The “greatest common factor” (GCF) of two numbers is the largest number that divides both. The “least common multiple” (LCM) is the smallest number above zero that both of them divide. For 12 and 18, the GCF is 6 and the LCM is 36. You need the GCF to share or cut things into equal parts and to simplify fractions. You need the LCM to add fractions and to find when two repeating things meet again.

## How It's Best Learned
1. Write all factors of 12 and of 18. Circle the shared ones and take the largest: 6.
2. Write the multiples of 18, the larger number. Stop at the first one that 12 divides: 36.
3. Check. For two numbers this always fits:
6 × 36 = 216
12 × 18 = 216
4. Do it with prime factors:
12 = 2 × 2 × 3
18 = 2 × 3 × 3
For the GCF take what both have: 2 × 3. For the LCM take each prime as often as the number that has more of it: 2 × 2 × 3 × 3.
5. Make up one story for each: cutting two ribbons, and two buses that leave together.

If you are stuck in a story, ask a question. Must the answer go into both numbers? Then you need the GCF. Must both numbers go into the answer? Then you need the LCM.

## Common Misconceptions
- “The greatest common factor must be a big number.” A factor goes into both numbers, so it is never larger than the smaller one. The least common multiple is never smaller than the larger one.
- “The LCM is the product.” Only when the two numbers share no factor but 1. For 4 and 6 it is 12, not 24.
- “The GCF must be smaller than both numbers.” For 5 and 15 it is 5.
- “8 and 15 have no common factor.” They have one, which is 1. Such numbers are called “relatively prime.”
- “3² is 3 × 2.” It is 3 × 3. Watch for this in prime factors.

## Questions

```yaml
- question: "What is the least common multiple of 4 and 6?"
  type: multiple-choice
  options: ["2", "10", "12", "24"]
  answer: 2
  explanation: "Multiples of 4 are 4, 8, 12, 16, ... and multiples of 6 are 6, 12, 18, ... The first shared multiple is 12. The product 24 is a common multiple but not the least one, because 4 and 6 share the factor 2."

- question: "The LCM of two whole numbers is always equal to their product."
  type: true-false
  answer: false
  explanation: "The product is a common multiple, but it is the least one only when the numbers share no factor other than 1. For 4 and 6 the product is 24 while the LCM is 12."

- question: "Using prime factorizations 12 = 2² × 3 and 18 = 2 × 3², find the GCF and the LCM of 12 and 18."
  type: short-answer
  answer: "GCF = 2 × 3 = 6; LCM = 2² × 3² = 36"
  explanation: "Both numbers have one 2 and one 3, so the GCF is 2 × 3 = 6. The LCM needs each prime as often as the number that has more of it: 2 × 2 × 3 × 3 = 36. Check: 6 × 36 = 216, and 12 × 18 = 216."

- question: "A teacher has 24 pencils and 36 erasers and wants identical kits with nothing left over. What is the greatest number of kits she can make?"
  type: multiple-choice
  options: ["6", "12", "72", "60"]
  answer: 1
  explanation: "Each kit count must divide both 24 and 36, so the largest number of kits is GCF(24, 36) = 12. Each kit then holds 2 pencils and 3 erasers. 72 is the LCM, which answers a different kind of question."
```

## Explainer

Two numbers can share factors, and they can share multiples. A “factor” divides a number with nothing left over. A “multiple” is a number you reach when you count by it: 12, 24, 36 and so on.

Worked example. Take 12 and 18. First list the factors of each:

12: 1, 2, 3, 4, 6, 12

18: 1, 2, 3, 6, 9, 18

Both lists hold 1, 2, 3 and 6. The largest of these is 6, so the GCF is 6.

Now list the multiples:

12: 12, 24, 36, 48

18: 18, 36, 54

The first number in both lists is 36, so the LCM is 36.

Long lists take time. Prime factors are quicker, and they show why it works:

12 = 2 × 2 × 3

18 = 2 × 3 × 3

A common factor can use only what both numbers have. Both have one 2 and one 3. So the GCF is 2 × 3 = 6.

A common multiple must hold all that each number needs. The 12 needs 2 twice, and the 18 needs 3 twice. So the LCM is:

2 × 2 × 3 × 3 = 36

Check it. For two whole numbers above zero, GCF times LCM equals the product of the numbers:

6 × 36 = 216

12 × 18 = 216

So the LCM is the full product only when the GCF is 1. Numbers like 8 and 15, whose GCF is 1, are called “relatively prime.”

Which one does a story need? Say you pack 12 pens and 18 pencils into bags that are all alike, with nothing left over. The number of bags must divide 12 and 18. So you can fill at most 6 bags, the GCF.

Now a bus leaves every 12 minutes and a train every 18. Both leave now. The time until they leave together again must be a multiple of 12 and of 18. That is 36 minutes, the LCM.

Fractions use both. Divide the top and bottom of 12/18 by the GCF, and you get 2/3 in one step. To add 1/12 and 1/18, use the LCM as the denominator:

3/36 + 2/36 = 5/36

In algebra you can take the GCF out of a sum: 12x + 18 is 6(2x + 3).
