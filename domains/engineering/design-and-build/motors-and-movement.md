---
id: motors-and-movement
title: Motors and Movement
domain: engineering
course: design-and-build
prerequisites:
- id: building-a-simple-circuit
  type: hard
- id: gears-and-wheels
  type: soft
- id: led-circuits
  type: soft
builds-toward:
- sensors-basics
- technology-in-everyday-life
- charge-and-current-flow
tags:
- motors
- circuits
- movement
- engineering
stage: concrete-operations
status: validated
---
# Motors and Movement

## Core Idea
An electric motor converts electrical energy into motion — it spins when current flows through it. Motors are inside fans, washing machines, electric toothbrushes, toy cars, and drones. In an engineering project, a motor turns a circuit from something that just lights up into something that moves. Engineers connect motors to wheels, gears, propellers, and other mechanisms to create useful motion. The direction a motor spins can be reversed by flipping the battery connections, and the speed can be changed by adjusting the voltage or adding gears.

## How It's Best Learned
Use only a new plain zinc-carbon AA or AAA battery (1.5 volts) in a holder, never button, lithium, rechargeable, 9 volt or car batteries, and never an outlet. A grown-up is beside the learner, builds the circuit and puts the battery in last. Use one small toy motor made for 1.5 volts, connected for a few seconds at a time; a motor that is held still gets hot, so the grown-up takes the battery out. Never connect a wire from one battery end to the other. A flag of paper tape on the shaft shows the spin. Use no propeller, because it cuts and can fly off, and keep fingers, hair and face away, with hair tied back. If a wire, the motor or the battery gets warm, the learner lets go and steps back. To reverse the spin, the grown-up takes the battery out, swaps the two wires and puts the battery back in, and the motor turns the other way. The learner predicts, looks and draws, then designs a car on paper and builds its body and wheels from cardboard; the grown-up adds the motor and battery holder. For the gears topic, turn a hand egg beater or toy gears by hand and compare speeds.

## Common Misconceptions
- Motors only spin — they cannot create other types of motion. (Motors provide rotation, but engineers convert that rotation into other motions using gears, cranks, cams, and linkages. A windshield wiper's back-and-forth motion starts as motor rotation.)
- All motors are the same. (Motors vary enormously in size, power, speed, and type. A watch motor is tiny and precise. A car engine motor is powerful and heavy. Choosing the right motor is an engineering decision.)
- Motors spin at one fixed speed. (Motor speed depends on the voltage supplied and the load on the motor. Engineers use gears, controllers, and variable power supplies to adjust speed for different applications.)

## Questions

```yaml
- question: "What does an electric motor do?"
  type: multiple-choice
  options: ["It stores electricity for later use", "It converts electrical energy into rotational motion", "It converts motion into electricity", "It makes electricity flow faster"]
  answer: 1
  explanation: "A motor converts electrical energy into mechanical motion — specifically, rotation (spinning). This spinning motion can then be transferred to wheels, gears, propellers, or other mechanisms to create useful movement. The device that does the opposite — converting motion into electricity — is called a generator."

- question: "You can reverse the direction a motor spins by switching the positive and negative battery connections."
  type: true-false
  answer: true
  explanation: "Reversing the polarity (swapping which wire connects to positive and which connects to negative) reverses the direction of the magnetic field inside the motor, which reverses the spin direction. This is how many toys and devices control forward and backward motion."

- question: "A motor spins very fast but does not have much pushing force. How could an engineer make it push harder while accepting slower speed?"
  type: short-answer
  answer: "Attach a small gear to the motor shaft and have it drive a larger gear. The larger gear will turn slower but with more force (torque). This is the same gear ratio trade-off used in bicycles — trading speed for power."
  explanation: "This connects motors to the gears topic. A motor's raw output is usually high-speed, low-force. For tasks like turning wheels on a toy car or lifting something, engineers use gear reduction to convert that high speed into the slower, more powerful rotation they need. Almost every motor in a real product has a gearbox attached to it."
```

## Explainer
So far, your circuits have been static — they light up, but they do not move. A **motor** changes everything. When a grown-up connects a small 1.5 volt motor to one AA battery in a holder, the shaft spins. That spinning shaft is the starting point for every electric-powered moving device: fans, cars, drones, washing machines, robots, and electric toothbrushes.

A motor converts **electrical energy into rotational motion**. Inside the motor, electric current creates a magnetic field that pushes against permanent magnets, causing the central shaft to spin. The details of how this works involve electromagnets and magnetic forces, which you may study later. For now, the engineering takeaway is simple: **current in, spinning out**.

The first thing to try with a motor is **reversing the battery connections**. A grown-up takes the battery out, swaps the two wires, and puts the battery back in. The motor spins in the opposite direction. This is how many devices control forward and backward motion — a toy car reverses by reversing the current to its motor. This simple trick gives you control over direction.

The second important concept is that a motor's raw spin is usually **fast but weak**. A small hobby motor might spin at thousands of revolutions per minute, but it cannot push very hard. For most engineering tasks, you need slower rotation with more force. This is where **gears** come in. A small gear on the motor shaft turns a larger gear. The large gear turns slower but pushes harder — the same speed-for-force trade-off you learned about with gears. Almost every real motor in a product — from power drills to electric cars — has a **gearbox** that adjusts the motor's speed and force to match the task.

Now the engineering challenge becomes interesting: **build something that moves**. A simple car needs a motor connected to wheels (through gears or directly), a battery in a holder for power (the grown-up puts it in), a switch for control, and a frame to hold everything together. A shop-bought fan has a motor with blades on the shaft, behind a guard; do not build one, because loose blades cut and fly off. A vibrating phone alert is just a motor with an unbalanced weight on the shaft. Each application uses the same basic motor but connects it to different mechanisms to produce different kinds of useful motion. The engineering skill is in the connection — figuring out how to transfer the motor's rotation into the specific movement your design needs.
