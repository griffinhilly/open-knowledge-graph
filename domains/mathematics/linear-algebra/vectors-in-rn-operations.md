---
id: vectors-in-rn-operations
title: 'Vectors in R^n: Addition and Scalar Multiplication'
domain: mathematics
course: linear-algebra
prerequisites:
- id: coordinate-plane-all-four-quadrants
  type: soft
builds-toward:
- dot-product
- vector-norms
- vector-spaces
tags:
- vectors
- operations
- foundational
stage: formal-systems
status: validated
---

# Vectors in R^n: Addition and Scalar Multiplication

## Core Idea
Vectors in R^n are ordered n-tuples of real numbers that can be added component-wise and scaled by real numbers. You add two vectors entry by entry, and you multiply every entry by the same number (a scalar) to stretch, shrink or turn a vector around. Both vectors of a sum need the same number of entries. The usual laws, such as u + v = v + u, hold because they hold for the numbers in each entry. For this reason ℝⁿ is an example of a vector space.

## How It's Best Learned
On squared paper, draw u = (2, 1) and v = (−1, 2) from one point. Walk 2u + 3v tip to tail: each arrow starts where the last one ends. Then calculate 2u + 3v, which is (1, 8), and compare.

Now ask backward: which numbers a and b give a·u + b·v = (3, 4)? Write two equations, one for each entry. You should get a = 2 and b = 1.

Then do one with four entries, such as sales in four shops, where no picture helps.

If you are stuck, work on one entry at a time. Vectors never mix their entries when you add them or stretch them.

## Common Misconceptions
- “A vector is tied to the place where its arrow is drawn.” Only the entries count. The arrows from (0, 0) to (2, 5) and from (3, 1) to (5, 6) show the same vector.
- “A vector is not a point.” In ℝⁿ both are lists of n numbers. You draw one as a dot when you mean a place and as an arrow when you mean a move.
- “u + 2 adds 2 to every entry.” A vector plus a number is not defined. 2u is defined.
- “The length of u + v is the sum of the lengths.” Only if both point the same way: (3, 0) + (0, 4) has length 5.
- “A shorter vector can be filled up with a 0.” (1, 2) + (1, 2, 3) is not defined.

## Questions

```yaml
- question: "Vector v = (3, −2) is multiplied by the scalar −2. What is the result?"
  type: multiple-choice
  options:
    - "(−6, 4)"
    - "(6, −4)"
    - "(−6, −2)"
    - "(−6, −4)"
  answer: 0
  explanation: "Every entry is multiplied by −2: −2 · 3 = −6 and −2 · (−2) = 4. (6, −4) is 2v. (−6, −2) changes only the first entry. (−6, −4) loses the sign in the second product."

- question: "One arrow leads from (0, 0) to (2, 5). Another leads from (3, 1) to (5, 6). Do they show the same vector?"
  type: multiple-choice
  options:
    - "No, because they start at different points"
    - "No, because only the first starts at the origin"
    - "Yes, because both go 2 across and 5 up"
    - "You cannot tell without measuring the angle"
  answer: 2
  explanation: "The second arrow has the entries 5 − 3 = 2 and 6 − 1 = 5. Two vectors are equal when all entries are equal, wherever the arrows are drawn. Equal entries give equal length and direction, so nothing has to be measured."

- question: "A = (4, −1) and B = (1, 5). Which vector v satisfies A + v = B?"
  type: multiple-choice
  options:
    - "(5, 4)"
    - "(3, −6)"
    - "(−3, 6)"
    - "(4, −5)"
  answer: 2
  explanation: "v = B − A = (1 − 4, 5 − (−1)) = (−3, 6). Check: (4, −1) + (−3, 6) = (1, 5). (3, −6) is A − B and leads the other way. (5, 4) is A + B. (4, −5) multiplies the entries."

- question: "The sum of any vector v and its negation -v equals the zero vector (0, 0, ..., 0)."
  type: true-false
  answer: true
  explanation: "For any v = (v₁, v₂, ..., vₙ), adding v + (-v) gives (v₁ - v₁, v₂ - v₂, ..., vₙ - vₙ) = (0, 0, ..., 0) by component-wise subtraction. The zero vector is the additive identity in ℝⁿ: adding it changes nothing, and it is the unique result of adding any vector to its own negation. This is one of the eight vector space axioms."

- question: "Explain why vector addition in ℝⁿ automatically satisfies commutativity and associativity without requiring a separate proof for each dimension n."
  type: short-answer
  answer: "Because vector addition in ℝⁿ is performed component-wise, and each component is a real number. Real number addition is already commutative (a + b = b + a) and associative ((a + b) + c = a + (b + c)). These properties are inherited independently in each coordinate slot. Since all algebraic axioms reduce to statements about individual real-number components, and real numbers satisfy them, ℝⁿ satisfies all vector space axioms automatically for any n — no matter how many dimensions."
  explanation: "This is the deeper reason why working in high-dimensional spaces like ℝ¹⁰⁰ feels algebraically manageable: it is the same arithmetic of real numbers applied independently in each coordinate. The vector space structure is lifted from the reals, not invented fresh."

- question: "u = (1, 2) and v = (3, 6). Which vector cannot be written as a·u + b·v?"
  type: multiple-choice
  options:
    - "(0, 0)"
    - "(−5, −10)"
    - "(4, 8)"
    - "(4, 6)"
  answer: 3
  explanation: "v is 3u, so every combination is a multiple of (1, 2): the second entry is always twice the first. 6 is not twice 4. The other three fit, for example with b = 0 and a = 0, −5 or 4."
```

