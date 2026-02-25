import { create } from 'zustand'
import { TitleStore } from './type'

export const useTitle = create<TitleStore>((set) => ({
  getTitle: '',
  setTitle: (value) => set({ getTitle: value }),
}))
