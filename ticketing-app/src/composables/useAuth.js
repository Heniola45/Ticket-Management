// src/composables/useAuth.js
import { ref, readonly, provide, inject, onMounted, onUnmounted } from 'vue'
import * as authService from '../services/AuthService';


const AuthSymbol = Symbol('Auth')

export function provideAuth() {
  const session = ref(authService.getSession())

  // Sync session across tabs (like window.addEventListener("storage"))
  const handleStorage = () => {
    session.value = authService.getSession()
  }

  onMounted(() => {
    window.addEventListener('storage', handleStorage)
  })

  onUnmounted(() => {
    window.removeEventListener('storage', handleStorage)
  })

  async function login(creds) {
    const s = await authService.login(creds)
    session.value = s
    return s
  }

  async function signup(creds) {
    const s = await authService.signup(creds)
    session.value = s
    return s
  }

  function logout() {
    authService.logout()
    session.value = null
  }

  const isAuthenticated = authService.isAuthenticated

  const auth = {
    session: readonly(session),
    login,
    signup,
    logout,
    isAuthenticated,
  }

  provide(AuthSymbol, auth)
  return auth
}

export function useAuth() {
  const auth = inject(AuthSymbol)
  if (!auth) {
    throw new Error('useAuth() must be used within an AuthProvider')
  }
  return auth
}
