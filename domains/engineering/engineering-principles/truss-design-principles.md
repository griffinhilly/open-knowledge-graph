---
id: truss-design-principles
title: Truss Design Principles
domain: engineering
course: engineering-principles
prerequisites:
- id: tension-and-compression-engineering
  type: hard
- id: load-distribution-structures
  type: hard
- id: beam-strength-analysis
  type: soft
builds-toward:
- factor-of-safety
- truss-method-of-joints
tags:
- trusses
- triangles
- structural-design
- bridges
stage: abstract-reasoning
status: validated
---
# Truss Design Principles

## Core Idea
A truss is a frame of straight bars, joined at their ends into triangles. A triangle cannot change its shape, but a square can lean. If the loads sit on the joints, each bar is only pulled or only pressed, never bent. That is why a light truss can carry a heavy load.

## How It's Best Learned
1. Cut paper straws to 10 cm.

2. Run a string through three of them and tie it: a triangle.

3. Do the same with four: a square.

4. Push one corner of each with your finger. One is stiff and one leans.

5. Tie a straw of about 14 cm across the square. Now there are two triangles, and it is stiff.

6. Count: 4 joints need 2 × 4 − 3 = 5 bars.

7. Make a ring of five straws, say how many diagonals it needs, and try.

If you are stuck, look for a shape with four or more sides and no diagonal. That is where it leans. You can do this alone or with a partner.

Never put string around a neck, and put it away after.

## Common Misconceptions
- “Any frame of bars is a truss.” With pins at the corners, only triangles hold.
- “All bars carry the same.” Some carry much and some nothing, and it changes with the load.
- “A bar without force can go.” Wind or another load may need it.
- The idea that “more bars mean more strength” is too simple. Extra bars weigh and cost, and what counts is where they sit.
- “A flat, low truss is as good.” Half the height means twice the force in the top and bottom bars.

## Questions

```yaml
- question: "A flat ring of six bars, pinned at the corners, leans. How many diagonals does it need at least to become stiff?"
  type: multiple-choice
  options: ["One, for one triangle holds all the others", "Three, for then it is made of triangles only", "Six, one for each of its corners", "None, if the pins are made tighter"]
  answer: 1
  explanation: "6 joints need 2 × 6 − 3 = 9 bars, and the ring has 6. Three diagonals from one corner cut it into four triangles. With only one, shapes with four or five sides are left, and they lean."

- question: "In a well-designed truss, the single bars are bent by the load."
  type: true-false
  answer: false
  explanation: "If the loads sit on the joints, each bar is only pulled or only pressed. A straight bar is strongest that way. Hang a load between two joints, and the bar bends."

- question: "Two bridges have equal trusses, but in A the long diagonals are pulled and in B they are pressed. Why can A use thinner diagonals?"
  type: short-answer
  answer: "A pulled bar stays straight, so its whole cut face can work. A long pressed bar can bow out sideways, long before the steel is crushed. So B needs thicker or shorter diagonals."
  explanation: "Bowing out under pressure is called buckling. Short, thick timber can take it well, so older bridges of wood often had pressed diagonals and pulled iron rods."
```

## Explainer
Push the corner of a picture frame that has come loose, and it leans. Nail a slat across it, and it is stiff. The slat has made two triangles.

A triangle with pins at its corners cannot change shape unless a bar gets longer or shorter. Builders join many triangles into a truss. Loads go to the joints, so each bar is only pulled or only pressed. A bar is very strong that way, and weak when it is bent.

You can count the bars. A flat frame with J joints needs 2 × J − 3 bars. So 4 joints need 5 bars, and 6 joints need 9. With fewer, it leans. But the bars must also sit in the right places.

Here is a worked example. A roof is 8 m wide and 3 m high. It has two slanted bars of 5 m and one bottom bar of 8 m, with a load of 600 N on top.

1. Each support carries 300 N.
2. A slanted bar goes up 3 m and across 4 m, and is 5 m long. Its push has the same pattern.
3. The upward part must be 300 N for 3 m, which is 100 N for each meter.
4. So the push along the bar is 5 × 100 = 500 N.
5. The part across is 4 × 100 = 400 N. The feet want to slide apart with it.
6. The bottom bar holds them, so it is pulled with 400 N.

With half the height the pull would be 800 N. So trusses are high.

In a bridge truss the bars along the top are pressed, and those along the bottom are pulled. The diagonals are pulled or pressed, depending on which way they lean. Pulled ones can be thin. Pressed ones must be thicker, or they bow out.

A flat truss is stiff only in its own plane. So a bridge has two, joined by cross bars.
