---
id: file-compression-and-archives
title: File Compression and Archives
domain: practical-life-skills
course: digital-literacy
prerequisites:
- id: file-system-basics
  type: hard
- id: exponents-intro
  type: soft
tags:
- compression
- zip
- archives
- files
stage: abstract-reasoning
status: validated
---

# File Compression and Archives

## Core Idea
Compression writes the same data shorter, by using what is repeated. With a ZIP file nothing is lost, so your data comes back exactly. Photos, songs and films hardly shrink, for they are compressed already. An archive also packs many files into one. Extract the files before you change them.

## How It's Best Learned
1. Write “aaaaaabbbb” in a shorter way, so that somebody else can bring it back.
2. Do the same with “abababab”. Which rule fits?
3. Take a line with a repeated word. Give the word a sign and write the list of signs.
4. Count before and after. After means the text and the list together.
5. Guess which shrinks more: a long list of bus stops or a photo.
6. On a device you may use, zip a copy of a text and a copy of a photo. Compare the sizes. On Windows, right-click, then Send to, then Compressed folder. On a Mac, Control-click, then Compress.

If you get stuck, ask what comes more than once. A partner can try your rule, but you can also test it alone.

## Common Misconceptions
- “Everything shrinks.” Without repetition, nothing does.
- “A ZIP file makes photos worse.” It is lossless, while JPG itself has left something out.
- “Zipping twice helps twice.” The second time adds little.
- You cannot work properly inside a ZIP file as in a folder. Extract first.
- “A ZIP file keeps secrets.” Without a password, anybody can open it.

## Questions

```yaml
- question: "Which of these shrinks most in a ZIP file?"
  type: multiple-choice
  options:
    - "300 photos as .jpg"
    - "A film as .mp4"
    - "A long table as .csv"
    - "Another ZIP file with texts in it"
  answer: 2
  explanation: "A .csv is plain text with much repetition. Photos and films are compressed by their own formats, and so is a ZIP file."

- question: "A folder has 60 MB of plain texts and 200 MB of JPG photos. The texts shrink to a third. How large is the ZIP file, about?"
  type: multiple-choice
  options:
    - "87 MB"
    - "130 MB"
    - "220 MB"
    - "260 MB"
  answer: 2
  explanation: "The texts need 20 MB and the photos still need 200 MB. The answer 87 MB would be a third of everything."

- question: "A TAR file makes files smaller as well as putting them together."
  type: true-false
  answer: false
  explanation: "TAR only packs many files into one. A second step, such as gzip, makes it smaller, as in .tar.gz. ZIP does both at once."

- question: "A ZIP file without a password can be opened by everybody who gets it."
  type: true-false
  answer: true
  explanation: "Compressed is not encrypted. The tool built into Windows does not set passwords, so you would need an extra program."

- question: "“wwwwwwbbbb” can be written as 6w4b. Try the same rule on “wbwbwb”. What do you see, and what does it tell about compression?"
  type: short-answer
  answer: "It becomes 1w1b1w1b1w1b, which is longer than before. A rule only helps if its kind of repetition is there."
  explanation: "Every lossless method makes some files shorter and others longer. It is good when the common files are among the shorter ones."
```

## Explainer

An archive is one file that holds many files. It does two jobs: it packs the files together, and it writes the data shorter. Writing data shorter is called compression.

How can something get shorter with nothing lost? By using repetition. The line “wwwwwwwwbbbb” can be written as “8w4b”.

Here is an example: “the ferry leaves the pier, the ferry leaves the lake”.

1. What is repeated? “the ferry leaves the”.
2. Call it 1.
3. Write: “1 pier, 1 lake”.
4. Write the list: 1 = the ferry leaves the.
5. Count. Before there were 52 characters. Now there are 14, plus a list of 24.
6. Go back: put the words in for 1. Every letter is there.

So this method is lossless, which means that nothing is lost.

Where nothing is repeated, nothing gets shorter. JPG, MP3 and MP4 files have done this work already. They also left out detail, which is called lossy. So zip texts and tables to make them small. Zip photos only to make one file of many.

On Windows, right-click the folder. Choose Show more options, then Send to, then Compressed (zipped) folder. To unpack, choose Extract All. On a Mac, Control-click and choose Compress. A double-click unpacks. Systems change, so look it up when yours looks different.

Extract the files before you work in them. A change inside the archive can get lost.

A ZIP file is no lock and no guard. Anybody can open it, and a harmful program can lie inside.

No machine can shrink every file. There are fewer short files than long ones.
