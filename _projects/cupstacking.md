---
title: Cup Stacking Robot
tools: [Imitation Learning, ACT, NVIDIA GR00T, Jetson Thor]
image: ../imgs/projects/cupstacking.jpg
description: "Autonomous cup-stacking on a real SO-101 arm — a fine-tuned NVIDIA GR00T 1.5 + ACT policy running on a Jetson Thor at the edge. Built in a weekend at the NVIDIA × Seeed Embodied AI Hackathon."
number: one
order: 1
is_project_page: true
---

# Cup Stacking Robot - Embodied AI Hackathon

## Overview
Everyone is racing to give robots a better *mind*. The harder, less crowded half is the *body* — getting a policy to actually move a real arm and place a real object where it's supposed to go. This is a small, honest look at that problem: over a weekend at the Embodied AI Hackathon (Seeed Studio & NVIDIA, October 2025), a team of four took a public foundation model all the way to a real arm doing a real manipulation task on edge hardware.

Concretely: we fine-tuned NVIDIA's GR00T 1.5 foundation model and an Action Chunking Transformer (ACT) for vision-based cup stacking on the SO-101 arm, and deployed it on a Jetson Thor. It stacked. Sometimes it threw. That gap — between a model that works in a notebook and one that holds up on real hardware in the physical world — is exactly the part of physical AI I care about.

<div style="text-align: center;">
<img src="../imgs/projects/cupstacking/demo.gif" alt="Cup Stacking Demo" width="650"/>
<div style="text-align: center;"><i>Autonomous Cup Stacking in Action</i></div>
</div>

## Project Highlights

### Fine-Tuned Foundational Models
- **NVIDIA GR00T 1.5**: Leveraged NVIDIA's cutting-edge foundational model for robotic manipulation
- **ACT (Action Chunking Transformer)**: Implemented imitation learning policy for precise grasp-transfer-stack sequences
- **Model Deployment**: Optimized for real-time inference on NVIDIA Jetson Thor edge AI platform

### Data Collection & Training
- **Teleoperation Demonstrations**: Collected 80+ high-quality demonstrations of cup stacking sequences
- **Imitation Learning**: Trained a policy to reproduce the grasp-transfer-stack sequence from human teleoperation
- **Sequence Learning**: Mastered multi-step manipulation: detect → grasp → transfer → stack

### Edge AI Deployment
- **Platform**: NVIDIA Jetson Thor — the trained policy ran on the robot's own compute, not a tethered workstation
- **Pipeline**: Orbbec camera → policy → Feetech servos, closed on the SO-101 arm over ROS2 / micro-ROS

## Technical Implementation

The system architecture combines:
- **Robot Platform**: SO-101 robotic arm with 6-DOF manipulation
- **Vision System**: Orbbec camera for object detection and pose estimation
- **Control Framework**: ROS2-based control with micro-ROS integration
- **Motor Control**: Feetech servos with position control

## What Actually Happened

It stacked. Sometimes it threw.

The wall wasn't the model architecture — it was the physical world. **The policy degraded the moment the lighting changed:** train under one set of conditions, move to another, and the vision-grounded policy loses the cup. That fragility — a model that's confident in a notebook and confused by a shifted shadow — is the real gap between a demo and a robot you can trust. Closing that gap is the part of physical AI I care about.

Built over a weekend from 80+ teleoperation demonstrations. No fine-tuned number survives contact with new lighting yet — and that honesty is the point.

## Team & Acknowledgments

**Team Members**: Narendhiran Saravanane, Anirudh Manjesh, Ayan Syed, Josue Tristan

**Hackathon**: Embodied AI Hackathon
**Organizers**: Seeed Studio & NVIDIA
**Date**: October 2025

## Links & Resources

- [Full Project Write-up on Hackster.io](https://www.hackster.io/josue-tristan/robot-cup-stacker-sometimes-thrower-36bd91)
- [GitHub Repository](https://github.com/naren200/mojo)

<div style="text-align: center;">
<iframe src="https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7388394434641571841?collapsed=1" height="542" width="504" frameborder="0" allowfullscreen="" title="Embedded post"></iframe>
</div>

