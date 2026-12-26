---
id: volume-of-rectangular-prisms
title: Volume of Rectangular Prisms
domain: mathematics
course: 5th-grade
prerequisites:
  - id: area-of-rectangles
    type: hard
  - id: multi-digit-multiplication
    type: hard
  - id: capacity-and-volume-intro
    type: soft
builds-toward:
  - volume-with-unit-cubes
tags: [measurement, geometry, volume, 3d-shapes]
stage: concrete-operations
status: validated
---

# Volume of Rectangular Prisms

## Core Idea
Volume tells how much space a box holds, counted in little cubes. The bottom layer has length times width cubes, and the height tells how many layers there are. So volume is length × width × height, and the answer is in cubic units. A box holds as much when you turn it on another side.

## How It's Best Learned
1. Lay a bottom layer with cubes, or draw it. 4 rows of 3 are 12.
2. Stack layers. 2 layers are 24 and 5 layers are 60, so that is 4 × 3 × 5.
3. Measure the inside of an empty box, long, wide and high, to the nearest whole centimeter. Multiply.
4. Turn the box on another side and work it out again. The number stays.
5. Go backward. A box holds 60 cubic cm and its bottom is 4 cm by 3 cm. How high is it? 60 ÷ 12 = 5 cm.
6. Fold boxes from sheets of 20 cm by 14 cm. Cut a square out of each corner and fold up the sides. Which size of square gives the largest box?

Use blunt scissors, sitting down. Small cubes are a choking risk for a child under 3 or one who mouths things.

If you are stuck, ask how many cubes lie in the bottom layer, then how many layers there are.

## Common Misconceptions
- You stop at the bottom. 30 × 20 is only one layer, so multiply by the height too.
- You add the three lengths. 4 + 3 + 5 = 12, but one layer alone has 12 cubes.
- You count the squares on the outside. That is the paper to wrap the box. Count the cubes that fill it.
- You write square cm. A space filled with cubes needs cubic cm.
- You think a box standing up holds more than the same box lying down. Nothing went in or out when you turned it.
- You think sides twice as long hold twice as much. Work it out: it is eight times as much.

## Questions

```yaml
- question: "A fish tank is 30 cm long, 15 cm wide and 20 cm high. Mia writes: 30 × 15 = 450 square cm. What is wrong?"
  type: multiple-choice
  options:
    - "She should have added the three lengths"
    - "She left out the height; that is only the bottom"
    - "She must take 20 cm by 15 cm for the bottom of the tank"
    - "Nothing; 450 is right, only the unit is wrong"
  answer: 1
  explanation: "450 square cm is the bottom. There are 20 layers, each 1 cm high: 450 × 20 is 9,000 cubic cm."

- question: "A box is 4 cm by 6 cm by 5 cm. You turn it so that the side of 6 cm by 5 cm is the bottom. What is its volume now?"
  type: multiple-choice
  options:
    - "30 cubic cm, the new bottom"
    - "120 cubic cm, the same as it was before"
    - "150 cubic cm, since the bottom is larger now"
    - "60 cubic cm, since it is not as high now"
  answer: 1
  explanation: "6 × 5 is 30 for the new bottom, and the box is 4 cm high now: 30 × 4 = 120 cubic cm. Before it was 24 × 5, also 120."

- question: "A rectangular box with dimensions 3 in × 4 in × 5 in contains exactly 60 unit cubes (each 1 inch × 1 inch × 1 inch) packed inside with no gaps."
  type: true-false
  answer: true
  explanation: "Volume = 3 × 4 × 5 = 60 cubic inches, and each unit cube occupies exactly 1 cubic inch. You can verify this with the layer model: the bottom layer is 3 × 4 = 12 cubes, and there are 5 layers, so 12 × 5 = 60 cubes total. The volume formula is literally a count of unit cubes — this is what makes cubic units the correct unit, and why the layer model is such a powerful way to understand the formula."

- question: "Volume and surface area both measure 'how big a box is,' so they will generally give the same numerical answer for any given rectangular prism."
  type: true-false
  answer: false
  explanation: "Volume and surface area measure fundamentally different things. Volume measures the three-dimensional space inside the box — how much it holds. Surface area measures the total area of all the outer faces — how much wrapping paper you'd need. A box that is 1 × 1 × 100 has volume = 100 cubic units but surface area = 2(1×1) + 4(1×100) = 402 square units. They will rarely be equal and measure completely different properties."

- question: "Why is the answer to a volume problem always written in cubic units (like cm³) rather than square units (cm²)? What does the '3' in the exponent represent?"
  type: short-answer
  answer: "Volume is calculated by multiplying three lengths together (length × width × height). Each dimension is measured in the same unit (e.g., centimeters), so the product is cm × cm × cm = cm³. The exponent '3' represents the three dimensions — the fact that you multiplied a length in each of three directions. Area uses square units (cm²) because only two lengths are multiplied. If you write square units for a volume answer, it's a signal that you only used two dimensions and forgot one."
  explanation: "Units carry information about the mathematical operation performed. Cubic units aren't an arbitrary label — they reflect the geometry. Three-dimensional space is measured in units that are themselves three-dimensional (cubes). This is also why volume is zero when any dimension is zero: a flat box holds nothing."
```

## Explainer

Volume tells how much space a box holds. You count it in little cubes. A cube with sides of 1 cm is 1 cubic cm, also written 1 cm³.

Picture a box that is 4 cm long, 3 cm wide and 2 cm high. First fill the bottom. It takes 3 rows of 4 cubes, so 12 cubes. That is one layer. The box is 2 cm high, so there are 2 layers. 12 × 2 = 24 cubic cm.

So the volume is the bottom layer, taken as many times as there are layers. That is length times width times height.

You can put the box on another side. Then the bottom is 4 cm by 2 cm, which is 8 cubes, and there are 3 layers: 24 cubic cm. Or the bottom is 3 cm by 2 cm, which is 6 cubes, and there are 4 layers: 24 cubic cm again.

Area is counted in square units. Volume is counted in cubic units. Always check: did you use all three lengths?

You can go back too. A box holds 60 cubic cm, and its bottom is 4 cm by 3 cm. One layer has 12 cubes. 60 ÷ 12 = 5 layers, so the box is 5 cm high.
