---
id: classifying-multiple-attributes
title: Classifying with Multiple Attributes
domain: formal-sciences-and-logic
course: patterns-and-logic
prerequisites:
- id: venn-diagrams-logic
  type: hard
- id: carroll-diagrams
  type: hard
- id: sorting-by-attributes-logic
  type: hard
builds-toward:
- odd-one-out
- all-some-none
tags:
- classification
- attributes
- logic
- analysis
stage: concrete-operations
status: validated
---

# Classifying with Multiple Attributes

## Core Idea
Classifying with multiple attributes means considering two or more properties simultaneously to organize objects into precise categories. Instead of just asking "Is it red?" or "Is it a circle?", you ask "Is it a red circle?" or "Is it a large blue triangle?" Each additional attribute creates finer distinctions. With one attribute (color: red/blue), you get 2 groups. With two attributes (color and shape), you might get 4 or more. This multiplicative effect teaches that precision in classification comes from combining criteria — a skill used in science, database queries, and everyday decision-making.

## How It's Best Learned
You need paper for cards and pencils in two colors. Cut-up cards and pencil caps: keep them away from a child under 3 or one who mouths things.

1. Choose three features: round or square, large or small, red or blue.
2. Say how many different cards there can be: 2 × 2 × 2 = 8.
3. Draw one of each kind.
4. Lay them in rows and columns. Then you can see that none is missing and none is there twice.
5. Let somebody take one away. Find out which one is gone.
6. Say a rule with three features, such as red, large, not round. Check each card feature by feature.
7. Lay all eight in a row so that each differs from the one before in just one feature.
8. Choose one card in your mind and describe it with as few words as you can.

If you are stuck, say all three words of each card aloud: large, red, round.

## Common Misconceptions
- You may check two features and forget the third. Touch the card and say each feature aloud.
- You may add the choices. 3 shapes and 2 sizes are not 5 kinds: each shape comes in 2 sizes, so there are 6.
- You may think one more feature always makes more groups. If all the round ones are red, asking for red splits no round ones.
- You may think more features are always better. Use the ones that help with your question.

## Questions

```yaml
- question: "You sort blocks by shape (round, square, three-sided) and by size (small, large). How many different kinds can there be at most?"
  type: multiple-choice
  options:
    - "3 kinds"
    - "5 kinds"
    - "6 kinds"
    - "9 kinds"
  answer: 2
  explanation: "Each of the 3 shapes can be small or large, so 3 × 2 = 6. Adding 3 and 2 counts the words, not the kinds."

- question: "A librarian sorts books by genre (fiction vs. nonfiction) and length (under 200 pages vs. 200+ pages). A new book arrives: it is nonfiction and 350 pages long. Which group does it go in?"
  type: multiple-choice
  options:
    - "Fiction, under 200 pages"
    - "Fiction, 200+ pages"
    - "Nonfiction, under 200 pages"
    - "Nonfiction, 200+ pages"
  answer: 3
  explanation: "You check each attribute independently: the book is nonfiction (not fiction) and 350 pages (200+ pages). So it goes in the Nonfiction, 200+ pages group. Each object is classified by checking all attributes, not just the most obvious one."

- question: "Adding more attributes to a classification always makes it more useful."
  type: true-false
  answer: false
  explanation: "More attributes make a classification more detailed, but not always more useful. If you sort books by color, height, weight, number of pages and first letter, each book may end up alone in its group, and that helps nobody. A useful classification uses the attributes that are relevant to the question you are trying to answer. Relevance matters more than quantity."

- question: "Why does adding a second attribute to a classification multiply the number of groups rather than just adding to it?"
  type: short-answer
  answer: "Because every option for the first attribute combines with every option for the second. If you have 3 shapes and 2 sizes, each of the 3 shapes can be small or large, giving 3 x 2 = 6 combinations. You are not adding groups — you are splitting each existing group into subgroups. The first attribute creates 3 groups, and the second attribute splits each of those 3 groups into 2, giving 6 total."
  explanation: "This is the counting principle (or multiplication principle) applied to classification. It appears throughout mathematics: combinations, permutations, and Cartesian products all follow this same multiplicative logic. Students who understand why classification is multiplicative have an intuitive foundation for combinatorics."
```

## Explainer

One thing has many features at once. A small red triangle has a size, a color and a shape.

To fit a rule with three features, a thing must pass all three. One miss is enough to be out. Take the rule red, large, round. A red small round one misses one feature. A blue small round one misses two. A rule can also say what a thing must not be, such as not red, large, square.

How many kinds can there be? Say you have 3 colors and 4 shapes. Each color comes in 4 shapes, so 3 × 4 = 12. Add one more choice, large or small, and you get 24. That is the most there can be. In a real box, some kinds may be missing.

A table shows every kind. Put the colors along the top and the shapes down the side. An empty box shows what is missing.

Each feature narrows things down. Start with all the blocks. Keep only the triangles, then only the red ones, then only the small ones.

Too many features put each thing in a group of its own, and then sorting helps nobody. So choose by your question. To find a book, the kind of story and the length help. The color of the cover mostly does not.
