<template>
  <aside class="sidebar">
    <h2 class="logo">TicketPro</h2>

    <nav class="nav">
      <button class="navItem" @click="goTo('/dashboard')">
        <MdDashboard class="icon" />
        Dashboard
      </button>

      <button class="navItem" @click="goTo('/tickets')">
        <MdConfirmationNumber class="icon" />
        Tickets
      </button>

      <button class="navItem" @click="goTo('/reports')">
        <MdAssessment class="icon" />
        Reports
      </button>

      <button class="navItem" @click="goTo('/settings')">
        <MdSettings class="icon" />
        Settings
      </button>
    </nav>

    <button @click="handleLogout" class="logoutButton">
      <MdLogout class="icon" />
      Logout
    </button>
  </aside>
</template>

<script setup>
import './SideBar.css'
import { useRouter } from 'vue-router'
import { logout } from '../services/AuthService'

// ✅ Import icons from the Material Design Icons package
import {
  MdDashboard,
  MdConfirmationNumber,
  MdAssessment,
  MdSettings,
  MdLogout,
} from 'vue-material-design-icons' // You’ll install this package

const router = useRouter()

function goTo(path) {
  router.push(path)
}

function handleLogout() {
  logout()
  router.push('/login')
}
</script>
