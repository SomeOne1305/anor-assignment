import type { TechProduct } from '@/constants/products'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type SlotsStoreState = {
	slots: TechProduct[]
}

type SlotsStoreAction = {
	setSlot: (slot: TechProduct) => void
	removeSlot: (id: string) => void
	clearSlots: () => void
}

type SlotStore = SlotsStoreState & SlotsStoreAction

const saved = localStorage.getItem('slots') as unknown as TechProduct[]
export const useSlots = create<SlotStore>()(
	persist(
		set => ({
			slots: saved ? saved : [],
			setSlot: slot =>
				set(state => {
					if (
						state.slots.some(item => item.id === slot.id) ||
						state.slots.length >= 3
					) {
						return state
					}
					return { slots: [...state.slots, slot] }
				}),

			removeSlot: id =>
				set(state => ({
					slots: state.slots.filter(item => item.id !== id),
				})),

			clearSlots: () => set({ slots: [] }),
		}),
		{
			name: 'slots',
		},
	),
)
