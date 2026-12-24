---
id: line-graphs
title: Line Graphs
domain: mathematics
course: 5th-grade
prerequisites:
- id: plotting-ordered-pairs
  type: hard
- id: interpreting-data-bar-graphs
  type: soft
- id: scaled-bar-graphs
  type: soft
- id: bar-graphs-3rd
  type: soft
- id: interpreting-data-tables
  type: soft
builds-toward: []
tags:
- data
- graphs
- change-over-time
stage: concrete-operations
status: validated
---
# Line Graphs

## Core Idea
A line graph displays data points connected by line segments, showing how a quantity changes over time or another continuous variable. The horizontal axis typically represents time (days, months, years) and the vertical axis represents the measured quantity (temperature, population, sales). Line graphs reveal trends (increasing, decreasing, stable), rates of change (steep vs. gradual slopes), and patterns (seasonal cycles). They are the primary tool for visualizing change, and reading them requires understanding both individual data points and the overall shape of the line.

## How It's Best Learned
You need squared paper, a ruler, a pencil and something that changes. The shadow of a tall box outside will do, such as a cereal box. Look at the shadow, never at the sun. Put nothing of clear glass or clear plastic in the sun, also no bottle of water: it can gather the light and start a fire.

1. Measure the shadow every hour, five times. Write the time and the length in a small table.
2. Draw a line along the bottom for the time. Leave equal spaces for equal times.
3. Draw a line up the side for the length. Number it in equal steps.
4. Put a dot for each measurement: go along to the time, then up to the length.
5. Join the dots from left to right with the ruler.
6. Find where the line is steepest. There it changed fastest.
7. Put a finger between two dots. Nobody measured here, so the line is only a guess.
8. Draw the same dots again with other numbers at the side. See how steep it looks now.

If you are stuck, put one finger on the time and one on the number at the side. Let them meet at the dot.

## Common Misconceptions
- You may take high for fast. High means a large amount, and steep means a quick change.
- You may not look at the numbers at the side. Read them first, because they may not start at 0.
- You may read an amount between two dots as if it had been measured. Only the dots are measured.
- You may mix it up with a line plot. That one has crosses above a number line and shows how often something comes up.
- You may join dots for favorite colors. There is nothing between red and blue, so use bars.
- You may see the line as a picture of a hill. Ask how much there is at each time.

## Questions

```yaml
- question: "A line graph shows how high a river is on the first day of each month. From June to July the line rises steeply; from January to February it hardly moves. What can you tell?"
  type: multiple-choice
  options:
    - "The river was higher in June than in January, since the line is steep there."
    - "The river rose faster from June to July than from January to February."
    - "You can read how high the river was on every single day of June."
    - "It rained every day in June and not at all in January."
  answer: 1
  explanation: "Steep means that the amount changed fast. It does not say that the amount was high. Between the dots nobody measured, and the graph does not show the reason for a change."

- question: "The numbers at the side of a graph go from 50 to 60. In one month the line rises from 55 to 60. Somebody says: It almost doubled! What is right?"
  type: multiple-choice
  options:
    - "They are right, because the line goes from the middle right up to the top."
    - "It rose by only 5, and the numbers at the side do not start at 0."
    - "A line graph always shows changes larger than they are, so use bars."
    - "It rose by 60, because the line ends at 60."
  answer: 1
  explanation: "From 55 to 60 is 5 more, and double would be 110. The side shows only 50 to 60, so a small change looks large. Read the numbers at the side first."

- question: "A steep slope between two consecutive plotted points on a line graph means the quantity changed rapidly during that interval."
  type: true-false
  answer: true
  explanation: "Slope is the visual encoding of rate of change. A steep line segment means the quantity rose or fell a large amount over a short time interval — which is precisely what rapid change means. A nearly flat segment signals slow or no change. This is what makes line graphs more informative than tables of values for continuous data: rates of change are immediately visible in the shape of the line."

- question: "The line segment connecting two plotted data points on a line graph tells you the exact value of the quantity at any moment between those two points."
  type: true-false
  answer: false
  explanation: "Line segments show a visual trend — they make direction and rate of change easier to see. But actual values between measured data points are unknown unless you have additional data or a valid reason to interpolate. If the temperature is measured once a day at noon, the line between Monday and Tuesday does not tell you how warm it was at midnight. The connecting line is a perceptual tool for spotting patterns, not a source of new data."

- question: "Why are line graphs appropriate for displaying daily temperature over a month, but not for displaying the number of students who chose each favorite color? What property of the data determines which graph type is appropriate?"
  type: short-answer
  answer: "Temperature is continuous data: it changes smoothly over time and values between measurements meaningfully exist. The connecting line represents a plausible trajectory through those intermediate values. Favorite colors are categorical data: the categories have no inherent order or 'between' — there is nothing between 'blue' and 'red.' A line connecting those bars would imply a continuous trend where none exists."
  explanation: "The key property is whether data is continuous (ordered, with meaningful intermediate values) or categorical (distinct groups with no inherent order). Line graphs are designed for continuous data; bar graphs are designed for categorical data. Using the wrong graph type doesn't just look wrong — it actively misrepresents the nature of the data being shown."
```

## Explainer

A line graph shows how one thing changes over time. Along the bottom is the time, and up the side is the amount. Each dot is one measurement. The joined dots show the change. If the line goes up, there is more. If it goes down, there is less. If it is level, the amount stays the same.

Steep means a fast change. High means a large amount. These are two different things. Say you measure the temperature at noon, in degrees: Monday 10, Tuesday 12, Wednesday 19, Thursday 21, Friday 22. The steps are 2, 7, 2 and 1. It changed fastest from Tuesday to Wednesday, though Friday is the highest.

A line can tell a story. A bathtub fills, stands and empties. Its line goes up, stays level and comes down.

A graph shows only what was measured. Yours shows the temperature at noon each day. It does not show how warm it was at midnight or how warm it will be next Saturday. It does not show why the temperature changed.

Look at the numbers at the side first. A rise from 55 to 60 looks huge if the side goes only from 50 to 60. The same rise looks small if the side goes from 0 to 100.

Use a line for something that changes over time and could be measured in between, such as height or temperature. For favorite colors use bars, because there is nothing between two colors.
