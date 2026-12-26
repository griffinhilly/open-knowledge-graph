---
id: file-naming-and-organization-practices
title: File Naming and Organization Practices
domain: practical-life-skills
course: digital-literacy
prerequisites:
- id: file-system-basics
  type: soft
- id: file-management-and-organization
  type: soft
- id: file-management-best-practices
  type: soft
- id: download-location-and-file-retrieval
  type: soft
builds-toward: []
tags:
- files
- naming
- organization
- best-practices
stage: abstract-reasoning
status: validated
---
# File Naming and Organization Practices

## Core Idea
A good name says what is in a file, so that you need not open it. Two or three parts are enough: what, when and which version. Write dates as year-month-day, such as 2026-03-05, so that names sort like time. Letters, digits, hyphens and underscores work everywhere.

## How It's Best Learned

1. Write down six file names that you have seen, good or bad, or invent them.
2. Forget what you know about them. Which would a stranger understand?
3. Choose a pattern with two or three parts, such as date_topic_version.
4. Rename the six on paper.
5. Sort them character by character. Is the order useful?
6. Let a partner find one by its name, or test yourself a day later.

On a real device, rename only files that are yours. Leave the part after the last dot alone. If you get stuck, say in five words what is in the file. Those words are the name.

## Common Misconceptions

- “I will remember what final2 is.” In a year you will not.
- “A computer sorts 2 before 10.” Some programs do, but others compare character by character, so write 02.
- “A space is forbidden.” Windows allows it, but some tools and web addresses handle it badly.
- “The word final helps.” The next change makes it untrue.
- A new ending, such as .pdf, does not change the file. It only changes the label.

## Questions

```yaml
- question: "A website sorts names character by character. Which comes first: plan2, plan10 or plan9?"
  type: multiple-choice
  options:
    - "plan2"
    - "plan9"
    - "plan10"
    - "It depends on the size of the file"
  answer: 2
  explanation: "The first character that differs is 2, 1 or 9, and 1 is the smallest. The 0 after it is not looked at any more. Some programs sort by the whole number. plan02, plan09 and plan10 stand right in both."

- question: "Files: report_final, report_final2, report_FINAL_new. Which one is the newest?"
  type: multiple-choice
  options:
    - "report_FINAL_new, since it says new"
    - "report_final2, since it has a number"
    - "report_final, since final means last"
    - "You cannot tell from these names"
  answer: 3
  explanation: "Each was new and final on one day. A count from the beginning, v01, v02, v03, tells it."

- question: "On a Windows computer you can call a file 10:30_bus.pdf."
  type: true-false
  answer: false
  explanation: "The colon is one of nine characters that Windows does not allow: < > : straight quotation marks / \\ | ? *. Write 10-30_bus.pdf instead."

- question: "File names that begin with a date like 2026-12-25 sort by name in order of time."
  type: true-false
  answer: true
  explanation: "This form, year first, is called ISO. Names are compared from the left, so a name starting with the day would sort by day."

- question: "A friend writes dates in file names like this: 04-05-2026. Name two troubles and a better way."
  type: short-answer
  answer: "It can mean April 5 or May 4. The names also do not sort like time, since the month or the day stands first. Better: 2026-04-05."
  explanation: "Put the largest unit first: year, month, day. Then the order by characters and the order in time are the same."
```

## Explainer

You have twelve files called “document”. Which one is the letter? You must open them all. A name should save you that.

A good name can have three parts: what it is, when it is from and which version. A version is one stage of a file that you keep changing. You do not need all three each time.

Join the parts with hyphens or underscores, which work everywhere. Spaces are allowed, but some tools and web addresses handle them badly.

Windows does not allow nine characters in a name: < > : " / \ | ? *. A file with one of them can fail when it moves from a phone or a Mac.

Then comes the order. Many programs compare names character by character: 1, then 10, then 2. The file windows of Windows and Mac count the numbers instead. With zeros in front, 01, 02, 10, all of them agree.

Here is an example. Three files are called “letter 3-20”, “letter new” and “letter Ana last”.

1. What are they? Drafts of a letter to the town about a crossing.
2. When? March 2, 11 and 20 in 2027.
3. The pattern is date_topic_version.
4. The new names are 2027-03-02_crossing-letter_v01, 2027-03-11_crossing-letter_v02 and 2027-03-20_crossing-letter_v03.
5. Sorted by name, the newest stands last.

Count versions from the first one. “Final” is only true until the next change.

Leave the ending after the last dot alone. It says what kind of file it is. Never put a password into a file name or an open file.

A rule that you keep is better than a perfect one.
