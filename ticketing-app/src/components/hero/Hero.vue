<template>
  <section class="hero">
    <div class="heroContent">
      <h1>Streamline Your Ticketing Today</h1>
      <p>
        Simplify your workflow with an all-in-one ticket management platform.
        Track, assign, and resolve tasks effortlessly.
      </p>
      <div class="ctaGroup">
        <RouterLink to="/register" class="btn btnOutline">Request a Demo</RouterLink>
        <RouterLink to="/register" class="btn">Get Started</RouterLink>
      </div>
    </div>

    <div class="circle"></div>

    <svg
      class="wave"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1440 320"
    >
      <path
        fill="var(--svg-accent)"
        fill-opacity="1"
        d="M0,64L48,96C96,128,192,192,288,213.3C384,235,480,213,576,213.3C672,213,768,235,864,245.3C960,256,1056,256,1152,245.3C1248,235,1344,213,1392,202.7L1440,192L1440,320L0,320Z"
      ></path>
    </svg>
  </section>
</template>

<script setup>
import './HeroSection.css'
</script>
