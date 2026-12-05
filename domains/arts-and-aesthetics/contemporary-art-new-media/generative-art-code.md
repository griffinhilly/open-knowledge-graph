---
id: generative-art-code
title: Generative Art and Code-Based Practice
domain: arts-and-aesthetics
course: contemporary-art-new-media
prerequisites:
- id: digital-art-foundations
  type: soft
- id: algorithm-design-basics
  type: soft
builds-toward: []
tags:
- contemporary-art-new-media
- contemporary-art
- new-media
stage: expert
status: validated
---

# Generative Art and Code-Based Practice

## Core Idea
Generative art is made by a system the artist sets in motion, most often a computer program but also written rules or a mechanical process. The artist designs the rules and the range of outcomes, and each run can produce a different result. Some of the first computer-generated drawings were exhibited in 1965 by Georg Nees and Frieder Nake. Its central question is where authorship lies: in the system, in each output, or in the artist's choice among outputs.

## How It's Best Learned
Write a short program in p5.js or Processing that draws shapes at random positions within fixed rules, and run it several times. Then change one rule, such as the range of sizes or the color palette, and compare the two sets of outputs. The exercise separates the artist's decisions (the system) from the chance results (each run), which is where the authorship debate starts.

## Common Misconceptions
- Generative art means AI art. (Generative art covers any work produced by a system the artist sets in motion, such as a program, a set of rules or a mechanical process; it predates machine learning by decades.)
- Randomness makes the output meaningless or accidental. (The artist designs the rules and the range of possible outcomes, so chance operates inside chosen limits.)
- Generative art needs a computer. (Rule-based processes can be carried out by hand, as in instruction-based works like Sol LeWitt's wall drawings; computers made such systems faster and more complex.)

## Questions

```yaml
- question: "What is generative art?"
  type: multiple-choice
  options:
    - "Art created using artificial intelligence"
    - "Art created using code or algorithms to generate outputs"
    - "Art displayed on screens"
    - "Digital art without human input"
  answer: 1
  explanation: "Generative art uses algorithms, code, or systems to create outputs that may be unpredictable or variable."

- question: "What relationship does generative art have with authorship and control?"
  type: short-answer
  answer: "The artist authors the system/rules but may not control every outcome. This challenges traditional notions of artistic authorship."
  explanation: "The artist creates the algorithm; the computer executes it. This creates a partnership where unexpected results are possible."

- question: "True or false: Generative art is completely random and meaningless."
  type: true-false
  answer: false
  explanation: "While generative art may include randomness, it is constrained by the artist's rules and parameters, creating meaningful variation within boundaries."

```

## Explainer

Computer-based generative art emerged in the 1960s-1970s as artists gained access to computers and began exploring algorithms as creative tools. Early pioneers like Ben Laposky (whose 1950s oscillons, made with an analog oscilloscope, preceded computer art) and Frieder Nake created visual outputs using mathematical functions and computational systems rather than manual control. Contemporary practitioners such as Casey Reas, a co-creator of the Processing language, expand this lineage, using code to generate complex visual systems that respond to parameters, randomness, or real-time data. These practices position code not merely as a tool but as primary creative material—aesthetics, logic, and algorithm become indistinguishable.

Generative approaches span diverse aesthetic and conceptual directions. Some artists prioritize visual beauty, using noise functions and color theory to create stunning abstract compositions (Tyler Hobbs's 2021 series "Fidenza"). Others emphasize systems thinking, creating works that evolve, learn, or respond dynamically to viewers or environmental inputs (Refik Anadol's architecture-trained neural networks). Network and data-driven projects visualize invisible systems—Twitter conversations, carbon emissions, algorithmic feeds—making abstract systems perceptible through aesthetic form. The practice challenges authorial control: the artist authors the system and parameters, but outcomes may be partially unpredictable, requiring collaboration between human intent and computational execution.

Theoretically, generative art engages fundamental questions about creativity, intentionality, and meaning-making. If an algorithm generates outputs, who is the author? How much creative agency does the computer possess? These questions connect to broader debates about human and machine creativity—generative art materializes these tensions aesthetically rather than merely theoretically. The field also intersects with artificial intelligence, machine learning, and synthetic media, raising concerns about training data ethics, authenticity, and labor displacement.

Practically, generative art has become democratized through accessible tools (Processing, p5.js, TouchDesigner) and open-source communities. Artists without computer science training can engage computational aesthetics; this accessibility has expanded the field beyond elite technical practitioners. Simultaneously, generative art sales surged on NFT platforms during the 2021 boom, raising questions about ownership and reproduction when the artwork is an algorithm or rule-based system rather than a static object.
