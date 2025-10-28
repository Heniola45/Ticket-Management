<template>
  <section id="about" class="about">
    <div class="aboutContent">
      <h2>About Us</h2>
      <p>
        TicketPro helps teams handle support requests effortlessly from
        creating tickets to tracking resolutions. Designed for simplicity and
        speed, our platform streamlines customer communication, improves
        collaboration, and keeps your workflow organized. Designed for
        simplicity and speed, our platform streamlines customer communication,
        improves collaboration, and keeps your workflow organized.
      </p>
      <RouterLink to="/about" class="btn">See More</RouterLink>
    </div>

    <div class="aboutBoxes">
      <img
        :src="about"
        alt="Team Collaboration"
        class="aboutImage"
      />
    </div>
  </section>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import about from '../../assets/about.jpg'
import './AboutUs.css'
</script>
