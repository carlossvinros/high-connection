import { create } from 'zustand'

interface Range { min: number | null; max: number | null }

interface FilterState {
  textSearch: string
  dispositions: {
    confirmed: boolean
    candidate: boolean
    falsePositive: boolean
  }
  koi_period: Range
  koi_model_snr: Range
  temperature: Range
  diameter: Range
  isInHabitableZone: boolean | null
  setTextSearch: (value: string) => void
  setRange: (key: 'koi_period' | 'koi_model_snr', range: Range) => void
  toggleDisposition: (key: 'confirmed' | 'candidate' | 'falsePositive') => void
  setExtraRange: (key: 'temperature' | 'diameter', range: Range) => void
  setHabitableZoneFilter: (value: boolean | null) => void
  resetFilters: () => void
}

export const useFilterStore = create<FilterState>((set) => ({
  textSearch: '',
  dispositions: { confirmed: true, candidate: true, falsePositive: true },
  koi_period: { min: null, max: null },
  koi_model_snr: { min: null, max: null },
  temperature: { min: null, max: null },
  diameter: { min: null, max: null },
  isInHabitableZone: null,
  setTextSearch: (value) => set({ textSearch: value }),
  setRange: (key, range) => set((s) => ({ ...s, [key]: range } as any)),
  toggleDisposition: (key) => set((s) => ({ dispositions: { ...s.dispositions, [key]: !s.dispositions[key] } })),
  setExtraRange: (key, range) => set((s) => ({ ...s, [key]: range } as any)),
  setHabitableZoneFilter: (value) => set({ isInHabitableZone: value }),
  resetFilters: () => set({ textSearch: '', dispositions: { confirmed: true, candidate: true, falsePositive: true }, koi_period: {min:null,max:null}, koi_model_snr: {min:null,max:null}, temperature:{min:null,max:null}, diameter:{min:null,max:null}, isInHabitableZone: null })
}))


