---
id: prime-and-composite-numbers
title: Prime and Composite Numbers
domain: mathematics
course: 4th-grade
prerequisites:
- id: factors-and-multiples
  type: hard
- id: multiples-of-a-number
  type: soft
builds-toward:
- equivalent-fractions
tags:
- number-theory
- primes
- factors
stage: concrete-operations
status: validated
---
# Prime and Composite Numbers

## Core Idea
A prime number has exactly two factors, 1 and itself: 7 is 1 × 7 and nothing else. A composite number has more: 12 is also 2 × 6 and 3 × 4. The number 1 has only one factor, so it is neither prime nor composite. 2 is the only even prime, and odd does not mean prime, since 9 is 3 × 3. Every composite number can be built by multiplying primes, as in 12 = 2 × 2 × 3.

## How It's Best Learned
1. Write the numbers 1 to 50 in rows of ten. Cross out 1.
2. Circle 2 and cross out its other multiples. Then do the same with 3, 5 and 7.
3. What is left is prime. Ask why you may stop after 7.
4. Draw rectangles with 7 squares and with 12. Which number makes only one?
5. Is 91 prime? Try 2, 3, 5 and 7. 7 × 13 = 91, so it is not.
6. Split 36 into factors again and again until only primes are left. Begin once with 4 × 9 and once with 6 × 6. Both times you get 2 × 2 × 3 × 3.
7. Test a sentence such as "a number that ends in 7 is prime." Look for one that fits and one that does not.

If you are stuck, try 2, 3, 5 and 7, one after another.

## Common Misconceptions
- You may think that 1 is prime. It has one factor, and a prime needs two.
- You may think that 2 is not prime because it is even. Its factors are 1 and 2, just two.
- You may think that odd means prime. 9, 15, 21, 51 and 91 are odd and composite. 51 is 3 × 17.
- You may think that a number that looks hard is prime. Try 3 and 7.
- You may go on trying too long. For numbers up to 120 it is enough to try 2, 3, 5 and 7.
- You may think that one example shows that a sentence is always true. 7 and 17 are prime, but 27 is not.

## Questions

```yaml
- question: "Which is true for the number 1?"
  type: multiple-choice
  options:
    - "It is composite, because it goes into every other number"
    - "It is neither prime nor composite"
    - "It is composite, because every number must be one or the other"
    - "It is a prime number"
  answer: 1
  explanation: "A prime has exactly two factors. A composite number has more than two. 1 has only one factor, so it is neither."

- question: "Which of the following numbers is composite despite being odd?"
  type: multiple-choice
  options:
    - "7"
    - "11"
    - "9"
    - "13"
  answer: 2
  explanation: "9 = 3 × 3, so its factors are 1, 3 and 9. That is three of them. 7, 11 and 13 have only two."

- question: "Every even number greater than 2 is composite."
  type: true-false
  answer: true
  explanation: "2 goes into every even number. An even number above 2 has 1, 2 and itself, so it has at least three factors. 2 has only 1 and 2."

- question: "All odd numbers are prime numbers."
  type: true-false
  answer: false
  explanation: "Odd means only that 2 does not go in. 9 = 3 × 3, 15 = 3 × 5 and 21 = 3 × 7 are odd and composite."

- question: "Why is 1 not a prime number?"
  type: short-answer
  answer: "A prime number has exactly two factors, 1 and itself. For 1 these are the same number, so it has only one factor."
  explanation: "It is not composite either, because that needs more than two factors."
```

## Explainer

Take some tiles. 7 tiles make only one rectangle, 1 by 7. 12 tiles make three: 1 by 12, 2 by 6 and 3 by 4.

A number with exactly two factors is prime. A number with more is composite. The number 1 has one factor, itself, so it is neither.

2 has two factors and is even. Every other even number has 2 as an extra factor, so 2 is the only even prime.

To show that a number is composite, one factor is enough: 91 = 7 × 13.

To show that it is prime, try small primes. Take 37. 2 does not go in, 3 does not, and 5 does not. 7 × 7 = 49 is too large already, so you can stop. 37 is prime.

You only need to try primes. If 4 goes in, 2 goes in too.

You can use a sieve. On a chart up to 100, cross out the other multiples of 2, 3, 5 and 7, and cross out 1. 25 primes are left.

Is a sentence true always, sometimes or never? "A prime is odd" is sometimes true, since 2 is even. "Two times a prime is composite" is always true, because 2 goes in.

Primes are the pieces. 36 = 4 × 9 = 2 × 2 × 3 × 3, and also 6 × 6 = 2 × 3 × 2 × 3. You get the same pieces every time.

If 1 were a piece, you could add as many of them as you like. That is one more reason to leave it out.
