---
id: aerial-robotics-uav
title: Aerial Robotics and Unmanned Aerial Vehicles
domain: engineering
course: robotics-and-autonomous-systems
prerequisites:
- id: motion-planning-algorithms
  type: soft
builds-toward: []
tags:
- uav
- quadrotor
- aerial-robotics
- flight-control
- trajectory-planning
- autonomous-flight
stage: advanced
status: validated
---

# Aerial Robotics and Unmanned Aerial Vehicles

## Core Idea
Aerial robots (UAVs, drones) add an extra dimension (altitude) to motion planning and control, requiring active stabilization to counteract gravity, aerodynamic effects, and wind. Multirotor drones (quadrotors, hexacopters) are underactuated: they have 6 degrees of freedom (position x,y,z and orientation roll,pitch,yaw) but only 4 control inputs (individual rotor speeds), requiring coordinated control of multiple motors to achieve desired motions. The standard control architecture uses cascaded loops: inner attitude controller stabilizes roll and pitch (keeping the drone level), middle controller commands velocity and yaw, outer position controller generates velocity commands toward goals. Trajectory planning for aerial robots must account for actuation limits (maximum tilt angles, acceleration bounds) and aerodynamic constraints (hover power, forward speed limits). Applications include aerial photography, environmental monitoring, search-and-rescue, infrastructure inspection, and autonomous air mobility. Key challenges include weight constraints limiting onboard computing, power consumption limiting flight time to 15-45 minutes, GPS unavailability indoors, and collision avoidance in dynamic airspace.

## How It's Best Learned
Start with a planar quadrotor: one body angle θ and one total thrust T. Holding altitude needs T·cos θ = mg, and the sideways part gives a = g·tan θ, so a 30° tilt yields about 5.7 m/s² while total thrust must rise about 15%. Then tune a simulated cascade from the inside out: attitude loop first, then velocity, then position.

