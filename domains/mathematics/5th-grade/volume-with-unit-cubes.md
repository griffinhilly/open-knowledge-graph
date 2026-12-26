---
id: volume-with-unit-cubes
title: Volume with Unit Cubes and Composite Figures
domain: mathematics
course: 5th-grade
prerequisites:
  - id: volume-of-rectangular-prisms
    type: hard
builds-toward: []
tags: [measurement, geometry, volume, 3d-shapes, composite]
stage: concrete-operations
status: validated
---

# Volume with Unit Cubes and Composite Figures

## Core Idea
Volume tells how many cubes of the same size fill a solid shape, the hidden cubes too. A shape made of blocks can be split into plain blocks: find each one and add. Where two blocks touch, no cube is lost and none is counted twice. If a piece is missing, find the full block and take the piece away.

## How It's Best Learned
1. Write a plan of towers in squares: back row 3, 1, 2 and front row 1, 0, 2. Say how many cubes it needs before you build.
2. Build it with cubes and count. There are 9.
3. Build an L. Make a flat block 4 long, 2 wide and 1 high. On its left end, add 2 more layers of 2 by 2.
4. Split it one way: 8 cubes and 8 cubes. Put it back and split it another way: 12 and 4. Both make 16 cubes.
5. Take a piece out of a full block and find what is left.
6. If you have no cubes, draw the layers on squared paper.

Small cubes are a choking risk for a child under 3 or one who mouths things.

If you are stuck, take the building apart, tower by tower, and count.

## Common Misconceptions
- You count only the cubes you can see. Some stand behind or under others, so go tower by tower.
- You count the squares on the outside. A corner cube shows three sides, but it is one cube.
- You take away the cubes at the place where two blocks touch. Only faces touch there, and each cube belongs to one block.
- You let two parts overlap when you split, so some cubes are counted twice. Pull the parts apart to see.
- You use length times width times height for the whole building. Check first whether every place is that high.

## Questions

```yaml
- question: "A building of cubes is split in two ways. First way: 4 by 3 by 2 and 2 by 3 by 1. Second way: 6 by 3 by 1 and 4 by 3 by 1. Which way gives the right number of cubes?"
  type: multiple-choice
  options:
    - "Only the first way, since you must cut up and down"
    - "Only the second way, since layers lie flat"
    - "Both ways, and the number is the same"
    - "Neither, because an L cannot be split"
  answer: 2
  explanation: "24 cubes and 6 cubes make 30. 18 and 12 make 30 cubes too. The cubes stay the same, wherever you cut."

- question: "Two blocks stand side by side and touch. One has 30 cubes, the other 20. How many cubes are there in all?"
  type: multiple-choice
  options:
    - "50, since each cube is in one block only"
    - "42, since the cubes at the seam count only once"
    - "600, since you multiply the two blocks"
    - "58, since the cubes at the seam count for both blocks"
  answer: 0
  explanation: "Where the blocks touch, two faces meet, but no cube is shared. So add: 30 + 20 = 50 cubes. Cubes are counted twice only if you let two parts overlap."

- question: "If you decompose a composite shape into non-overlapping rectangular prisms in two different ways, both valid, you will get the same total volume."
  type: true-false
  answer: true
  explanation: "This is the principle of volume additivity: total volume equals the sum of non-overlapping parts, regardless of how the parts are chosen. As long as the sub-prisms together fill the original shape without overlap, any decomposition works. This is directly analogous to area additivity for composite flat shapes. If two valid decompositions give different answers, there is an arithmetic error in one of them."

- question: "For a composite figure, there is exactly one correct way to decompose it into rectangular prisms."
  type: true-false
  answer: false
  explanation: "Most composite shapes can be cut in multiple valid ways. An L-shape can be cut vertically or horizontally into two rectangular prisms. Both cuts are valid, and both give the same total volume. The key constraint is that the pieces must be non-overlapping and together fill the original shape. 'Correct' means satisfying that constraint — there is no unique correct cut."

- question: "Why do you always get the same number of cubes, no matter how you split a building into blocks?"
  type: short-answer
  answer: "Because splitting adds no cube and takes none away. Each cube is in just one part, so the parts together have all the cubes."
  explanation: "It goes wrong only if two parts overlap, or if a part is left out."
```

## Explainer

Fill a box with cubes of the same size. The number of cubes is its volume.

You can also build towers and draw a plan of them, seen from above. Each number tells how many cubes high a tower is. A plan with back row 3, 1, 2 and front row 1, 0, 2 needs 9 cubes. The 0 is an empty place. The hidden cubes count too.

An L shape is not a plain block, so split it into two plain blocks. Here is an example. A flat block 4 long, 2 wide and 1 high has 8 cubes. On its left end stand 2 more layers of 2 by 2, which are 8 more. Together that is 16 cubes.

You can cut it another way. A tower 2 by 2 by 3 has 12 cubes, and the rest, 2 by 2 by 1, has 4. That is 16 again.

Where the parts touch, only faces meet. No cube is shared. The parts must not overlap, and nothing may be left out.

Taking away works too. A full block of 4 by 3 by 3 has 36 cubes. Without a piece of 2 by 3 by 1, it has 30.

Now picture a block of 3 by 3 by 3. It has one cube in the middle that nobody can see.
