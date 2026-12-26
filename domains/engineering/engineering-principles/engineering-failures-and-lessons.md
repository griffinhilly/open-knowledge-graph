---
id: engineering-failures-and-lessons
title: Engineering Failures and Lessons Learned
domain: engineering
course: engineering-principles
prerequisites:
- id: failure-analysis-engineering
  type: hard
- id: engineering-ethics-basics
  type: hard
- id: factor-of-safety
  type: soft
tags:
- failures
- case-studies
- lessons-learned
- safety-culture
stage: abstract-reasoning
status: validated
---
# Engineering Failures and Lessons Learned

## Core Idea
Bridges, buildings and rockets have failed, and people have died. Each time engineers asked why, wrote it down and changed the way they build. The reports nearly always find a chain: a weak part, a missed check, a warning that did not arrive. A chain can be cut at any link, so good designs have several layers of protection.

## How It's Best Learned
1. Choose one case, for example the Tacoma Narrows Bridge of 1940.

2. Write its links, one on each strip of paper: what was weak, what was missed, who did not hear of it and what happened.

3. Mark each link: design, message or looking after.

4. Find the earliest link that somebody could have cut.

5. Write what engineers do differently since then.

6. Look for the same gap in a made-up plan of today.

Tell it with respect, because real people died in some of these cases. If a story troubles you, stop and talk with somebody you trust.

If you are stuck, ask of each link why nobody noticed. You can do this alone or with a partner.

## Common Misconceptions
- “Failures come from bad engineers.” Most came from good people with too little time, a gap in what was known or a warning that got stuck.
- “That was long ago. Today it cannot happen.” It is rarer, but new shapes, loads and materials bring new questions.
- The idea that a bridge is safe because “it has stood for 40 years” is wrong. A crack can grow unseen, and loads can grow too.
- “There is always one cause.” Reports mostly name several gaps in a row.
- “A rocket has nothing to teach a bridge builder.” A warning that does not reach the one who decides is dangerous everywhere.

## Questions

```yaml
- question: "Why did the Tacoma Narrows Bridge fall in 1940?"
  type: multiple-choice
  options: ["Its deck was too heavy for the cables that held it", "Too many cars stood on the deck in the storm", "A crack inside one steel bar had grown for years", "The wind set its slim deck twisting more and more"]
  answer: 3
  explanation: "The deck was slim and very flexible, and the wind fed its movement. Its weight was not the problem, and the bridge had been closed. The hidden crack belongs to the Silver Bridge of 1967."

- question: "Most major engineering failures are caused by a single, catastrophic mistake."
  type: true-false
  answer: false
  explanation: "Most often several small gaps come together: a weak plan, a change nobody checks, a warning that is not passed on. Each layer of protection has gaps. The accident happens when the gaps line up."

- question: "How did the Hyatt Regency walkway collapse in 1981 change engineering practice?"
  type: short-answer
  answer: "Each long rod was replaced by two shorter ones. That doubled the load on a connection that was already too weak. Nobody worked it out again. Engineers learned to check every change, and every connection, as carefully as the large parts."
  explanation: "114 people died. The report says that the first plan, too, was weaker than the rules asked. A change on a drawing can look small and still double a load. So the builder asks, and the engineer works it out again."
```

## Explainer
On November 7, 1940, a new bridge at Tacoma, Washington, began to twist in a wind of about 42 miles per hour. The wind was strong, but not extreme. All people got off, and then the deck broke.

Engineers had planned for the weight and for the steady push of wind. They had not planned for a slim deck that moves so that the wind feeds the movement. Now models of long bridges are tested in wind tunnels.

Such stories have a pattern: a chain of small gaps.

Here is a worked example, link by link. It is the Hyatt Regency hotel in Kansas City, 1981.

1. The plan had long rods from the roof, through an upper walkway, down to a lower one. The connection was already weaker than the rules asked.
2. During building, each long rod was replaced by two shorter ones.
3. Now the lower walkway hung from the upper one. So the upper connection carried twice the load.
4. Nobody worked out the change again.
5. On July 17 both walkways fell during a dance, and 114 people died.

Where could the chain be cut? At link 1 by a check of the plan. At link 2 by asking before the change. At link 4 by one sheet of working out.

On January 28, 1986, the space shuttle Challenger broke up, and seven astronauts died. A seal did not close in the cold. Engineers had advised against the launch, but the people who decided did not know of it. The message was the gap.

The Silver Bridge fell in 1967, and 46 people died. A hidden crack in one steel bar had grown for about 40 years. Nobody could look inside the joint.

So engineers build layers: a strong design, a second person who checks, inspections and a way to speak up. An accident needs a gap in every layer at once.
