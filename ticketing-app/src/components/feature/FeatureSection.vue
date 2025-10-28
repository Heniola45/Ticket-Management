<template>
  <section class="features">
    <h2>Why Choose TicketPro?</h2>
    <div class="featureGrid">
      <div class="card" v-for="(feature, index) in features" :key="index">
        <component :is="feature.icon" class="icon" />
        <h3>{{ feature.title }}</h3>
        <p>{{ feature.description }}</p>
      </div>
    </div>
  </section>
</template>

<script setup>
import './FeaturesSection.css'
import { FaTicketAlt, FaChartBar, FaUsersCog } from 'vue-icons/fa'

// Feature data array
const features = [
  {
    icon: FaTicketAlt,
    title: 'Smart Ticket Management',
    description: 'Create, track, and update tickets in real time with ease.'
  },
  {
    icon: FaChartBar,
    title: 'Insightful Analytics',
    description: 'Monitor performance trends with intuitive data visualization.'
  },
  {
    icon: FaUsersCog,
    title: 'Team Collaboration',
    description: 'Communicate and coordinate effectively across your team.'
  },
  {
    icon: FaChartBar,
    title: 'Insightful Analytics',
    description: 'Monitor performance trends with intuitive data visualization.'
  },
  {
    icon: FaUsersCog,
    title: 'Team Collaboration',
    description: 'Communicate and coordinate effectively across your team.'
  },
  {
    icon: FaTicketAlt,
    title: 'Smart Ticket Management',
    description: 'Create, track, and update tickets in real time with ease.'
  }
]
</script>
