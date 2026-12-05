---
id: human-robot-interaction
title: Human-Robot Interaction and Collaborative Robots
domain: engineering
course: robotics-and-autonomous-systems
prerequisites:
- id: behavior-based-robotics
  type: soft
builds-toward: []
tags:
- human-robot-collaboration
- safety
- force-control
- user-interface
- human-factors
stage: advanced
status: validated
---

# Human-Robot Interaction and Collaborative Robots

## Core Idea
Collaborative robots (cobots) work alongside humans in shared workspaces, requiring fundamentally different safety, control, and interface design than traditional industrial robots that are isolated behind fences. Safety in HRI is ensured through force/torque limits (robots stop if forces exceed thresholds to prevent injury), compliant motion control (forces are bounded), quick emergency stop systems, and speed/power limits. Beyond safety, effective HRI requires intuitive interfaces (demonstrative learning, gesture recognition, natural language commands), understanding human intent (learning from human corrections), and predicting human actions to avoid collisions. HRI is an interdisciplinary field spanning robotics, ergonomics, cognitive science, and HCI. Applications include manufacturing (assembly, inspection), healthcare (surgery assistance, rehabilitation), and domestic service (care robots, household assistants). The challenge is building robots that are safe, predictable, and easy for non-experts to operate and supervise.

## How It's Best Learned
Start with energy rather than force. An arm with 10 kg of effective moving mass at 1 m/s carries ½mv² = 5 J; at 0.25 m/s it carries about 0.31 J, sixteen times less, and that energy is still there when contact is detected. Then sort sample tasks into the four collaborative modes (safety-rated monitored stop, hand guiding, speed and separation monitoring, power and force limiting) and name the sensing each needs.

## Common Misconceptions
- A cobot is safe by design, so any task done with one is safe. (Safety belongs to the whole application: a sharp tool, a heavy payload or a pinch point against a fixture can make a cobot cell dangerous, so each installation needs its own risk assessment.)
- If the robot cuts power the moment contact force passes a limit, the person cannot be hurt. (The arm keeps moving briefly after detection because of its momentum and braking time, so speed limits matter as much as the force threshold.)
- Collaborative robots are just slower industrial robots. (They differ in hardware and control: lighter arms, torque, force or motor-current sensing to detect contact, compliant control, and interfaces such as hand guiding meant for people who are not robot programmers.)

## Questions

```yaml
- question: "A collaborative robot arm works alongside a human assembling electronics. To prevent injury if the robot hits the human, the designers implement a force limit: if the robot applies force > F_max = 80 N to any contact, motors instantly cut power. Is this sufficient for safe human-robot collaboration?"
  type: multiple-choice
  options:
    - "Yes, 80 N is enough to stop the robot before significant injury"
    - "No, because the robot has momentum and cutting power doesn't stop it instantly; it will coast and apply additional force before decelerating"
    - "Yes, if the force limit is combined with slow speeds (< 0.5 m/s)"
    - "No, because 80 N is arbitrary and different body parts have different injury thresholds"
  answer: 1
  explanation: "A force threshold only reacts after contact has begun. When power is cut, the arm still carries momentum and needs time to brake, so it keeps moving and the contact force can climb past 80 N before it stops. That is why force limits are paired with speed limits and light, compliant arms rather than used alone. Permitted forces do differ by body region, but that does not fix this overshoot, and the 'Yes' options treat a threshold or a speed cap as settling safety without a risk assessment."
```

## Explainer

For decades, industrial robots operated in cages, separated from human workers by fences and interlocks. Robots were fast, powerful, and dangerous — a collision could break bones or cause crush injuries. Humans entered only when the robot was safely parked and locked. But this model doesn't scale to factories with space constraints, flexible manufacturing, and tasks requiring human judgment and dexterity alongside robotic precision. Collaborative robots (cobots) promise to change this: robots working alongside humans, sharing workspaces, and collaborating on tasks.

