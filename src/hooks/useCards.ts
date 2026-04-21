import { useCardsStore } from '@/store/cardsStore'
import { sortByConvenience } from '@/lib/dates'

export function useCards() {
  const { cards, addCard, editCard, deleteCard } = useCardsStore()

  const sortedCards = sortByConvenience(cards)

  return {
    cards,
    sortedCards,
    addCard,
    editCard,
    deleteCard,
  }
}
