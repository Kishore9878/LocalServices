import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import api from '../services/api'

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      login: async (credentials) => {
        set({ isLoading: true, error: null })
        try {
          const { data } = await api.post('/auth/login', credentials)
          set({
            user: data.user,
            token: data.token,
            isAuthenticated: true,
            isLoading: false,
          })
          return { success: true, user: data.user }
        } catch (err) {
          const msg = err.response?.data?.message || 'Login failed'
          set({ isLoading: false, error: msg })
          return { success: false, error: msg }
        }
      },

      register: async (userData) => {
        set({ isLoading: true, error: null })
        try {
          const { data } = await api.post('/auth/register', userData)
          set({
            user: data.user,
            token: data.token,
            isAuthenticated: true,
            isLoading: false,
          })
          return { success: true, user: data.user }
        } catch (err) {
          const msg = err.response?.data?.message || 'Registration failed'
          set({ isLoading: false, error: msg })
          return { success: false, error: msg }
        }
      },

      logout: () => {
        set({ user: null, token: null, isAuthenticated: false, error: null })
        api.post('/auth/logout').catch(() => {})
      },

      updateUser: (updates) => set((s) => ({ user: { ...s.user, ...updates } })),
      clearError: () => set({ error: null }),
    }),
    {
      name: 'localai-auth',
      partialize: (s) => ({ user: s.user, token: s.token, isAuthenticated: s.isAuthenticated }),
    }
  )
)
