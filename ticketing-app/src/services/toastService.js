import { ref } from "vue";

export const toasts = ref([]);

export const showToast = (msg, duration = 2500) => {
  const id = Date.now();
  toasts.value.push({ id, msg });

  setTimeout(() => {
    toasts.value = toasts.value.filter(t => t.id !== id);
  }, duration);
};
