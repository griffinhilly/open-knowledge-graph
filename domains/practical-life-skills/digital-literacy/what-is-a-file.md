---
id: what-is-a-file
title: Understanding Computer Files
domain: practical-life-skills
course: digital-literacy
prerequisites:
- id: file-system-basics
  type: soft
builds-toward:
- what-is-a-folder
- saving-and-opening-files
tags:
- files
- storage
- fundamentals
- organization
stage: concrete-operations
status: validated
---
# Understanding Computer Files

## Core Idea
A file is like a digital container that holds information—it could be a document, a picture, a song, or a video. Every file has a name, and the ending after the last dot, such as .txt or .jpg, tells the kind. Many computers hide the ending at first. Common endings are jpg, png and gif for pictures; mp3, wav and m4a for sound; txt, docx and pdf for writing; and mp4 and mov for video. Files lie in folders: on your computer, on a USB drive or in online storage.

## How It's Best Learned
Open the program for files: File Explorer on Windows, Finder on a Mac, Files on a Chromebook.

Find a picture, some writing, a sound and a video. Open each, close it, and find it again.

Make the endings visible. On Windows, in File Explorer, choose View, Show, File name extensions.

Make a practice file with one line. Save it, close it and open it: the line is there. Type a second line and close without saving, if the program asks. Which line is in the file?

Give the file a new name, keep the ending, and look inside. Nothing has changed.

Use your own practice files, and do not rename or erase what you do not know. A child asks whose computer it is.

If you are stuck and the file is nowhere, look at the list of recent files in the program, or search for its name.

## Common Misconceptions
- Closing erases the file. The file goes back to its place, so open it again.
- The window is the file. The window only shows it.
- All that I typed is in the file. Only what has been saved is in it. Some programs save by themselves, so look for the word saved.
- A new name changes the inside. The name is only a label. If the computer asks whether to replace a file, press Cancel and choose another name. Replace means that the old one is gone.
- A new ending makes a new kind. A file photo.jpg that is called photo.mp3 is still a picture, so put the old ending back.
- The name tells the kind. The file song.jpg is a picture, because the ending after the last dot counts.

## Questions

```yaml
- question: "Kenji adds a page to a saved report, in a program that does not save by itself, and closes the window without saving. What happens to the file he had saved on the computer last time?"
  type: multiple-choice
  options:
    - "The old file is deleted because he closed the window"
    - "The old saved file remains on the computer unchanged"
    - "The file disappears until he reopens the application"
    - "The file is automatically updated with his new changes"
  answer: 1
  explanation: "Closing a window does not affect files already saved on the computer's storage. The previously saved version remains exactly where it was. What Kenji loses is only the new work he added during this session — changes he made but didn't save. The file itself (the container on disk) persists independently of whether any application window is open."

- question: "A file is named 'vacation.jpg'. What does the '.jpg' part tell you?"
  type: multiple-choice
  options:
    - "That the file is very large in size"
    - "That the file is stored in a special vacation folder"
    - "That it holds a picture"
    - "The date the file was created"
  answer: 2
  explanation: "The '.jpg' at the end of a filename is a file extension — it indicates the file's type and tells the computer which program should open it. '.jpg' is an image format, so the computer knows to open this file with an image viewer or photo app. Extensions like '.txt' (text), '.mp3' (audio), and '.pdf' (document) each signal a different type of content. The extension is not about size, location, or date."

- question: "You can rename a file to something completely different without changing the information stored inside it."
  type: true-false
  answer: true
  explanation: "The file name is just a label — it tells you and the computer where to find the file and what to call it, but it has no effect on the contents. Renaming 'my-essay.txt' to 'draft1.txt' leaves the text inside completely unchanged. The name and the contents are two separate things."

- question: "When you close a file's window, the file is deleted from the computer."
  type: true-false
  answer: false
  explanation: "Closing a window only stops displaying the file — it does not delete it. The file remains on the computer's storage exactly where it was saved, until you explicitly choose to delete it. Think of it like closing a book: the book still exists on the shelf, you've just stopped looking at it. A file goes only when it is erased: mostly to the bin first, and for good when the bin is emptied, by you or by itself."

- question: "Why does a file's extension (like .txt or .jpg) matter, and what could go wrong if the extension is missing or incorrect?"
  type: short-answer
  answer: "The extension tells the computer what type of information is inside the file and which program should open it. If the extension is missing or wrong, the computer may not know how to open the file, or it might try to open it with the wrong program and display garbled content."
  explanation: "File extensions are the computer's way of identifying file types, since most systems choose the program by the ending; the inside stays as it is, so a wrong ending can be put right. A '.jpg' image opened by a text editor would display as meaningless characters, not a photo. Operating systems use extensions to route files to the correct application, so understanding them helps users troubleshoot common 'my file won't open' problems."
```

## Explainer

Think about a piece of paper with writing on it. The writing is the information, and the paper holds it. A **file** is the same idea, but digital — it's a container that holds information, stored on your computer so you can find and use it again later. Just like paper, a file just sits there waiting until you decide to open it or use it.

Every file has two important parts: its **name** and its **type**. The name is what you call it — like "my drawing" or "birthday list." The type tells the computer what kind of information is inside. You can usually see the type at the end of the name after a dot — that's called the **file extension**. A file called "story.txt" is a text file (just words). A file called "photo.jpg" is a picture. A file called "song.mp3" is audio. The extension is part of the full name, but it tells the computer (and you) what program should open it.

One of the most important things to know about files is that they don't disappear when you close them. Closing a window is like putting a book back on a shelf — the book is still there, you just can't see it anymore. The file is on the drive of your computer, or in online storage, and stays until it is erased. This is different from the work you're doing *in* the file — if you close without saving, the new writing can be lost; many programs ask first, and some save by themselves. But the file itself stays put.

Files live inside **folders** (your next topic), which work like drawers or boxes that keep related files organized together. For now, the key idea is this: a file is a named container of information that lives on your computer, has a type shown by its extension, and stays there until you choose to move or delete it.
