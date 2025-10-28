<template>
  <div class="container">
    <div class="header">
      <h1 class="logo">TICKY</h1>
    </div>

    <div class="content">
      <div class="formSection">
        <div class="tabs">
          <button class="activeTab">Log in</button>
          <button @click="router.push('/register')">Sign up</button>
        </div>

        <h2 class="loginText">Log in to your account</h2>

        <form @submit.prevent="handleSubmit" class="form">
          <div class="inputGroup">
            <label>Email</label>
            <input v-model="form.email" type="email" placeholder="Enter your email" required />
          </div>

          <div class="inputGroup">
            <label>Password</label>
            <input v-model="form.password" type="password" placeholder="Enter your password" required />
          </div>

          <p v-if="error" class="error">{{ error }}</p>

          <button type="submit" class="loginButton" :disabled="loading">
            {{ loading ? 'Signing in...' : 'Log In' }}
          </button>
        </form>
      </div>

      <div class="imageSection">
        <h2>TICKET MANAGEMENT</h2>
        <p>Streamline your support workflow with our efficient ticket management system!</p>
        <img :src="ticketIllustration" alt="Ticket Management Illustration" class="illustration" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import ticketIllustration from '../../assets/ticket-illustration.svg';
import './Auth.css';

const router = useRouter();

const form = ref({ email: '', password: '' });
const error = ref('');
const loading = ref(false);

// Login function (localStorage-based)
const handleSubmit = () => {
  error.value = '';
  loading.value = true;

  setTimeout(() => {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.email === form.value.email && u.password === form.value.password);

    if (user) {
      localStorage.setItem('currentUser', JSON.stringify(user));
      router.push('/dashboard');
    } else {
      error.value = 'Invalid email or password';
    }
    loading.value = false;
  }, 500); // simulate async request
};
</script>