## Common Misconceptions
- A quadrotor can slide sideways while staying level, the way a car changes lanes. (All four rotors push along the body's vertical axis, so to get a horizontal force the vehicle must tilt. This coupling of position and attitude follows from having four inputs for six degrees of freedom.)
- Tilting to fly forward costs no extra thrust. (Once the body tilts, only the vertical component of thrust holds the drone up, so total thrust must increase to keep altitude; at a 30° tilt it is about 15% more. Thrust margin is what limits the maximum tilt.)
- The outer position loop can be tuned as fast as the inner attitude loop. (A cascade works when each inner loop settles much faster than the loop wrapped around it; if the outer loop demands changes faster than the attitude loop can deliver, the vehicle can oscillate or go unstable.)
- A quadrotor turns left or right (yaws) by tilting. (Yaw comes from rotor drag torques: neighboring rotors spin in opposite directions, so speeding up one diagonal pair and slowing the other turns the body while total thrust can stay the same.)

## Questions

```yaml
- question: "A quadrotor drone has 4 rotors producing thrust T1, T2, T3, T4 (measured in Newtons). The drone has mass m. To hover, the sum of thrusts must equal weight: T1 + T2 + T3 + T4 = m*g. Now the drone needs to accelerate forward (positive x direction). Which rotor thrust configuration achieves this?"
  type: multiple-choice
  options:
    - "Increase all rotor thrusts equally to increase weight"
    - "Increase rear rotors, decrease front rotors. This pitches the nose down so the drone tilts forward; with total thrust raised so its vertical component still equals weight, the horizontal component pushes forward"
    - "Increase front rotors, decrease rear rotors so the drone tilts forward"
    - "Increase front rotors only; rear rotors stay constant"
  answer: 1
  explanation: "Speeding up the rear rotors and slowing the front rotors creates a pitching moment that lowers the nose and tilts the total thrust vector forward. With total thrust raised slightly, its vertical component still balances weight while its horizontal component accelerates the drone forward. Raising the front rotors does the opposite: it lifts the nose and tilts the thrust backward. Raising all rotors equally only makes a level drone climb, because its thrust still points straight up."
```

## Explainer

Aerial robots add a compelling dimension to robotics: flying through three-dimensional space without relying on fixed structures or ground contact. This opens applications (aerial photography, infrastructure inspection, environmental monitoring, search-and-rescue) impossible for ground robots. But aerial flight introduces challenges absent in ground robotics: active stabilization against gravity, aerodynamic effects, power consumption limits, and the continuous risk of crashes.

**Quadrotor Fundamentals:** The most common aerial platform is the quadrotor (or quadcopter): four motors arranged symmetrically with propellers that push air downward. Each rotor produces thrust proportional to the square of blade speed. The four rotor speeds are independently controllable, providing 4 control inputs. The drone has 6 degrees of freedom (position x,y,z and orientation roll,pitch,yaw), making it **underactuated** — fewer control inputs than DOF. This seemingly limiting, but it's a feature: the drone cannot independently control position and orientation; they're coupled through dynamics.

To move forward, the drone doesn't push with a forward thruster — it tilts forward and relies on gravity and upward thrust to accelerate. Tilting forward requires increasing rear rotor speed and decreasing front rotor speed. The resulting forces are: a pitch moment (pitching the nose down), then net upward thrust (supporting weight, reduced by the tilt unless total thrust rises) and net forward force (the horizontal component of the tilted total thrust). Controlling a quadrotor requires carefully coordinating all four rotor speeds to achieve desired position and attitude.

**Cascaded Control Architecture:** Manually commanding rotor speeds would be overwhelming. Instead, control is hierarchical:

**Level 1 (Attitude Control, ~200 Hz):** The innermost loop stabilizes roll and pitch (keeping the drone level) using gyroscope feedback. If the drone tilts due to wind or perturbation, the controller commands increased thrust on the low side and decreased thrust on the high side to level it. Roll and pitch dynamics are relatively fast (~100 Hz) and unstable without control. This loop must run fast and responsively.

**Level 2 (Velocity Control, ~20-50 Hz):** Given desired velocity (vx, vy, vz), this controller generates desired roll and pitch angles and vertical acceleration, sending them to the attitude controller. If the drone should move forward at 2 m/s but is moving forward at 1 m/s, it commands a tilt angle that produces the required forward acceleration.

**Level 3 (Position/Trajectory Control, ~5-20 Hz):** Given a goal position or trajectory, this controller generates velocity commands. It measures current position (from sensors like GPS, optical flow, SLAM) and computes velocity commands that reduce position error.

The advantage of this hierarchy: each level operates at an appropriate timescale and abstracts complexity. The attitude controller doesn't worry about position; it focuses on stabilization. The position controller assumes velocity commands are executed (relying on the velocity and attitude controllers). This decomposition is necessary because attitude dynamics are unstable and fast; position dynamics are stable but slow. You can't control both independently — they must be coordinated.

**Power and Flight Time:** A quadrotor hovers by producing upward thrust equal to its weight. The power required is P = T*w = m*g*w, where w is the induced velocity through the rotor disk (related to disk loading). Heavier drones require more power; typical quadrotors can hover for 15-45 minutes on a battery. This is a severe constraint for many applications. Adding payload reduces hover time proportionally. Thrust-to-weight ratio (T/m) is critical: a typical drone has T/m ≈ 2-3, allowing fast acceleration and maneuvering. Heavily loaded drones have T/m ≈ 1, barely hovering, no maneuver margin. Wind is also problematic: a 10 m/s wind gust can push a lightweight drone meters off course. GPS-denied indoor flight requires onboard cameras and vision-based control (optical flow, SLAM) to estimate position without external signals.

**Trajectory Planning and Constraints:** Motion planning for aerial robots must account for underactuation. The drone cannot accelerate horizontally without tilting; it cannot tilt arbitrarily (max tilt angle ~45-60°); it cannot accelerate infinitely (motors saturate). Trajectory planning generates dynamically-feasible paths respecting these limits. A simple approach: compute position and velocity references at each time step such that desired acceleration doesn't require tilt exceeding limits. For aggressive maneuvers (racing drones), more sophisticated optimization (minimum-time trajectories subject to dynamics constraints) is used.

**Modern Applications and Advances:** Quadrotors are ubiquitous: consumer drones (DJI, Parrot), delivery drones (Amazon Prime Air, Wing), autonomous air taxis. Recent advances include: (1) Visual inertial odometry (VIO): fusing camera images with IMU to estimate position without GPS, enabling consistent autonomous flight indoors; (2) Obstacle avoidance: onboard lidar or stereo cameras detecting and avoiding obstacles in real-time; (3) Swarming: multiple drones coordinating via local communication and decentralized control; (4) Hybrid designs: combining fixed-wing (efficient forward flight) with multirotor (hover) capabilities. The challenge remains power: a commercial quadrotor's 30-minute flight time is too short for many applications (wind power inspection, agricultural spraying). Battery density hasn't improved proportionally to motor efficiency, so long-endurance flight is a bottleneck. Solar, tethered, and longer-range fixed-wing designs address this but trade maneuverability for endurance.

