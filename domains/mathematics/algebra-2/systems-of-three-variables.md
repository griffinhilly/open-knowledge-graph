---
id: systems-of-three-variables
title: Systems of Three Variables
domain: mathematics
course: algebra-2
prerequisites:
- id: systems-elimination
  type: hard
- id: equations-variables-both-sides
  type: hard
builds-toward:
- matrices-intro
tags: [systems, three-variables, elimination, substitution]
stage: abstract-reasoning
status: validated
---

# Systems of Three Variables

## Core Idea
You look for three numbers x, y and z that make three equations true at the same time. First remove one letter from two different pairs of equations. Two equations with two letters are left. Solve them, then go back for the third number.

Always put the three numbers into all three equations. There can be one solution, none, or endlessly many.

## How It's Best Learned
1. Begin with a staircase system: z = 2, y + z = 5, x + y + z = 9. Go from the short one up.
2. Then take a full one and number the equations 1, 2, 3.
3. Choose a letter that is easy to remove, one with the same number in front.
4. Remove it from two pairs, such as 1 and 2, then 1 and 3. Note beside each line what you did.
5. Solve the small system, then find the third letter.
6. Check in all three equations.

If you are stuck, look at the signs of the letter you want to lose. With equal signs, subtract. With opposite signs, add.

## Common Misconceptions
- “Three equations with three letters always have one solution.” They can contradict or repeat each other.
- “I can remove z from one pair and x from another.” Then three letters are still there.
- “0 = 0 means endlessly many, so I can stop.” One more equation may still contradict.
- “0 = 5 shows that I made a mistake.” Check once. If all is right, there is no solution.
- “It fits one equation, so it is right.” It must fit all three.

## Questions

```yaml
- question: "You remove letters correctly, and at the end you read 0 = 5. What does it mean?"
  type: multiple-choice
  options:
    - "There is no solution"
    - "The solution is z = 5"
    - "There are endlessly many solutions"
    - "The solution is 0"
  answer: 0
  explanation: "No choice of x, y and z makes 0 equal to 5, so nothing fits all equations. Endless solutions need lines that are always true, such as 0 = 0."

- question: "Three equations have exactly one solution. What do their three planes, flat sheets in space, look like?"
  type: multiple-choice
  options:
    - "They all lie on top of each other"
    - "They lie side by side like floors"
    - "They share a single point"
    - "They share a whole line"
  answer: 2
  explanation: "A solution is a point on all three sheets, as a room corner lies on two walls and the floor. A shared line means endlessly many solutions, and floors never meet."

- question: "Three equations with three letters always have exactly one solution."
  type: true-false
  answer: false
  explanation: "x = 1, x = 2 and y + z = 3 have none. If one equation repeats what the others say, there can be endlessly many."

- question: "If you reach the line 0 = 0 once, the system must have endlessly many solutions."
  type: true-false
  answer: false
  explanation: "It only tells you that two equations agree. Take x + y + z = 1, the same again, and x + y + z = 2. You get 0 = 0, yet there is no solution."

- question: "Why must you remove the same letter from two different pairs of equations?"
  type: short-answer
  answer: "Each pair gives one equation with two letters. Two unknown numbers need two equations, and both must hold the same two letters."
  explanation: "The same pair twice gives the same equation again. Removing another letter leaves three letters in play."
```

## Explainer

An apple, a pear and a plum cost 6 coins. An apple and a pear cost 5. A pear and a plum cost 3. So the plum is 1, the pear 2 and the apple 3.

With letters, you have three unknown numbers x, y and z, and three equations. A **solution** must make all three true.

The plan is to go from three letters to two, from two to one, and then back.

**One example from start to end.**

1. x + y + z = 6
2. 2x − y + z = 3
3. x + 2y − z = 2

Remove z from two pairs. Equations 1 and 3 have +z and −z, so add them: 2x + 3y = 8. Equations 1 and 2 both have +z, so take equation 2 from equation 1: −x + 2y = 3. Now both results hold only x and y.

From the second result, x = 2y − 3. Put that into the first: 2(2y − 3) + 3y = 8. So 7y = 14 and y = 2.

Then x = 1, and z = 6 − 1 − 2 = 3.

Check all three: 1 + 2 + 3 = 6, then 2 − 2 + 3 = 3, then 1 + 4 − 3 = 2.

There is a picture for this. Each equation is a **plane**, a flat sheet without end. One solution is like the corner of a room, where two walls and the floor meet.

If you get 0 = 5, there is no solution. The sheets share no point, like three floors of a house.

If you get 0 = 0, two equations agree. If nothing else contradicts, there are endlessly many solutions, like pages of a book that share the spine. So look at all equations before you decide.
