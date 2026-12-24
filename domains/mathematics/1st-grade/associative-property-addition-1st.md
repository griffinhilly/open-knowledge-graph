---
id: associative-property-addition-1st
title: Associative Property of Addition
domain: mathematics
course: 1st-grade
prerequisites:
- id: addition-within-20
  type: hard
- id: commutative-property-addition-1st
  type: soft
- id: ten-frames-for-addition
  type: soft
builds-toward:
- mental-math-add-subtract-tens
- combining-like-terms
tags:
- properties
- addition
- grouping
stage: concrete-operations
status: validated
---
# Associative Property of Addition

## Core Idea
The way addends are grouped doesn't change the sum: (2 + 3) + 5 = 2 + (3 + 5). In first grade, this is shown concretely: 'Two blocks and three blocks and five blocks equal ten, no matter how you group them.' This supports flexible thinking about addition.

## How It's Best Learned
1. Put 4, 3 and 5 large blocks or spoons in three paper bags. Use paper bags only, no plastic bags. Use large things only. Small ones are a choking risk for a child under 3 or one who mouths things. Put them away after.
2. Tip the first two together, then the third: 7 and 5 are 12.
3. Put them back. Ask first, "Will it be the same if the last two go together first?" Then try it: 4 and 8 are 12.
4. Ask why. Nothing came and nothing went.
5. Write (4 + 3) + 5 = 4 + (3 + 5). The brackets, also called parentheses, show what goes together first.
6. Now choose. For 6 + 8 + 2, look for two that make ten: 8 and 2, then 6 more is 16.
7. In 7 + 5 + 3, the 7 and the 3 are not neighbors. For adding, the numbers may change places too: 7 + 3 + 5 = 15.

If your child is stuck, draw the three amounts as dots. Ring two of them, write that total, then add the third.

## Common Misconceptions
- Your child always goes from left to right. The total is right, but the way is sometimes longer. For 6 + 8 + 2, ask if two of them make ten.
- Your child stops after two numbers and says 8 + 2 + 7 is 10. Ask which number has not been used.
- Your child uses one number twice. Cross out each number when it is used.
- Your child thinks it holds for minus too. Show that (9 − 4) − 2 = 3, but 9 − (4 − 2) = 7.
- Your child mixes up the two ideas. The names do not matter yet. One idea is which two go together first. The other is which number comes first. For adding, neither changes the total.

## Questions

```yaml
- question: "A student needs to add 7 + 8 + 2. Which grouping takes best advantage of the associative property?"
  type: multiple-choice
  options:
    - "7 + (8 + 2), because 8 + 2 = 10, and adding 10 to 7 is very easy"
    - "(7 + 8) + 2, because 7 + 8 = 15, and that is the natural next step"
    - "They must add left to right: 7 + 8 first, then + 2"
    - "The order of groups does not matter, so any grouping is equally easy"
  answer: 0
  explanation: "The associative property gives you permission to choose whichever grouping is easiest. Here, (8 + 2) = 10, a nice round number, and 7 + 10 = 17 is simple. The answer that says any grouping is equally easy is half right: any grouping gives the same sum, 17. But they are not equally easy, and the easy one starts with 8 + 2 = 10. The property isn't just about correctness; it's a tool for making arithmetic faster."

- question: "What does the associative property of addition say about adding three numbers?"
  type: multiple-choice
  options:
    - "You can swap the order of the numbers and the sum stays the same"
    - "You can choose which two numbers to add first and the sum stays the same"
    - "You can change the total number of addends and each group's sum stays the same"
    - "You can move any number to any position and the sum stays the same"
  answer: 1
  explanation: "The associative property is specifically about grouping — which pair you add first. The numbers themselves stay in place; only which two you combine in the first step changes. (2 + 3) + 5 versus 2 + (3 + 5) — same three numbers, same left-to-right order, different grouping. This is different from the commutative property, which is about changing the order of the numbers."

- question: "The associative property allows you to choose which two numbers to add first when adding three numbers, and the total will always be the same."
  type: true-false
  answer: true
  explanation: "This is exactly what the associative property states: (a + b) + c = a + (b + c). Whichever two neighbors you put together first, the sum is the same. To put the first and the last together, the numbers also change places, and adding allows that too (commutative property). This is why students can look for 'friendly' groupings — pairs that add to 10 or other easy numbers — without worrying that choosing a different grouping will change their answer."

- question: "The associative property and the commutative property are the same thing — both say you can rearrange numbers without changing the sum."
  type: true-false
  answer: false
  explanation: "These are two different properties. The commutative property says you can swap the order of two addends: 4 + 5 = 5 + 4. The associative property says you can change which pair you add first when there are three or more addends: (2 + 3) + 5 = 2 + (3 + 5). One is about order, the other is about grouping. You can use both, but they describe different freedoms in addition."

- question: "How is the associative property different from the commutative property? Give an example showing why the distinction matters."
  type: short-answer
  answer: "The commutative property says the order of two addends doesn't matter: 3 + 4 = 4 + 3. The associative property says the grouping of three addends doesn't matter: (3 + 4) + 6 = 3 + (4 + 6). The distinction matters because they solve different problems: commutative lets you flip two numbers, but only associative lets you pick which pair to combine first when you have three numbers and want to group the easiest two."
  explanation: "When you only add, you may move any number anywhere, but that uses both properties together. Regrouping alone keeps the numbers in their places. For example, with 7 + 3 + 4: the commutative property can swap numbers around, but the associative property is specifically the tool that lets you group (7 + 3) first to make 10, then add 4."
```

## Explainer

You already know how to add numbers up to 20, and you know that the order of addends does not change the sum — 4 + 5 gives the same answer as 5 + 4. That is the **commutative property**, which you have already learned. Now we are looking at a different kind of flexibility: what happens when you have three numbers to add, and you get to choose *which two to add first*.

Imagine you have 2 red blocks, 3 blue blocks, and 5 green blocks. You want to know the total. You could group the red and blue together first: (2 + 3) + 5. That gives you 5 + 5 = 10. Or you could group the blue and green together first: 2 + (3 + 5). That gives you 2 + 8 = 10. Same total both times! This is the **associative property of addition**: the *grouping* of addends does not change the sum. The parentheses, also called brackets, tell you which group to add first, but the answer does not care which group you chose.

Why does this matter? Because some groupings are much easier to add than others. If you are adding 4 + 7 + 3, you could go from left to right: 4 + 7 = 11, then 11 + 3 = 14. Or you could see that 7 + 3 = 10: 4 + (7 + 3) = 4 + 10 = 14. The total is the same, and the way is easier. The associative property gives you permission to choose the grouping that is easiest for you. Good mathematicians use properties like this not as rules to memorize but as tools for making arithmetic easier and faster.

Think of three piles of toys going into one box. You can put the first two piles together, then the third. Or you can put the last two together, then the first. The same toys are in the box. So with adding, whichever two go together first, the sum stays the same. This flexibility is one of the most useful tools you will use all the way through mathematics — even when numbers get much bigger, you can always look for groups that make the addition easier.
