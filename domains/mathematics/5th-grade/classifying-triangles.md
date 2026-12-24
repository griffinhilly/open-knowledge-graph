---
id: classifying-triangles
title: Classifying Triangles
domain: mathematics
course: 5th-grade
prerequisites:
- id: classifying-2d-shapes
  type: hard
- id: measuring-angles
  type: soft
- id: classifying-quadrilaterals
  type: soft
- id: classifying-angles
  type: hard
builds-toward: []
tags:
- geometry
- triangles
- classification
- angles
stage: concrete-operations
status: validated
---
# Classifying Triangles

## Core Idea
Triangles are sorted in two ways: by their angles and by their sides. By angles: acute (all angles < 90 degrees), right (one angle = 90 degrees), or obtuse (one angle > 90 degrees). By sides: equilateral (all sides equal), isosceles (at least two sides equal), or scalene (no sides equal). These classifications can combine: a triangle can be a right isosceles triangle or an obtuse scalene triangle, for example. A key fact is that the three angles of any triangle always sum to 180 degrees, which students begin to explore at this level.

## How It's Best Learned
1. Get paper, a ruler, a pencil and blunt scissors. Sit down to cut.
2. Draw a large triangle, put a dot in each corner and cut it out.
3. Tear off the three corners and lay the dots side by side. They make a straight line, which is 180 degrees.
4. Try it with a quite different triangle. You get the same.
5. Draw another triangle. Test its largest angle with the corner of a sheet of paper. Smaller is acute, just as large is right, and larger is obtuse.
6. Measure its sides. Three equal sides make it equilateral, at least two equal make it isosceles, and none equal makes it scalene.
7. Write both names, for example right and scalene.
8. Draw one to order: obtuse and isosceles. Then try right and equilateral, and find out why it does not work.
9. If you know two angles, 50 and 60, the third is 180 − 110 = 70. All three are under 90, so it is acute.

If you are stuck, look for the largest angle first. It gives the name.

## Common Misconceptions
- You may say an equilateral triangle is not isosceles. Remember that isosceles means at least two equal sides, and three are at least two.
- You may see one small angle and say acute. Every triangle has at least two small angles, so let the largest one decide.
- You may think two right angles are possible. Add them: they use up all 180 degrees.
- You may give a turned triangle a new name. Turn the paper and see that the sides and angles are the same.
- You may give only one name. Ask about the sides, and ask about the angles.

## Questions

```yaml
- question: "Isosceles means at least two equal sides. Somebody says: An equilateral triangle cannot be isosceles. Are they right?"
  type: multiple-choice
  options:
    - "Yes. One triangle can have only one name for its sides, never two of them."
    - "No. Three equal sides are at least two equal sides."
    - "Yes. Equilateral is about the angles and isosceles is about the sides."
    - "No, but only large equilateral triangles are isosceles."
  answer: 1
  explanation: "At least two means two or more. An equilateral triangle has three equal sides, so it is isosceles too. Some books say exactly two, so look at which rule is given."

- question: "Which combination of triangle classifications is IMPOSSIBLE?"
  type: multiple-choice
  options:
    - "Acute and equilateral"
    - "Right and isosceles"
    - "Obtuse and scalene"
    - "Right and obtuse"
  answer: 3
  explanation: "A right angle is exactly 90° and an obtuse angle is more than 90°. The three angles make exactly 180 degrees, so a triangle can have one right angle or one obtuse angle, never both. If a triangle had one right angle (90°) and one obtuse angle (more than 90°), the two angles alone would exceed 180°, leaving nothing for the third angle. The angle sum constraint makes right-obtuse impossible. The other combinations are all valid: an equilateral triangle has three 60° acute angles; a right isosceles triangle has a 90° angle and two equal 45° angles; an obtuse scalene is common."

- question: "A triangle can have two obtuse angles as long as each one is only slightly greater than 90°."
  type: true-false
  answer: false
  explanation: "Even the smallest possible obtuse angle is just over 90°. Two angles each slightly over 90° would sum to just over 180° — but the three angles of a triangle must sum to exactly 180°, leaving zero or less for the third angle. This is impossible. The angle sum property is a hard constraint: you can have at most one obtuse (or right) angle in any triangle."

- question: "Every triangle has one name for its angles and at least one name for its sides."
  type: true-false
  answer: true
  explanation: "By its angles a triangle is acute, right or obtuse. By its sides it is equilateral, isosceles or scalene, and an equilateral one is isosceles too. Most pairs of names can go together, but an equilateral triangle is always acute, since each angle is 60 degrees."

- question: "Why is it impossible for a triangle to have two right angles? Use the angle sum property in your explanation."
  type: short-answer
  answer: "The three angles of any triangle must sum to exactly 180°. A right angle is 90°. If a triangle had two right angles, those two alone would sum to 90° + 90° = 180°, using up the entire allowed sum. That would leave 0° for the third angle — so there would be no third corner; the two sides would run side by side and never meet. Therefore, a triangle can have at most one right angle."
  explanation: "This is the angle sum property doing real logical work: it is not just a fact to memorize but a constraint that rules out certain combinations. The same reasoning extends to obtuse angles (each more than 90°): two obtuse angles already exceed 180°, so a triangle can also have at most one obtuse angle. Both the right and obtuse categories are limited to one per triangle for the same reason."
```

## Explainer

A triangle gets two kinds of name. One name is for its angles, and one is for its sides.

For the angles, look at the largest one. It decides. If it is under 90 degrees, the triangle is acute. If it is exactly 90, the triangle is right. If it is over 90, the triangle is obtuse.

For the sides, count the equal ones. An equilateral triangle has all three sides equal. An isosceles triangle has at least two equal sides. A scalene triangle has none equal. So an equilateral triangle is isosceles too. Some books say exactly two, so ask which rule your class uses.

The three angles always make 180 degrees. Tear off the corners and lay them together: they make a straight line. So if you know two angles, you know the third. Two angles of 30 and 40 leave 110, so that triangle is obtuse. Two angles of 40 and 50 leave 90, so that one is right. There can be only one right or obtuse angle, because 90 and 90 already make 180.

The names go together in many ways. A right and isosceles triangle has angles of 90, 45 and 45. Sides of 3, 4 and 5 make a right and scalene one. Not every pair works. Equal sides give equal angles, 60 each, so an equilateral triangle is always acute.

A very flat one with angles of 1, 1 and 178 degrees is still a triangle. If you turn a triangle or make it smaller, neither name changes.
