---
id: database-systems-introduction
title: Introduction to Database Systems
domain: computer-science
course: databases
prerequisites:
- id: file-io-basics
  type: soft
builds-toward:
- relational-data-model
- entity-relationship-diagrams
tags:
- fundamentals
- databases
- concepts
stage: abstract-reasoning
status: validated
---

# Introduction to Database Systems

## Core Idea
A database is data kept in order, so that programs can search it and change it safely. The program that looks after it is a database management system, or DBMS. It checks what goes in, finds things fast and lets many people work at once. It also brings the data back to a sound state after a crash. Many databases use tables, with a row for each thing and a column for each property.

## How It's Best Learned
You can do this alone with paper and a pencil. A partner is welcome but not needed.

1. Draw a table of five invented books with an ID, a title, a year and a number of pages.
2. Ask questions with one condition, then with two. AND means both, and OR means at least one.
3. Look out for the border: “more than 100” leaves out 100.
4. Add a table of loans that uses only the book ID. Follow the number from table to table.
5. Try to break it with a word for a year, or an ID used twice. Write a rule against each.
6. Play two people who change one number at the same time.

If you are stuck, cover all rows but one and ask whether this row fits.

## Common Misconceptions
- “A database is only a large spreadsheet.” Size is not the point. Rules, many users at once and safety after a crash are.
- “The computer finds a row because it is fast.” Reading everything takes long even for a computer. An index saves the reading.
- “If nothing is found, something is broken.” No row may fit, and that is an answer.
- “The database makes sure that the data are true.” It checks the form. A wrong phone number with the right number of digits gets in.
- “Write the address in every row, to be safe.” Then a change must be made everywhere, and one place gets forgotten.

## Questions

```yaml
- question: "Two clerks open the same record. Both change it, and the second one wipes out the first change without knowing. Which service of a DBMS prevents this?"
  type: multiple-choice
  options:
    - "Finding rows fast"
    - "Checking what goes in"
    - "Keeping order among many users"
    - "Bringing data back after a crash"
  answer: 2
  explanation: "The trouble comes from two people at once. Both values may be well formed, nothing crashed, and nothing was slow."

- question: "A table lists films with year and minutes. You ask for films from 2010 that are longer than 90 minutes. Which film is found?"
  type: multiple-choice
  options:
    - "Tide, 2010, 95 minutes"
    - "Salt, 2010, 90 minutes"
    - "Owl, 2011, 120 minutes"
    - "Moss, 2009, 95 minutes"
  answer: 0
  explanation: "Both conditions must hold. Salt is exactly 90, not longer. Owl and Moss are from other years."

- question: "A DBMS treats a change as one whole: all of it or nothing. After a power failure halfway through, it takes the unfinished part back."
  type: true-false
  answer: true
  explanation: "A change counts as a whole or not at all. Changes that were finished before stay."

- question: "If a database accepts a phone number, the number must be the right one for that person."
  type: true-false
  answer: false
  explanation: "It can check the form, such as the number of digits. It cannot know whose number it is."

- question: "A club writes each member’s address again beside every loan. What can go wrong, and what is better?"
  type: short-answer
  answer: "If the address changes, it has to be corrected in every row, and one may be forgotten. It is better to keep the address once, in a table of members, and to put only the member’s ID beside the loan."
  explanation: "A fact that stands in one place cannot contradict itself."
```

## Explainer

Picture a club that keeps everything in one list. The list grows, and things go wrong. Two people overwrite each other. One address stands in five places. A search takes a long time. The power fails while somebody is saving.

A database keeps data in order, so that programs can search it and change it safely. The program that looks after it is a database management system, or DBMS. It has four services:

- It checks what may go in.
- It lets many people work at once.
- It finds rows fast.
- It brings the data back to a sound state after a crash.

In many databases, data stand in tables. A row is one thing, and a column is one property. An ID number tells the rows apart.

Now follow one question from start to end. There are two small tables.

| ID | name |
|---|---|
| 1 | Ada Lund |
| 2 | Ben Orly |
| 3 | Chi Lund |

| member | book |
|---|---|
| 3 | Salt |
| 1 | Zebra |
| 3 | Owl Night |

The first table lists members, and the second lists loans. Which books does Chi have? First look up Chi: the ID is 3. Then go down the loans and take every 3. The answer is Salt and Owl Night.

If Chi moves, only one row changes. All the loans are still right.

The DBMS can check rules. A member number in the loans must exist among the members. A year must be a number.

A change counts as a whole or not at all. Think of money taken from one account and put into another. Both steps happen, or neither does.

A DBMS also hides how the data lie on the disk. A program asks for rows and need not know where they are.

For a few rows and one user, a list on paper or a spreadsheet is enough.

A DBMS checks the form of data, not the truth. A wrong phone number with the right number of digits gets in.
