---
id: file-system-basics
title: File System Basics
domain: practical-life-skills
course: digital-literacy
prerequisites: []
builds-toward:
- cloud-storage-basics
- backup-and-data-protection
- basic-computer-troubleshooting
tags:
- files
- folders
- organization
- operating-system
stage: concrete-operations
status: validated
---

# File System Basics

## Core Idea
A file system is the way an operating system organizes and stores data on a device. Files are individual units of data (documents, photos, programs), and folders (directories) group files hierarchically. Understanding paths — the address of a file within the folder tree — allows you to find, move, copy, and delete files reliably. Good order makes files easy to find, to copy and to share. Only a second copy in another place protects them from loss.

## How It's Best Learned
Begin with paper: boxes inside boxes and slips with names. Write the way to a slip as a path, such as Animals/Birds/owl. Keep the slips and small boxes away from a child under 3 or one who puts things in the mouth.

Then, on a computer you may use, make a practice folder with two folders in it and a practice file. Move the file, rename it, and say its path each time. Copy it, change one of the two and open the other: the change does not reach it. Before you erase a folder, remember that everything in it goes too.

Let somebody hide the practice file. Think first where it could be, then search by its name.

Erase the practice file, find it in the bin (Windows: Recycle Bin; Mac and Chromebook: Trash) and bring it back.

Use only practice files. Never move or erase what you do not know, and nothing that belongs to somebody else.

If you are stuck, look at the names above the files in the window, which show where you are. Go one folder up and look around.

## Common Misconceptions
- What is on the Desktop is not in a folder. The Desktop is a folder too. Whether it is copied for safety depends on the settings (on Windows with OneDrive it can be).
- Erased means gone. A file mostly goes to the bin first and still takes up room until the bin is emptied. Some bins empty themselves, a Chromebook after 30 days.
- The bin catches everything. A file erased from a USB drive on Windows may be gone at once, so look whether there is a copy before you erase it.
- The ending (.docx, .jpg) tells how good or important a file is. It tells the kind.
- To change a photo into another kind, change its ending. That only changes the name.
- A file that I cannot find is gone. Search for its name first.

## Questions

```yaml
- question: "You saved a file called 'budget.xlsx' somewhere on your computer and cannot remember where. Which piece of information would be MOST useful for locating it quickly?"
  type: multiple-choice
  options: ["The file's size in kilobytes", "The folder path where you saved it", "The application you used to create it", "The date the file was last printed"]
  answer: 1
  explanation: "A file path is the precise address of a file within the folder hierarchy (e.g., C:/Users/Name/Documents/Work/budget.xlsx). Knowing the path takes you directly to the file. Size, program and print date do not say where the file lies. Without the path you can still search for the name."

- question: "Moving a file to the Recycle Bin (Windows) or Trash (Mac) permanently deletes it from your computer immediately."
  type: true-false
  answer: false
  explanation: "The Recycle Bin and Trash are temporary holding areas. The file stays there, and takes up room, until the bin is emptied. Some bins empty themselves: a Chromebook after 30 days, a Mac if that is set. On Windows, a file erased from a USB drive may be gone at once."

- question: "What is a file path, and why is understanding it useful in everyday computer use?"
  type: short-answer
  answer: "A file path is the complete address of a file within the folder hierarchy, such as C:/Users/Name/Documents/report.docx. Understanding paths helps you reliably find, move, share, and reference files — especially when searching fails or when another program asks where a file is located."
  explanation: "The folder hierarchy is a tree: each folder can contain files and other folders. A path traces the route from the top of the tree (the drive or root) down to the specific file. Without understanding paths, users often rely on search or recent files lists, which fail when files are misnamed or when working across devices."
```

## Explainer

Think of your computer's storage like a large building with rooms inside rooms. The entire building is your hard drive or storage device. Inside are rooms (folders), and inside those rooms are smaller rooms (subfolders) and items (files). A file is a single unit of stored data — a document, a photo, a spreadsheet, a program. Folders exist only to group files in a meaningful way for you. This nested structure is called a hierarchy, and it is how every modern operating system (Windows, macOS, Linux) organizes storage.

Every file has an address within this hierarchy called a path. On Windows it might look like `C:\Users\Alex\Documents\Work\report.docx`; on Mac or Linux it looks like `/Users/alex/Documents/work/report.pdf`. Reading a path left to right, you are walking down from the top of the building (the drive) through each room (folder) until you reach the file. Understanding paths matters because when programs ask "where do you want to save this?" or "where is the file you want to open?", they are asking for the path.

One important thing to know about file extensions — the letters after the dot at the end of a filename (like `.docx`, `.jpg`, `.pdf`) — is that they tell the operating system what kind of file it is and which program should open it. A `.jpg` file is an image, a `.pdf` is a portable document, and so on. Operating systems sometimes hide extensions by default, which can be confusing. If you change or remove the ending by mistake, the computer may not know which program to use. Nothing inside is changed, so put the old ending back.

The Desktop is just a folder that you always see. Whether it is copied to a safe place depends on your settings: OneDrive on Windows and iCloud on a Mac can do it. Find out before you rely on it. Similarly, the Downloads folder tends to accumulate files that are never organized. Building a simple, consistent folder structure — for example, separate folders for work, personal, and school projects — makes files much easier to find and back up reliably.

Finally, remember that "deleting" a file usually just moves it to the Recycle Bin or Trash. It still takes up room and can be brought back until the bin is emptied, by you or by itself, often after 30 days. This is a safety net worth using — before you permanently delete something, ask whether you might want it back within the next week or month.
