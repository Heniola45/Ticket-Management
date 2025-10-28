export function isAuthenticated() {
  // Example: check if a token exists
  return !!localStorage.getItem('authToken')
}
// src/services/authService.js

export function getSession() {
  const data = localStorage.getItem('session')
  return data ? JSON.parse(data) : null
}

export function login({ email, password }) {
  return new Promise((resolve) => {
    const session = { user: { email }, token: 'mock-token' }
    localStorage.setItem('session', JSON.stringify(session))
    resolve(session)
  })
}

export function signup({ email, password }) {
  return login({ email, password })
}

export function logout() {
  localStorage.removeItem('session')
}

export function isAuthenticated() {
  return !!getSession()
}