## Explainer

You already know how to plot points in the coordinate plane using (x, y) coordinates. A vector in ℝ² is written the same way — as an ordered pair — but the interpretation shifts: instead of a location, a vector often stands for a **displacement**, an arrow with a direction and a length. Then **v** = (3, 2) means “move 3 units right and 2 units up”. You may draw this arrow from any starting point; it stays the same vector. The list (3, 2) itself does not tell you whether a place or a move is meant. When a vector stands for a place, the arrow starts at the origin.

**Vector addition** combines two displacements. To add **u** = (1, 4) and **v** = (3, 2), you add component-wise: **u** + **v** = (4, 6). Geometrically, this is the tip-to-tail rule: place the tail of **v** at the tip of **u**, and the sum is the arrow from your starting point to where you end up. The commutativity and associativity you know from numbers carry over because the components are just numbers — the rules are inherited coordinate by coordinate.

**Scalar multiplication** stretches or flips a vector. Multiplying **v** = (3, 2) by 2 gives (6, 4) — the arrow doubles in length, pointing the same direction. Multiplying by −1 gives (−3, −2) — same length, reversed direction. Multiplying by 0 gives (0, 0), the **zero vector**, which has no direction and acts as the additive identity. An expression such as 2**u** + 3**v** is called a **linear combination** of **u** and **v**.

**A worked example.** Let **u** = (1, 4) and **v** = (3, 2). Which numbers a and b give a**u** + b**v** = (9, 16)? Step 1: write it entry by entry: a + 3b = 9 and 4a + 2b = 16. Step 2: the first gives a = 9 − 3b. Step 3: put it into the second: 36 − 12b + 2b = 16, so b = 2 and a = 3. Step 4: check: 3(1, 4) + 2(3, 2) = (3, 12) + (6, 4) = (9, 16). On paper this is a walk: three steps **u**, then two steps **v**.

In ℝⁿ for higher n, everything works the same way component-wise, just with more slots. You can't draw ℝ⁷, but you can manipulate it algebraically with complete confidence — each operation acts independently on each coordinate. The eight vector space axioms (commutativity, associativity, distributivity, etc.) you verify for ℝ² all hold for ℝⁿ by the same argument, applied to each component. This is what makes ℝⁿ a **vector space**: a setting where these two operations satisfy the axioms.

**Where to be careful.** The calculation does not know what the entries mean. If one list holds (age, height) and another (height, age), their sum is defined and still nonsense. Same place must mean same thing, in the same unit. And (1, 2) + (1, 2, 3) is not defined at all; filling up with a 0 is a new decision, not a rule.
