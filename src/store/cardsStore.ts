import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { CardFranchise, CreditCardType } from '@/components/shared-assets/credit-card/credit-card'

export interface Card {
  id: string
  name: string
  bank: string
  lastFourDigits: string
  color: string
  style: CreditCardType
  franchise?: CardFranchise
  coverImage?: string
  cutOffDay: number
  paymentType: 'fixed-day' | 'days-after-cutoff'
  fixedPaymentDay?: number
  daysAfterCutOff?: number
  alertDays?: number
}

interface CardsState {
  cards: Card[]
  addCard: (c: Omit<Card, 'id'>) => void
  editCard: (id: string, changes: Partial<Card>) => void
  deleteCard: (id: string) => void
}

export const useCardsStore = create<CardsState>()(
  persist(
    (set) => ({
      cards: [],

      addCard: (c) =>
        set((state) => ({
          cards: [
            ...state.cards,
            { ...c, id: crypto.randomUUID() },
          ],
        })),

      editCard: (id, changes) =>
        set((state) => ({
          cards: state.cards.map((c) =>
            c.id === id ? { ...c, ...changes } : c
          ),
        })),

      deleteCard: (id) =>
        set((state) => ({
          cards: state.cards.filter((c) => c.id !== id),
        })),
    }),
    { name: 'cards-storage' }
  )
)
