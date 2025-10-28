<template>
  <header class="header">
    <div class="logo">TicketPro</div>

    <nav class="nav">
      <div>
        <a href="#features" class="page">Features</a>
        <a href="#about" class="page">About</a>
        <a href="#pricing" class="page">Pricing</a>
      </div>

      <div class="ctaGroup">
        <RouterLink to="/login" class="btn btnOutline">Login</RouterLink>
        <RouterLink to="/register" class="btn">Sign Up</RouterLink>
      </div>
    </nav>
  </header>
</template>

<script setup>
import './Header.css'
</script>
