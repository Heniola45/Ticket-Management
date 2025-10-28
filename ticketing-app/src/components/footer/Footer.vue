<template>
  <footer class="footer">
    <div class="brand">
      <div class="logo">TicketPro</div>
      <p class="para">
        Handle support requests effortlessly from creating tickets to tracking
        resolutions. Handle support requests effortlessly from creating tickets
        to tracking resolutions.
      </p>
    </div>

    <nav class="navC" v-for="n in 4" :key="n">
      <div class="nav">
        <a href="#features" class="page">Features</a>
        <a href="#about" class="page">About</a>
        <a href="#pricing" class="page">Pricing</a>
      </div>
    </nav>
  </footer>
</template>

<script setup>
import './Footer.css'
</script>
