<template>
  <div class="dashboard">
    <SideBar />

    <main class="main">
      <header class="topbar">
        <h1>Welcome, {{ user?.name || 'User' }} 👋</h1>
        <input type="search" placeholder="Search tickets..." class="search" />
      </header>

      <section class="stats">
        <div class="card primary">
          <h3>Total Tickets</h3>
          <p>{{ totalTickets }}</p>
        </div>
        <div class="card open">
          <h3>Open</h3>
          <p>{{ openTickets }}</p>
        </div>
        <div class="card inProgress">
          <h3>In Progress</h3>
          <p>{{ inProgressTickets }}</p>
        </div>
        <div class="card closed">
          <h3>Closed</h3>
          <p>{{ closedTickets }}</p>
        </div>
      </section>

      <section class="recent">
        <h2>Recent Tickets</h2>
        <table class="table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Status</th>
              <th>Priority</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="ticket in recentTickets" :key="ticket.id">
              <td>{{ ticket.title }}</td>
              <td>
                <span :class="['status', ticket.status]">
                  {{ ticket.status.replace('_', ' ') }}
                </span>
              </td>
              <td>{{ ticket.priority || 'Normal' }}</td>
              <td>{{ formatDate(ticket.createdAt) }}</td>
            </tr>
            <tr v-if="tickets.length === 0">
              <td colspan="4" class="empty">No tickets yet.</td>
            </tr>
          </tbody>
        </table>
      </section>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import { useRouter } from 'vue-router';
import SideBar from '../../components/SideBar.vue';
import { tickets as ticketsRef } from '../../services/ticketService';
import { getCurrentUser } from '../../services/AuthService';
import './Dashboard.css';

const tickets = ticketsRef; // reactive tickets from service
const user = ref(null);
const router = useRouter();

onMounted(() => {
  const current = getCurrentUser();
  if (!current) {
    router.push('/login');
    return;
  }
  user.value = current;
});

const totalTickets = computed(() => tickets.value.length);
const openTickets = computed(() => tickets.value.filter(t => t.status === 'open').length);
const inProgressTickets = computed(() => tickets.value.filter(t => t.status === 'in_progress').length);
const closedTickets = computed(() => tickets.value.filter(t => t.status === 'closed').length);
const recentTickets = computed(() => [...tickets.value].slice(-5).reverse());

const formatDate = (date) => new Date(date).toLocaleDateString();
</script>
