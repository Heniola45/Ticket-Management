<template>
  <div class="layout">
    <SideBar />

    <main class="mainContent">
      <h1 class="headText">Ticket Management</h1>

      <form @submit.prevent="handleSubmit" class="form">
        <!-- Title -->
        <div>
          <label>Title *</label>
          <input
            name="title"
            v-model="form.title"
            @blur="handleBlur('title')"
            placeholder="Enter ticket title"
            :class="{ invalid: errors.title && touched.title }"
          />
          <p v-if="errors.title && touched.title" class="error">{{ errors.title }}</p>
        </div>

        <!-- Status -->
        <div>
          <label>Status *</label>
          <select
            name="status"
            v-model="form.status"
            @blur="handleBlur('status')"
            :class="{ invalid: errors.status && touched.status }"
          >
            <option value="open">Open</option>
            <option value="in_progress">In Progress</option>
            <option value="closed">Closed</option>
          </select>
          <p v-if="errors.status && touched.status" class="error">{{ errors.status }}</p>
        </div>

        <!-- Priority -->
        <div>
          <label>Priority *</label>
          <select
            name="priority"
            v-model="form.priority"
            @blur="handleBlur('priority')"
            :class="{ invalid: errors.priority && touched.priority }"
          >
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
          <p v-if="errors.priority && touched.priority" class="error">{{ errors.priority }}</p>
        </div>

        <!-- Description -->
        <div>
          <label>Description</label>
          <textarea
            name="description"
            v-model="form.description"
            @blur="handleBlur('description')"
            placeholder="Describe the issue (optional)"
            maxlength="200"
            :class="{ invalid: errors.description && touched.description }"
          />
          <p v-if="errors.description && touched.description" class="error">{{ errors.description }}</p>
        </div>

        <button :disabled="!form.title || Object.values(errors).some(e => e)">
          {{ editingId ? "Update Ticket" : "Create Ticket" }}
        </button>
      </form>

      <div class="cardGrid">
        <div
          v-for="ticket in tickets"
          :key="ticket.id"
          :class="['card', ticket.status]"
        >
          <h3>{{ ticket.title }}</h3>
          <p>{{ ticket.description || 'No description provided.' }}</p>

          <p class="priority">
            Priority: 
            <span :class="['priorityLabel', `priority_${ticket.priority}`]">
              {{ ticket.priority }}
            </span>
          </p>

          <span :class="['status', ticket.status]">{{ ticket.status.replace('_',' ') }}</span>

          <div class="actions">
            <button @click="handleEdit(ticket)">Edit</button>
            <button class="deleteBtn" @click="confirmDelete(ticket.id)">Delete</button>
          </div>
        </div>
        <p v-if="tickets.length === 0" class="empty">No tickets yet.</p>
      </div>
    </main>

    <div v-if="showConfirm" class="modalOverlay">
      <div class="modal">
        <h3>Delete Ticket</h3>
        <p>Are you sure you want to delete this ticket?</p>
        <div class="modalActions">
          <button class="cancelBtn" @click="handleCancelDelete">Cancel</button>
          <button class="confirmBtn" @click="handleConfirmDelete">Yes, Delete</button>
        </div>
      </div>
    </div>

    <!-- Toast container -->
    <ToastContainer />
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue';
import SideBar from '../../components/SideBar.vue';
import ToastContainer from '../../components/ToastContainer.vue';
import { tickets as ticketsStore, getTickets, createTicket, updateTicket, deleteTicket } from '../../services/ticketService';
import { showToast } from '../../services/toastService';
import './Tickets.css';

const tickets = ticketsStore; // reactive store

const editingId = ref(null);
const showConfirm = ref(false);
const ticketToDelete = ref(null);

const form = reactive({
  title: '',
  status: 'open',
  priority: 'medium',
  description: '',
});

const errors = reactive({});
const touched = reactive({});

onMounted(() => {
  tickets.value = getTickets();
});

const validate = (fieldValues = form) => {
  if ('title' in fieldValues)
    errors.title = fieldValues.title.trim() ? '' : 'Title is required.';
  if ('status' in fieldValues)
    errors.status = ['open','in_progress','closed'].includes(fieldValues.status) ? '' : 'Invalid status.';
  if ('priority' in fieldValues)
    errors.priority = ['high','medium','low'].includes(fieldValues.priority) ? '' : 'Invalid priority.';
  if ('description' in fieldValues)
    errors.description = fieldValues.description.length > 200 ? 'Description too long (max 200 chars).' : '';

  return Object.values(errors).every(e => e === '');
};

const handleBlur = (name) => {
  touched[name] = true;
  validate({ [name]: form[name] });
};

const handleSubmit = () => {
  if (!validate()) return;

  if (editingId.value) {
    updateTicket(editingId.value, form);
    showToast('Ticket updated successfully ✅');
    editingId.value = null;
  } else {
    createTicket(form);
    showToast('Ticket created successfully 🎉');
  }

  Object.assign(form, { title:'', status:'open', priority:'medium', description:'' });
  Object.keys(touched).forEach(k => touched[k] = false);
};

const handleEdit = (ticket) => {
  Object.assign(form, ticket);
  editingId.value = ticket.id;
};

const confirmDelete = (id) => {
  ticketToDelete.value = id;
  showConfirm.value = true;
};

const handleConfirmDelete = () => {
  if (ticketToDelete.value) {
    deleteTicket(ticketToDelete.value);
    showToast('Ticket deleted 🗑️');
    showConfirm.value = false;
    ticketToDelete.value = null;
  }
};

const handleCancelDelete = () => {
  showConfirm.value = false;
  ticketToDelete.value = null;
};
</script>
