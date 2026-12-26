---
id: grid-systems-and-layout
title: Grid Systems and Layout
domain: arts-and-aesthetics
course: design-principles
prerequisites:
- id: balance-in-composition
  type: hard
- id: proportion-and-scale
  type: soft
- id: whitespace-and-breathing-room
  type: soft
builds-toward:
- alignment-and-proximity-in-layout
- type-pairing-and-hierarchy
- responsive-design-principles
- print-vs-digital-design-contexts
tags:
- grid
- layout
- columns
- margins
- gutters
- baseline grid
- modular grid
stage: abstract-reasoning
status: validated
---
# Grid Systems and Layout

## Core Idea
A grid is a set of guide lines that the reader does not see. It has margins at the edges, columns for the content and gutters between the columns. Some grids have rows as well. Things start and end at these lines, and a large thing may take several columns. The grid saves you deciding each place anew. You may break it, but only one thing at a time, or nobody sees that you meant it.

## How It's Best Learned
1. Fold a sheet into four columns and three rows. The creases are your grid.
2. Mark a finger’s width between the columns as a gutter.
3. Write your content on slips and lay them along the lines.
4. Let the main thing take two or four fields.
5. Check the sum for a page: margins + columns + gutters = width.
6. Lay the same slips in one narrow column, as on a phone. Does the order still make sense?

If you are stuck, draw the page as a strip. Write a number into each piece, from edge to edge.

## Common Misconceptions
- “In a grid everything has the same size.” A photo may take three columns, and a caption one.
- “Four columns need four gutters.” They need three. Gutters lie only between columns.
- “Grids were invented by Swiss designers.” They made the flexible grid well known. Books were laid out by plan long before.
- “One thing out of line always looks bold.” It does only when the rest keeps to the line.

## Questions

```yaml
- question: "A page is 100 wide. Margins are 5 on each side, there are 3 columns and gutters of 3. How wide is a column?"
  type: multiple-choice
  options:
    - "33"
    - "30"
    - "28"
    - "27"
  answer: 2
  explanation: "100 − 10 − 6 = 84, and 84 ÷ 3 = 28. With 30 the gutters are forgotten, with 27 there is one gutter too many, and with 33 all empty strips are missing."

- question: "One photo out of line is seen as meant only if the other things keep to the lines."
  type: true-false
  answer: true
  explanation: "An exception needs a rule around it. If all things are a little off, one more is only one more."

- question: "Two columns stand side by side without a gutter. What will happen to readers, and how do you mend it? Work out the new column width for a page 80 wide with margins of 5 and a gutter of 6."
  type: short-answer
  answer: "They read across into the other column. With a gutter: 80 − 10 − 6 = 64, and 64 ÷ 2 = 32, so each column is 32 wide."
  explanation: "The gutter stops the eye at the end of each line. It takes its room from the columns."
```

## Explainer

A grid is a set of guide lines that vanish in the finished page. You plan with them, and the reader sees only the order they leave.

A grid has a few parts. The margin is the empty strip at the edge. A column is a field from top to bottom that holds content. A gutter is the empty strip between columns. Some grids have rows too.

Here is a worked example. You are planning a leaflet 210 millimeters wide, with three languages. The margins are 15 on each side: 210 − 30 = 180. There are two gutters of 6: 180 − 12 = 168. You want three columns: 168 ÷ 3 = 56. So each column is 56 millimeters wide.

A photo over two columns covers the gutter too. It is 56 + 6 + 56 = 118 millimeters wide. Check the whole page: 15 + 56 + 6 + 56 + 6 + 56 + 15 = 210.

Which grid should you choose? One column suits a long story. Two or more suit texts that stand side by side. Columns and rows suit many pieces of different sizes.

Columns should not be too wide. The strictest level of the web standard for easy reading stops at 80 characters a line. Columns should not be too narrow either, or words are cut all the time.

You may break a grid. One picture out of line surprises when all else is in line.

On a phone the columns go under one another. Check that the order still makes sense, also for people who listen.

Planning pages is old. Scribes and printers did it long ago. After World War II, designers in Switzerland worked out the flexible grid that spread through the world. To try one, fold a sheet into four columns and three rows, and use the creases.
