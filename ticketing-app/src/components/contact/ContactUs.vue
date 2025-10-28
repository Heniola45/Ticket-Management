<template>
  <section class="contact" id="contact">
    <div class="contactContainer">
      <div>
        <h2>Contact Us</h2>
        <p>Have questions or feedback? We’d love to hear from you.</p>
      </div>

      <div v-if="!submitted">
        <form class="contactForm" @submit.prevent="handleSubmit">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            v-model="form.name"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            v-model="form.email"
            required
          />
          <textarea
            name="message"
            rows="4"
            placeholder="Your Message"
            v-model="form.message"
            required
          ></textarea>
          <button type="submit">Send Message</button>
        </form>
      </div>

      <p v-else class="thankYou">
        🎉 Thank you! We’ll get back to you soon.
      </p>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import './ContactUs.css'

const form = ref({
  name: '',
  email: '',
  message: ''
})
const submitted = ref(false)

function handleSubmit() {
  if (form.value.name && form.value.email && form.value.message) {
    submitted.value = true
    form.value = { name: '', email: '', message: '' }
  }
}
</script>
