<template>
  <div class="wrapper">
    <main class="main">
      <Header />
      <HeroSection />
      <AboutUs />
      <FeaturesSection />
      <Testimonials />
      <ContactUs />
      <Footer />
    </main>
  </div>
</template>

<script setup>
import Header from "../../components/header/Header.vue";
import HeroSection from "../../components/hero/HeroSection.vue";
import AboutUs from "../../components/about/AboutUs.vue";
import FeaturesSection from "../../components/feature/FeaturesSection.vue";
import Testimonials from "../../components/testimonials/Testimonials.vue";
import ContactUs from "../../components/contact/ContactUs.vue";
import Footer from "../../components/footer/Footer.vue";

import './LandingPage.css'; 
</script>
