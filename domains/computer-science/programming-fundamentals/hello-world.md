---
id: hello-world
title: "Hello World: Your First Program"
domain: computer-science
course: programming-fundamentals
prerequisites: []
builds-toward:
- program-structure
- code-comments-and-style
tags:
- introduction
- getting-started
- basic
stage: abstract-reasoning
status: validated
---
# Hello World: Your First Program

## Core Idea
A program is a list of orders in a language that a computer can follow. The smallest useful one puts a short text on the screen, by custom “Hello, World!”. Languages differ. In Python the whole program is `print("Hello, World!")`, and the screen shows Hello, World! without quotation marks. The computer follows every sign exactly, and you can learn to do the same with paper and pencil.

## How It's Best Learned
You can do this alone with paper and a pencil. A partner is welcome but not needed.

1. Copy `print("Hello, World!")` by hand, sign by sign: the word print, a parenthesis, a mark, the text, a mark, a parenthesis.
2. Write under it exactly what the screen shows: Hello, World!
3. Change one thing at a time and write the new screen. Try another text, then two prints, then a sum with marks and without.
4. Make a mistake on purpose. Leave out a mark, or write Print. Say which rule is broken.
5. With a computer, type your program, save it, run it and compare it with your paper. Without one, let a partner play the computer.
6. Look at the same program in another language and find the text in it.

If you are stuck, read each sign aloud, marks and parentheses too.

## Common Misconceptions
- “The quotation marks appear on the screen.” They only show where the text begins and ends.
- “print(2 + 3) and print("2 + 3") do the same.” The first gives 5, and the second gives 2 + 3.
- “Small slips do not matter.” Print with a capital is an unknown name, and the program stops.
- “A first program must be useful.” It shows that all the parts work together, before things get harder.
- “All languages write it like this.” Each language has its own form, and the idea is the same.

## Questions

```yaml
- question: "Why do people begin with a program that only prints Hello, World!?"
  type: multiple-choice
  options:
    - "It shows that writing, saving and running all work"
    - "It is the shortest program that a computer can run"
    - "It teaches all the rules of the language at once"
    - "It is needed before other programs will work"
  answer: 0
  explanation: "If such a small program fails, the cause is in the setup and is easy to find. There are shorter programs. No other program depends on it."

- question: 'What does the Python program print("3 + 4") show on the screen?'
  type: multiple-choice
  options:
    - "7"
    - '"3 + 4"'
    - "3 + 4"
    - "34"
  answer: 2
  explanation: "The marks make it a text, so it is copied as it stands. 7 would need print(3 + 4). The marks themselves are never shown."

- question: 'In Python, Print("Hi") and print("Hi") do the same.'
  type: true-false
  answer: false
  explanation: "Capitals count. Python knows print. For Print it stops with a NameError."

- question: "A program with two print lines can put both texts on one line of the screen."
  type: true-false
  answer: true
  explanation: 'Normally each print ends its line. With end=" " in the first print, the second goes on in the same line.'

- question: "A friend’s program print(Hello) stops with a NameError. What does the message mean, and how do you mend it?"
  type: short-answer
  answer: 'Without quotation marks Python takes Hello for the name of something stored, and nothing is stored there. Put marks round it: print("Hello").'
  explanation: "The program can be read, so it is not a SyntaxError. The word is simply unknown."
```

## Explainer

A program is a list of orders that a computer can follow. The computer carries them out one by one, from top to bottom.

Most courses begin with a tiny program that greets the world. The custom is often traced to Brian Kernighan, who used such a program at Bell Labs in the 1970s. Languages differ. Python needs one line, while Java and C need several lines around it. This page shows Python 3.

```python
print("Hello, World!")
```

The screen shows this:

```
Hello, World!
```

The word `print` is the order. The parentheses hold what it works on. The quotation marks show where the text begins and ends. They do not appear on the screen.

Now follow a longer program from start to end.

```python
greeting = "Hello"
name = "World"
print(greeting, name)
print(greeting + ",", name + "!")
```

Line 1 stores the text `Hello` under the name `greeting`. Line 2 stores the text `World` under the name `name`. Neither line shows anything.

Line 3 has no marks around `greeting` and `name`. So Python takes what is stored there. The comma puts one space between the two texts.

Line 4 uses `+` to join a comma onto the first text, with no space. It joins an exclamation mark onto the second text in the same way. The comma between the two joined parts gives one space.

The screen has two lines in all:

```
Hello World
Hello, World!
```

Watch the marks. With marks, something is text. Without marks, it is a name or a sum.

Sometimes a program stops. If a quotation mark is missing, Python reports a SyntaxError. Python 3.14 says `unterminated string literal (detected at line 1)`. A wrong name gives a NameError. The message is there to help you find the place, so read it. The computer follows every sign exactly, so capitals and spaces count too.

Take one habit with you. Change one thing, say what should happen, and then look. You can do this on paper, sign by sign, before any computer runs your program. When your guess is wrong, you have found a rule to learn.