**Safety as a Core Design Principle:** Collaborative robots cannot achieve safety through physical separation — the whole point is shared workspaces. Safety must be built into the robot's interaction with humans. ISO/TS 15066 and related standards specify maximum force and pressure limits for each body region and type of contact, with lower limits for sensitive regions such as the face. For quasi-static (clamping) contact with the hands and fingers, the force limit is 140 N. These limits are determined from biomechanics studies of human injury thresholds. Exceeding them can cause bruising, fractures, or severe trauma. Cobots are designed mechanically and controlled to respect these limits.

**Mechanical Compliance:** Cobots use lighter materials, smaller actuators, and flexible joints compared to traditional industrial robots. Some designs include series elastic actuators (SEA): a spring between the motor and the end-effector allows force measurement and compliance. Others use purely software compliance via impedance control. The goal is that a cobot "feels soft" when touched — it yields, not rigidly resists.

**Control Strategies for Safety:** Force-limiting control is central. The robot monitors forces and torques at the end-effector and joints. If forces exceed safe limits, power is cut or reduced immediately. The reaction is fast (millisecond-scale) but not instantaneous — momentum carries the robot forward briefly. To prevent injury, safe cobots also limit speed in collaborative zones. A robot moving at 0.2 m/s has much less momentum than one moving at 2 m/s; limiting speed reduces injury risk. Modern cobots often operate in collaborative zones at 0.25-0.5 m/s, much slower than traditional robots (1-2 m/s) but sufficient for many assembly tasks.

**Impedance Control for Collaboration:** Cobots often use impedance control: the robot behaves like a virtual spring with controlled stiffness. The robot has a desired trajectory (from a learned task or programmed path), but if forces develop (e.g., a human pushes the robot's arm), the robot yields according to compliance laws. This makes the cobot "feel" responsive to human interaction — if a human guides the cobot's arm, it follows naturally. If a part resists insertion, the robot's force feedback causes it to adjust position or reduce pushing force. Impedance control is why cobots are sometimes called compliant — they don't rigidly push through resistance; they adapt.

**Intent Prediction and Situation Awareness:** Cobots can improve safety and efficiency by predicting human intent. If the robot knows the human will reach toward location A, it can move out of the way or prepare to assist. Intent prediction uses human gaze direction, hand position, activity recognition (what task is being performed), and learned patterns of human behavior. However, predictions are imperfect. Conservative safety design responds to prediction uncertainty by assuming the worst: if the robot doesn't confidently predict the human's action, it assumes the human might reach toward the robot and moves away. This causes over-reactivity but prevents collisions.

**Design Principles for HRI Safety:**
1. **Accessibility of emergency stops**: Red buttons, clearly visible, reachable from any position
2. **Operational modes**: Clear distinction between teach/demo mode (robot moves slowly) and run mode (faster but still limited), with mode indication
3. **Predictability**: Robots move in anticipated directions, accelerate/decelerate smoothly (no jerky motion)
4. **Communication**: LED indicators show robot status; sounds signal robot motion
5. **Speed limits**: Velocity capped in collaborative zones; faster speeds only in human-free areas
6. **Force limits**: Active monitoring and control ensure interaction forces stay safe

**Applications and Limitations:** Cobots excel at assembly, inspection, loading/unloading, and collaborative tasks. They're increasingly used in healthcare (surgery assistance where the cobot constrains motion to safe bounds) and manufacturing. But they're slower than traditional robots and less powerful, limiting applications requiring high speed or force. A car assembly line with multiple fast-moving tasks may be impractical for cobots. A small electronics assembly line with flexible routing and quality inspection is ideal.

**The Future:** As cobots become more dexterous and intelligent (better sensing, learning), collaborative applications will expand. Autonomous cobots that understand context (which part goes where, what the human needs next) and communicate (via gestures, AR, natural language) will blur the line between tool and teammate. But the safety-first design philosophy — force limits, compliance, predictability — will remain central.

