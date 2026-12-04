import { create } from 'zustand'

export const usePageStore = create((set) => ({
  currentPage: 'home',
  isModeratorMode: false,
  isConnected: false,
  
  setCurrentPage: (page) => set({ currentPage: page }),
  setModeratorMode: (isMode) => set({ isModeratorMode: isMode }),
  setConnected: (connected) => set({ isConnected: connected })
}))
