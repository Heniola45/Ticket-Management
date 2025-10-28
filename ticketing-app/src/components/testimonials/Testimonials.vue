<template>
  <section class="testimonials">
    <h2>What Our Users Say</h2>

    <div class="testimonialList">
      <div
        v-for="(r, i) in reviews"
        :key="i"
        class="testimonialCard"
      >
        <p class="feedback">“{{ r.feedback }}”</p>
        <div class="reviewer">
          <strong>{{ r.name }}</strong>
          <span>{{ r.role }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import './Testimonials.css'

const reviews = [
  {
    name: "Sarah Johnson",
    role: "Support Lead, TechEase",
    feedback:
      "TicketPro made it easy to manage our team’s workload — intuitive interface and great analytics!",
  },
  {
    name: "Daniel Smith",
    role: "Customer Success, CloudFix",
    feedback:
      "We reduced response time by 40%. The dashboard keeps everyone aligned and informed.",
  },
  {
    name: "Lisa Brown",
    role: "Operations, BrightDesk",
    feedback:
      "The smooth user experience and minimal learning curve really impressed our staff.",
  },
]
</script>
