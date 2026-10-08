---
title: Disaster-Response Robot
tools: [Gripper/Arm, 3D Design, Path Planning, embedded C]
image: ../imgs/projects/cob-homeImage.webp
description: "An autonomous rover that retrieves and delivers materials across a simulated disaster site — built end-to-end: servo gripper, L-shaped arm, embedded-C path planning. Took it to National Finalist, 4th of 1,051 teams, at IIT Bombay's e-Yantra."
number: three
order: 3
is_project_page: true

---


# eYantra Robotics Competition

*Theme - Construct-O-Bot Objective*: This theme simulates a disaster site, where robots retrieve construction materials and navigate complex paths to deliver them for reconstruction. Success requires efficient delivery to multiple sites, including diverse terrains. <u>The winning team completes the task swiftly with minimal penalties</u>.

<img src="../imgs/projects/cob-Arena.png" alt="drawing" width="250"/>


## Outcomes
1) **National Finalists - IIT Bombay based Competition**: My team consisted of <a href="https://www.linkedin.com/in/neeraj-kumar-gond-543092170/">Neeraj Gond</a>, <a href="https://www.linkedin.com/in/nikhil-anand-3164b818b/">Nikhil Anand</a>, <a href="https://naren200.github.io/">Narendhiran Saravanane</a>, and <a href="https://www.linkedin.com/in/neeraj-goyal-85067014b/">Neeraj Goyal</a>. Led by Narendhiran, our team won the competition completeling the track in minimum time with no penalities! [Click here to explore further](../pdfs/eyrc_certificate.pdf) & View my presentation to the Panel Members, Academic Experts, and Industry Leads [here](https://www.youtube.com/live/NCbEUZE8Mh8?si=cSnDjut960LlgZRw&t=5812)

2) **Industry 4.0 I-4AM Conference - Indian Institute of Science, Banglore**: Simulated Operations of the robot under medical environments and and presented an implemented case study for swift transporation and sanitation management. View my Presenter Certificate [here](../pdfs/i4amcertificate.jpg) & View my Conference Publication [here](../pdfs/ID50_Full_Paper.pdf).



----


## Demo
**Robot Real Life Design: Projections**

<img src="../imgs/projects/cob-robotAllsideView.png" alt="drawing" width="350"/>

#### Vrep Robotic Simulator

<div style="text-align: center;">
    <iframe width="560" height="315" src="https://www.youtube.com/embed/UqZlvbHdpMs?si=1xlNS-8Qw6fTCUFS" title="YouTube video player" frameborder="0" allow="accelerometer;  autoplay=0;  clipboard-write;encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
</div>

#### Real Life Simulations

<iframe width="860" height="515" src="https://www.youtube.com/embed/w3wBqJ6DisA?si=7jdh7NidJmqMFRql" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay=0;  clipboard-write;encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>



# Retrofitting challenges:

1. **Gripper Misorientation:** Fast robot movements caused gripper misorientation during material pickup, hindering simulation accuracy. The solution involved increasing gripper contact surface (Fig. 4 & 6).

2. **Height Discrepancy:** The robot's 15cm height had to pick up material from a 3cm elevation. An L-shaped arm with servos for arm and gripper was implemented for cost-effectiveness (Fig. 5).
<img src="../imgs/projects/cob-RoboticArm.png" alt="drawing" width="850"/>

3. **Sensor Data Optimization:** LCD displays introduced lag during sensor calibration. Eliminating the LCD and using Tera-Term for serial communication resolved this issue

<br>

<div style="text-align: center;">
    <i>Wanna know more about this project? Blogged all tasks <a href="/blog/eyantracompetition">here</a></i>
</div>

<br>