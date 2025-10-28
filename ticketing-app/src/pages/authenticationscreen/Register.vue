<template>
  <div class="container">
    <div class="header">
      <h1 class="logo">TICKY</h1>
    </div>

    <div class="content">
      <div class="formSection">
        <div class="tabs">
          <button @click="router.push('/login')">Log in</button>
          <button class="activeTab">Sign up</button>
        </div>

        <form @submit.prevent="handleSubmit" class="form">
          <div class="inputRow">
            <div class="inputGroup">
              <label>Email</label>
              <input v-model="form.email" type="email" placeholder="Email" required />
            </div>
            <div class="inputGroup">
              <label>Username</label>
              <input v-model="form.username" placeholder="Username" required />
            </div>
          </div>

          <div class="inputGroup">
            <label>Password</label>
            <input v-model="form.password" type="password" placeholder="Password" required />
          </div>

          <div class="inputGroup">
            <label>Confirm Password</label>
            <input v-model="form.confirmpassword" type="password" placeholder="Confirm Password" required />
          </div>

          <p v-if="error" class="error">{{ error }}</p>

          <button type="submit" class="loginButton">Sign Up</button>
        </form>
      </div>

      <div class="imageSection">
        <h2>WELCOME</h2>
        <p>Create your TICKY account to manage tickets efficiently.</p>
        <img :src="ticketIllustration" alt="Ticket Illustration" class="illustration" />
      </div>
    </div>

    <!-- Success Modal -->
    <div v-if="success" class="modalOverlay" role="dialog" aria-modal="true">
      <div class="modalBox">
        <button class="modalClose" @click="success = false">×</button>
        <h3>Registration successful</h3>
        <p>You have successfully signed up. Please log in to continue.</p>
        <button class="loginButton" @click="router.push('/login')">Go to Login</button>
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

const form = ref({
  email: '',
  username: '',
  password: '',
  confirmpassword: '',
});

const error = ref('');
const success = ref(false);

const handleSubmit = () => {
  error.value = '';

  if (form.value.password !== form.value.confirmpassword) {
    error.value = 'Passwords do not match';
    return;
  }

  const users = JSON.parse(localStorage.getItem('users')) || [];

  if (users.some(u => u.email === form.value.email)) {
    error.value = 'Email already exists';
    return;
  }

  const newUser = {
    id: Date.now(),
    email: form.value.email,
    username: form.value.username,
    password: form.value.password,
  };

  users.push(newUser);
  localStorage.setItem('users', JSON.stringify(users));

  // Show success modal
  success.value = true;

  // Clear password fields
  form.value.password = '';
  form.value.confirmpassword = '';
};
</script>
