---
id: maps-and-directions
title: Maps and Directions
domain: formal-sciences-and-logic
course: patterns-and-logic
prerequisites:
- id: ordinal-reasoning
  type: hard
builds-toward:
- visual-puzzles
tags:
- spatial-reasoning
- maps
- directions
- navigation
stage: concrete-operations
status: validated
---

# Maps and Directions

## Core Idea
A map is a simple picture of a place, seen from above. Signs stand for things, and the key says what they mean. A good direction says which way and where to stop, and the steps come in the right order. North, south, east and west stay fixed, but left and right turn when you turn.

## How It's Best Learned
Use made-up places. A map with your real home, school or way on it is not for strangers and not for the internet. You walk no route alone: on every real walk with a map, a grown-up goes along.

1. Draw a made-up town on squared paper, with an arrow for north.
2. Move a paper arrow through it as a robot. It does only what is said.
3. Give a way with compass words. Then give the same way with left and right.
4. Give the way back: last part first, and each part turned round.
5. Count two ways, and choose the better one for somebody: a visitor, a wheelchair user or somebody in a hurry.

Stuck with left and right? Turn the sheet until the robot points away from you.

## Common Misconceptions
- The wrong idea: left is a fixed place. Right: turn round, and your left is on the other side of the room.
- The wrong idea: north is where I look. Right: north stays where it is.
- The wrong idea: a map shows everything. Right: somebody chose what to show.
- The wrong idea: go that way is enough. Right: say which way and where to stop.
- The wrong idea: the way back uses the same words. Right: turn the order around, and turn each part round.
- The wrong idea: a zigzag way on straight streets is longer. Right: if it never turns back, it is just as long.

## Questions

```yaml
- question: "You are facing north. Someone tells you to turn right. Which direction are you now facing?"
  type: multiple-choice
  options:
    - "South"
    - "East"
    - "West"
    - "Still north"
  answer: 1
  explanation: "If you face north and turn right (clockwise), you face east. This is because the compass directions go clockwise: north → east → south → west. Relative directions (left/right) depend on which way you face. Compass directions (north/south/east/west) do not. Understanding the relationship between these two systems is central to map reading."

- question: "Two people give directions to the same place. Person A says 'Go 3 blocks north, then 2 blocks east.' Person B says 'Go 2 blocks east, then 3 blocks north.' Do they arrive at the same place?"
  type: true-false
  answer: true
  explanation: "On a grid, going 3 north then 2 east reaches the same point as going 2 east then 3 north — the total displacement is the same. However, the PATHS are different (they walk different routes). With north, east, south and west, the order does not change where you end, but it does change the route. With left and right, the order can change where you end."

- question: "A guide says 'turn left at the bridge' to two people. They come to the bridge from opposite sides. What happens?"
  type: multiple-choice
  options:
    - "Both go the same way, because left is always left"
    - "They turn and go off in opposite ways"
    - "Neither of them can turn at a bridge"
    - "Both of them end up in the river"
  answer: 1
  explanation: "Left depends on the way you face. 'Go east at the bridge' would send both the same way, if they know where east is."

- question: "How is giving clear directions similar to writing a good algorithm?"
  type: short-answer
  answer: "Both require precise, ordered, complete instructions that someone can follow without guessing. A good algorithm says exactly what to do at each step, in what order, with no ambiguity. Good directions do the same: 'Walk 2 blocks north, turn right, walk 1 block east, the building is on your left.' Each step is specific (2 blocks, not 'a little way'), ordered (north first, then turn, then east), and complete (includes when to stop). Vague directions ('go that way for a while') fail for the same reason vague algorithms fail — they require guessing."
  explanation: "Directions are a step-by-step instruction for moving. Test them as a robot would: does each step say which way and where to stop?"
```

## Explainer

A **map** is a simple picture of a real place. It shows the place from above, the way a bird sees it. A map shows where things are. The school may be north of the park. The library may be east of the school. Maps use signs, colors and words to stand for real things. You look at the flat map and match it to the place where you walk.

**Directions** tell how to get from one place to another. The steps must be clear, in the right order, and none may be missing. Here is an example: "Walk two blocks north. Turn right on Oak Street. Walk one block. The library is on your left." Each step says what to do.

Some words change when you turn. **Left**, **right**, **forward** and **backward** depend on which way you face. Face north, and east is on your right. Turn to face south, and west is on your right.

**North**, **south**, **east** and **west** stay fixed. East is always east, no matter which way you face. But the walker must know where north is.

Left and right need no compass. But you must say where the walker starts from and faces. Landmarks, such as a big tree or a shop, help with both kinds of words.

A good step says which way and where to stop. Test your directions. Somebody moves a finger on the map and does just what your words say.
