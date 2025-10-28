import { ref, watch } from "vue";

const STORAGE_KEY = "tickets";

// Reactive tickets state
export const tickets = ref([]);

// Initialize from localStorage
const stored = localStorage.getItem(STORAGE_KEY);
tickets.value = stored ? JSON.parse(stored) : [];

// Watch for changes and sync to localStorage
watch(tickets, (newVal) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(newVal));
}, { deep: true });

// CRUD functions
export const getTickets = () => tickets.value;

export const createTicket = (ticket) => {
  const newTicket = {
    ...ticket,
    id: Date.now(),
    createdAt: new Date().toISOString(),
  };
  tickets.value.push(newTicket);
};

export const updateTicket = (id, updates) => {
  const index = tickets.value.findIndex(t => t.id === id);
  if (index !== -1) {
    tickets.value[index] = { ...tickets.value[index], ...updates };
  }
};

export const deleteTicket = (id) => {
  tickets.value = tickets.value.filter(t => t.id !== id);
};
